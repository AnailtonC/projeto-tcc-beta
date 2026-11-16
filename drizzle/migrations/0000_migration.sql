
create type public.app_role as enum ('admin', 'teacher', 'student');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  email text,
  avatar_url text,
  bio text check (bio is null or char_length(bio) <= 1000),
  headline text check (headline is null or char_length(headline) <= 160),
  institution text check (institution is null or char_length(institution) <= 160),
  status text not null default 'active' check (status in ('active','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create or replace function public.is_active_user(_user_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = _user_id and status = 'active')
$$;

create or replace function public.can_teach(_user_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.has_role(_user_id, 'teacher') and public.is_active_user(_user_id)
$$;

create policy "Users read own roles" on public.user_roles for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));

create table public.teacher_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  professional_bio text not null check (char_length(professional_bio) between 10 and 2000),
  expertise text check (expertise is null or char_length(expertise) <= 300),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  review_note text check (review_note is null or char_length(review_note) <= 500),
  reviewed_by uuid,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create unique index teacher_applications_one_pending on public.teacher_applications(user_id) where status = 'pending';
create index teacher_applications_status_idx on public.teacher_applications(status);
grant select, insert on public.teacher_applications to authenticated;
grant all on public.teacher_applications to service_role;
alter table public.teacher_applications enable row level security;
create policy "Own or admin read applications" on public.teacher_applications for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "Users request teacher access" on public.teacher_applications for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending' and reviewed_by is null);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid,
  teacher_name text not null default '',
  title text not null check (char_length(title) between 3 and 140),
  description text not null default '' check (char_length(description) <= 4000),
  area text not null,
  category text not null default 'Curso' check (char_length(category) <= 60),
  level text not null default 'iniciante' check (level in ('iniciante','intermediario','avancado')),
  cover_url text,
  objectives text[] not null default '{}',
  is_free boolean not null default true,
  price_label text check (price_label is null or char_length(price_label) <= 40),
  workload_hours integer check (workload_hours is null or workload_hours between 1 and 1000),
  status text not null default 'draft' check (status in ('draft','published','archived')),
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index courses_status_idx on public.courses(status);
create index courses_area_idx on public.courses(area);
create index courses_teacher_idx on public.courses(teacher_id);
grant select on public.courses to anon;
grant select, insert, update, delete on public.courses to authenticated;
grant all on public.courses to service_role;
alter table public.courses enable row level security;

create or replace function public.owns_course(_course_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.courses where id = _course_id and teacher_id = auth.uid())
$$;

create or replace function public.course_visible(_course_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.courses c where c.id = _course_id
      and (c.status = 'published' or c.teacher_id = auth.uid() or public.has_role(auth.uid(), 'admin'))
  )
$$;

create policy "Published courses are public" on public.courses for select to anon, authenticated
  using (status = 'published' or teacher_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "Teachers create own courses" on public.courses for insert to authenticated
  with check (teacher_id = auth.uid() and public.can_teach(auth.uid()) and is_demo = false);
create policy "Teachers update own courses" on public.courses for update to authenticated
  using ((teacher_id = auth.uid() and public.can_teach(auth.uid())) or public.has_role(auth.uid(), 'admin'))
  with check ((teacher_id = auth.uid() and public.can_teach(auth.uid())) or public.has_role(auth.uid(), 'admin'));
create policy "Teachers delete own courses" on public.courses for delete to authenticated
  using ((teacher_id = auth.uid() and public.can_teach(auth.uid())) or public.has_role(auth.uid(), 'admin'));

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 160),
  description text not null default '' check (char_length(description) <= 1000),
  content text not null default '' check (char_length(content) <= 20000),
  video_url text check (video_url is null or video_url ~* '^https://'),
  exercise text check (exercise is null or char_length(exercise) <= 4000),
  order_index integer not null default 0,
  created_at timestamptz not null default now()
);
create index lessons_course_idx on public.lessons(course_id, order_index);
grant select on public.lessons to anon;
grant select, insert, update, delete on public.lessons to authenticated;
grant all on public.lessons to service_role;
alter table public.lessons enable row level security;
create policy "Lessons visible with course" on public.lessons for select to anon, authenticated
  using (public.course_visible(course_id));
