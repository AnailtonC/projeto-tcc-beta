import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const teacherCoursesQuery = (userId: string) =>
  queryOptions({
    queryKey: ["teacher", "courses", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("*, lessons(id, title, order_index, course_id, video_url, exercise), materials(*), enrollments(id, student_id, created_at)")
        .eq("teacher_id", userId)
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

/** Students enrolled in the teacher's courses with their progress per course. */
export const teacherStudentsQuery = (userId: string) =>
  queryOptions({
    queryKey: ["teacher", "students", userId],
    queryFn: async () => {
      const { data: courses, error } = await supabase
        .from("courses")
        .select("id, title, lessons(id), enrollments(student_id, created_at)")
        .eq("teacher_id", userId);
      if (error) throw error;
      const courseIds = (courses ?? []).map((c) => c.id);
      const studentIds = [...new Set((courses ?? []).flatMap((c) => c.enrollments.map((e) => e.student_id)))];
      const [profiles, progress] = await Promise.all([
        studentIds.length ? supabase.from("profiles").select("id, full_name, email, avatar_url, institution").in("id", studentIds) : Promise.resolve({ data: [], error: null }),
        courseIds.length ? supabase.from("lesson_progress").select("student_id, course_id, lesson_id, completed_at").in("course_id", courseIds) : Promise.resolve({ data: [], error: null }),
      ]);
      if (profiles.error) throw profiles.error;
      if (progress.error) throw progress.error;
      const pmap = new Map((profiles.data ?? []).map((p) => [p.id, p]));
      const rows = (courses ?? []).flatMap((c) =>
        c.enrollments.map((e) => {
          const done = (progress.data ?? []).filter((p) => p.course_id === c.id && p.student_id === e.student_id);
          const total = c.lessons.length;
          const last = done.map((d) => d.completed_at).sort().pop() ?? null;
          return {
            key: `${c.id}-${e.student_id}`,
            courseId: c.id,
            courseTitle: c.title,
            student: pmap.get(e.student_id) ?? { id: e.student_id, full_name: "Aluno(a)", email: null, avatar_url: null, institution: null },
            enrolledAt: e.created_at,
            completed: done.length,
            total,
            percent: total ? Math.round((done.length / total) * 100) : 0,
            lastActivity: last,
          };
        }),
      );
      return rows;
    },
  });
