CREATE POLICY "Admins create courses" ON public.courses FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role) AND teacher_id = auth.uid());
CREATE POLICY "Admins insert lessons" ON public.lessons FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins insert materials" ON public.materials FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role) AND created_by = auth.uid());
CREATE POLICY "Admins upload covers" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'course-covers' AND (storage.foldername(name))[1] = (auth.uid())::text
    AND public.has_role(auth.uid(), 'admin'::public.app_role)
    AND lower(storage.extension(name)) = ANY (ARRAY['png','jpg','jpeg','webp']));
CREATE POLICY "Admins upload materials" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'course-materials' AND (storage.foldername(name))[1] = (auth.uid())::text
    AND public.has_role(auth.uid(), 'admin'::public.app_role)
    AND lower(storage.extension(name)) = 'pdf');