create policy "Owners insert lessons" on public.lessons for insert to authenticated
  with check (public.owns_course(course_id) and public.can_teach(auth.uid()));
create policy "Owners update lessons" on public.lessons for update to authenticated
  using ((public.owns_course(course_id) and public.can_teach(auth.uid())) or public.has_role(auth.uid(), 'admin'))
  with check ((public.owns_course(course_id) and public.can_teach(auth.uid())) or public.has_role(auth.uid(), 'admin'));
create policy "Owners delete lessons" on public.lessons for delete to authenticated
  using ((public.owns_course(course_id) and public.can_teach(auth.uid())) or public.has_role(auth.uid(), 'admin'));

create table public.materials (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 160),
  type text not null check (type in ('pdf','link','video','text','exercise','documentation','reference')),
  file_url text,
  external_url text check (external_url is null or external_url ~* '^https?://'),
  description text check (description is null or char_length(description) <= 4000),
  created_by uuid,
  created_at timestamptz not null default now()
);
create index materials_course_idx on public.materials(course_id);
create index materials_lesson_idx on public.materials(lesson_id);
grant select on public.materials to anon;
grant select, insert, update, delete on public.materials to authenticated;
grant all on public.materials to service_role;
alter table public.materials enable row level security;
create policy "Materials visible with course" on public.materials for select to anon, authenticated
  using (public.course_visible(course_id));
create policy "Owners insert materials" on public.materials for insert to authenticated
  with check (public.owns_course(course_id) and public.can_teach(auth.uid()) and created_by = auth.uid());
create policy "Owners update materials" on public.materials for update to authenticated
  using ((public.owns_course(course_id) and public.can_teach(auth.uid())) or public.has_role(auth.uid(), 'admin'))
  with check ((public.owns_course(course_id) and public.can_teach(auth.uid())) or public.has_role(auth.uid(), 'admin'));
create policy "Owners delete materials" on public.materials for delete to authenticated
  using ((public.owns_course(course_id) and public.can_teach(auth.uid())) or public.has_role(auth.uid(), 'admin'));

create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null,
  course_id uuid not null references public.courses(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (student_id, course_id)
);
create index enrollments_course_idx on public.enrollments(course_id);
grant select, insert, delete on public.enrollments to authenticated;
grant all on public.enrollments to service_role;
alter table public.enrollments enable row level security;
create policy "Read own or taught enrollments" on public.enrollments for select to authenticated
  using (student_id = auth.uid() or public.owns_course(course_id) or public.has_role(auth.uid(), 'admin'));
create policy "Students enroll themselves" on public.enrollments for insert to authenticated
  with check (student_id = auth.uid() and public.is_active_user(auth.uid())
    and exists (select 1 from public.courses c where c.id = course_id and c.status = 'published'));
create policy "Students leave courses" on public.enrollments for delete to authenticated
  using (student_id = auth.uid());

create table public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  completed boolean not null default true,
  completed_at timestamptz not null default now(),
  unique (student_id, lesson_id)
);
create index lesson_progress_course_idx on public.lesson_progress(course_id);
grant select, insert, update, delete on public.lesson_progress to authenticated;
grant all on public.lesson_progress to service_role;
alter table public.lesson_progress enable row level security;
create policy "Read own or taught progress" on public.lesson_progress for select to authenticated
  using (student_id = auth.uid() or public.owns_course(course_id) or public.has_role(auth.uid(), 'admin'));
create policy "Students record progress" on public.lesson_progress for insert to authenticated
  with check (student_id = auth.uid() and exists (select 1 from public.enrollments e where e.student_id = auth.uid() and e.course_id = lesson_progress.course_id));
create policy "Students update progress" on public.lesson_progress for update to authenticated
  using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy "Students delete progress" on public.lesson_progress for delete to authenticated
  using (student_id = auth.uid());

