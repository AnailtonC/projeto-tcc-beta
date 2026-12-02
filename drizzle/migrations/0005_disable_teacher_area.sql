CREATE OR REPLACE FUNCTION public.teachers_enabled() RETURNS boolean LANGUAGE sql IMMUTABLE SET search_path = public AS $$ select false $$;
COMMENT ON FUNCTION public.teachers_enabled() IS 'Central switch for the teacher area. Return true to re-enable (also set TEACHERS_ENABLED in src/lib/features.ts).';
GRANT EXECUTE ON FUNCTION public.teachers_enabled() TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.can_teach(_user_id uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  select public.teachers_enabled() and public.has_role(_user_id, 'teacher') and public.is_active_user(_user_id)
$$;

CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
declare
  _bio text;
begin
  insert into public.profiles (id, full_name, email, avatar_url)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1), ''), 120),
    new.email,
    coalesce(new.raw_user_meta_data->>'avatar_url', new.raw_user_meta_data->>'picture')
  );
  insert into public.user_roles (user_id, role) values (new.id, 'student');
  if public.teachers_enabled() and new.raw_user_meta_data->>'requested_role' = 'teacher' then
    _bio := left(coalesce(new.raw_user_meta_data->>'professional_bio', ''), 2000);
    if char_length(_bio) < 10 then _bio := 'Solicitação de acesso docente enviada no cadastro.'; end if;
    insert into public.teacher_applications (user_id, professional_bio, expertise)
    values (new.id, _bio, left(new.raw_user_meta_data->>'expertise', 300));
  end if;
  return new;
end;
$$;

CREATE OR REPLACE FUNCTION public.review_teacher_application(_application_id uuid, _approve boolean, _note text DEFAULT NULL) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
declare _uid uuid;
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'Acesso negado'; end if;
  if not public.teachers_enabled() then raise exception 'A área de professores está temporariamente desativada'; end if;
  update public.teacher_applications
    set status = case when _approve then 'approved' else 'rejected' end,
        reviewed_by = auth.uid(), reviewed_at = now(), review_note = left(_note, 500)
    where id = _application_id and status = 'pending'
    returning user_id into _uid;
  if _uid is null then raise exception 'Solicitação não encontrada ou já analisada'; end if;
  if _approve then
    insert into public.user_roles (user_id, role) values (_uid, 'teacher') on conflict do nothing;
  end if;
end;
$$;

DROP POLICY IF EXISTS "Users request teacher access" ON public.teacher_applications;
CREATE POLICY "Users request teacher access" ON public.teacher_applications FOR INSERT TO authenticated
  WITH CHECK (public.teachers_enabled() AND user_id = auth.uid() AND status = 'pending' AND reviewed_by IS NULL);