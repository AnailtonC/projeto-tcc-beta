DROP POLICY IF EXISTS "Anyone reads people" ON public.project_people;
CREATE POLICY "Anyone reads listed people" ON public.project_people FOR SELECT TO anon, authenticated
USING (group_type IN ('team','advisor','coadvisor','collaborator') AND char_length(name) > 0);

DROP POLICY IF EXISTS "Anyone reads course covers" ON storage.objects;
CREATE POLICY "Read covers of visible courses" ON storage.objects FOR SELECT TO anon, authenticated
USING (bucket_id = 'course-covers' AND (
  (storage.foldername(name))[1] = (select auth.uid())::text
  OR EXISTS (SELECT 1 FROM public.courses c WHERE c.cover_url = storage.objects.name)
));

DROP POLICY IF EXISTS "Signed-in users read materials" ON storage.objects;
CREATE POLICY "Enrolled or owners read materials" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'course-materials' AND (
  (storage.foldername(name))[1] = (select auth.uid())::text
  OR (select public.has_role((select auth.uid()), 'admin'))
  OR EXISTS (
    SELECT 1 FROM public.materials m
    WHERE m.file_url = storage.objects.name
      AND (public.owns_course(m.course_id) OR EXISTS (
        SELECT 1 FROM public.enrollments e WHERE e.course_id = m.course_id AND e.student_id = (select auth.uid())
      ))
  )
));

DROP POLICY IF EXISTS "Signed-in users read media" ON storage.objects;
CREATE POLICY "Owners or viewers read media" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'user-media' AND (
  (storage.foldername(name))[1] = (select auth.uid())::text
  OR (select public.has_role((select auth.uid()), 'admin'))
  OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.avatar_url = storage.objects.name)
));

DROP POLICY IF EXISTS "Anyone reads project photos" ON storage.objects;
CREATE POLICY "Anyone reads listed project photos" ON storage.objects FOR SELECT TO anon, authenticated
USING (bucket_id = 'user-media' AND (storage.foldername(name))[1] = 'project'
  AND EXISTS (SELECT 1 FROM public.project_people pp WHERE pp.photo_url = storage.objects.name));