create table public.career_tests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null,
  answers jsonb not null,
  created_at timestamptz not null default now()
);
create index career_tests_student_idx on public.career_tests(student_id, created_at desc);
grant select, insert, delete on public.career_tests to authenticated;
grant all on public.career_tests to service_role;
alter table public.career_tests enable row level security;
create policy "Own tests read" on public.career_tests for select to authenticated using (student_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "Own tests insert" on public.career_tests for insert to authenticated with check (student_id = auth.uid());
create policy "Own tests delete" on public.career_tests for delete to authenticated using (student_id = auth.uid());

create table public.career_results (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null,
  test_id uuid not null references public.career_tests(id) on delete cascade,
  area_scores jsonb not null,
  recommended_area text not null,
  compatibility integer not null check (compatibility between 0 and 100),
  explanation text not null default '',
  created_at timestamptz not null default now()
);
create index career_results_student_idx on public.career_results(student_id, created_at desc);
grant select, insert, delete on public.career_results to authenticated;
grant all on public.career_results to service_role;
alter table public.career_results enable row level security;
create policy "Own results read" on public.career_results for select to authenticated using (student_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "Own results insert" on public.career_results for insert to authenticated with check (student_id = auth.uid());
create policy "Own results delete" on public.career_results for delete to authenticated using (student_id = auth.uid());

create table public.student_projects (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null,
  title text not null check (char_length(title) between 2 and 140),
  description text not null default '' check (char_length(description) <= 3000),
  technologies text[] not null default '{}',
  github_url text check (github_url is null or github_url ~* '^https?://'),
  demo_url text check (demo_url is null or demo_url ~* '^https?://'),
  image_url text,
  status text not null default 'em_andamento' check (status in ('planejado','em_andamento','concluido')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index student_projects_student_idx on public.student_projects(student_id);
grant select, insert, update, delete on public.student_projects to authenticated;
grant all on public.student_projects to service_role;
alter table public.student_projects enable row level security;
create policy "Own projects" on public.student_projects for all to authenticated
  using (student_id = auth.uid()) with check (student_id = auth.uid());

create table public.linkedin_checklist (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null unique,
  checklist_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.linkedin_checklist to authenticated;
grant all on public.linkedin_checklist to service_role;
alter table public.linkedin_checklist enable row level security;
create policy "Own checklist" on public.linkedin_checklist for all to authenticated
  using (student_id = auth.uid()) with check (student_id = auth.uid());

create or replace function public.is_student_of_teacher(_student uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.enrollments e join public.courses c on c.id = e.course_id
    where e.student_id = _student and c.teacher_id = auth.uid()
  )
$$;

create policy "Read own, admin or enrolled students" on public.profiles for select to authenticated
  using (id = auth.uid() or public.has_role(auth.uid(), 'admin') or public.is_student_of_teacher(id));
create policy "Update own or admin" on public.profiles for update to authenticated
  using (id = auth.uid() or public.has_role(auth.uid(), 'admin'))
  with check (id = auth.uid() or public.has_role(auth.uid(), 'admin'));

create or replace function public.protect_profile_fields()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not public.has_role(auth.uid(), 'admin') then
    new.status := old.status;
    new.email := old.email;
  end if;
  if new.id = auth.uid() and new.status <> old.status then
    new.status := old.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
create trigger profiles_protect before update on public.profiles
  for each row execute function public.protect_profile_fields();

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at := now(); return new; end; $$;
create trigger courses_touch before update on public.courses for each row execute function public.touch_updated_at();
create trigger projects_touch before update on public.student_projects for each row execute function public.touch_updated_at();
create trigger checklist_touch before update on public.linkedin_checklist for each row execute function public.touch_updated_at();

create or replace function public.set_course_teacher_name()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.teacher_id is not null then
    select coalesce(nullif(full_name, ''), 'Professor(a)') into new.teacher_name from public.profiles where id = new.teacher_id;
  end if;
  return new;
end; $$;
create trigger courses_teacher_name before insert or update of teacher_id on public.courses
  for each row execute function public.set_course_teacher_name();

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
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
  if new.raw_user_meta_data->>'requested_role' = 'teacher' then
    _bio := left(coalesce(new.raw_user_meta_data->>'professional_bio', ''), 2000);
    if char_length(_bio) < 10 then _bio := 'Solicitação de acesso docente enviada no cadastro.'; end if;
    insert into public.teacher_applications (user_id, professional_bio, expertise)
    values (new.id, _bio, left(new.raw_user_meta_data->>'expertise', 300));
  end if;
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.review_teacher_application(_application_id uuid, _approve boolean, _note text default null)
returns void language plpgsql security definer set search_path = public as $$
declare _uid uuid;
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'Acesso negado'; end if;
  update public.teacher_applications
    set status = case when _approve then 'approved' else 'rejected' end,
        reviewed_by = auth.uid(), reviewed_at = now(), review_note = left(_note, 500)
    where id = _application_id and status = 'pending'
    returning user_id into _uid;
  if _uid is null then raise exception 'Solicitação não encontrada ou já analisada'; end if;
  if _approve then
    insert into public.user_roles (user_id, role) values (_uid, 'teacher') on conflict do nothing;
  end if;
end; $$;

create or replace function public.admin_set_role(_user_id uuid, _role public.app_role, _grant boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'Acesso negado'; end if;
  if _user_id = auth.uid() and _role = 'admin' and not _grant then raise exception 'Você não pode remover seu próprio acesso de administrador'; end if;
  if _grant then
    insert into public.user_roles (user_id, role) values (_user_id, _role) on conflict do nothing;
  else
    delete from public.user_roles where user_id = _user_id and role = _role;
  end if;
end; $$;

create or replace function public.admin_stats()
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'Acesso negado'; end if;
  return jsonb_build_object(
    'total_users', (select count(*) from public.profiles),
    'students', (select count(distinct user_id) from public.user_roles where role = 'student'),
    'teachers', (select count(distinct user_id) from public.user_roles where role = 'teacher'),
    'admins', (select count(distinct user_id) from public.user_roles where role = 'admin'),
    'suspended', (select count(*) from public.profiles where status = 'suspended'),
    'pending_teachers', (select count(*) from public.teacher_applications where status = 'pending'),
    'published_courses', (select count(*) from public.courses where status = 'published'),
    'draft_courses', (select count(*) from public.courses where status = 'draft'),
    'archived_courses', (select count(*) from public.courses where status = 'archived'),
    'enrollments', (select count(*) from public.enrollments),
    'tests', (select count(*) from public.career_tests),
    'lessons_completed', (select count(*) from public.lesson_progress where completed)
  );
end; $$;

revoke execute on function public.review_teacher_application(uuid, boolean, text) from anon, public;
revoke execute on function public.admin_set_role(uuid, public.app_role, boolean) from anon, public;
revoke execute on function public.admin_stats() from anon, public;
grant execute on function public.review_teacher_application(uuid, boolean, text) to authenticated;
grant execute on function public.admin_set_role(uuid, public.app_role, boolean) to authenticated;
grant execute on function public.admin_stats() to authenticated;

-- STORAGE POLICIES (private buckets, served via signed URLs)
create policy "Anyone reads course covers" on storage.objects for select to anon, authenticated
  using (bucket_id = 'course-covers');
create policy "Teachers upload covers" on storage.objects for insert to authenticated
  with check (bucket_id = 'course-covers' and (storage.foldername(name))[1] = auth.uid()::text
    and public.can_teach(auth.uid()) and lower(storage.extension(name)) in ('png','jpg','jpeg','webp'));
create policy "Teachers delete covers" on storage.objects for delete to authenticated
  using (bucket_id = 'course-covers' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Signed-in users read materials" on storage.objects for select to authenticated
  using (bucket_id = 'course-materials');
create policy "Teachers upload materials" on storage.objects for insert to authenticated
  with check (bucket_id = 'course-materials' and (storage.foldername(name))[1] = auth.uid()::text
    and public.can_teach(auth.uid()) and lower(storage.extension(name)) = 'pdf');
create policy "Teachers delete materials" on storage.objects for delete to authenticated
  using (bucket_id = 'course-materials' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Signed-in users read media" on storage.objects for select to authenticated
  using (bucket_id = 'user-media');
create policy "Users upload own media" on storage.objects for insert to authenticated
  with check (bucket_id = 'user-media' and (storage.foldername(name))[1] = auth.uid()::text
    and lower(storage.extension(name)) in ('png','jpg','jpeg','webp'));
create policy "Users delete own media" on storage.objects for delete to authenticated
  using (bucket_id = 'user-media' and (storage.foldername(name))[1] = auth.uid()::text);
