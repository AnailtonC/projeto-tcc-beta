
create table public.project_info (
  id integer primary key default 1 check (id = 1),
  presentation text not null default '',
  objective text not null default '',
  purpose text not null default '',
  institution text not null default '',
  course text not null default '',
  year text not null default '',
  version text not null default '1.0.0',
  acknowledgments text not null default '',
  credits text not null default '',
  technologies text[] not null default '{}',
  updated_at timestamptz not null default now()
);
grant select on public.project_info to anon, authenticated;
grant insert, update on public.project_info to authenticated;
grant all on public.project_info to service_role;
alter table public.project_info enable row level security;
create policy "Anyone reads project info" on public.project_info for select to anon, authenticated using (true);
create policy "Admins insert project info" on public.project_info for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins update project info" on public.project_info for update to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
insert into public.project_info (id, version, technologies) values (1, '1.0.0', array['React','TypeScript','TanStack Start','Tailwind CSS','Lovable Cloud','Lucide Icons','Recharts']);

create table public.project_people (
  id uuid primary key default gen_random_uuid(),
  group_type text not null check (group_type in ('team','advisor','coadvisor','collaborator')),
  name text not null check (char_length(name) between 2 and 120),
  role text not null default '' check (char_length(role) <= 120),
  photo_url text,
  link_url text check (link_url is null or link_url ~* '^https?://'),
  order_index integer not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.project_people to anon, authenticated;
grant insert, update, delete on public.project_people to authenticated;
grant all on public.project_people to service_role;
alter table public.project_people enable row level security;
create policy "Anyone reads people" on public.project_people for select to anon, authenticated using (true);
create policy "Admins manage people" on public.project_people for all to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create policy "Anyone reads project photos" on storage.objects for select to anon, authenticated using (bucket_id = 'user-media' and (storage.foldername(name))[1] = 'project');
create policy "Admins upload project photos" on storage.objects for insert to authenticated with check (bucket_id = 'user-media' and (storage.foldername(name))[1] = 'project' and public.has_role(auth.uid(), 'admin'));
