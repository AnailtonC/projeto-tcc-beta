import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const publishedCoursesQuery = () =>
  queryOptions({
    queryKey: ["courses", "published"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("*, lessons(id)")
        .eq("status", "published")
        .order("created_at", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });

export const courseDetailQuery = (id: string) =>
  queryOptions({
    queryKey: ["courses", "detail", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("*, lessons(*), materials(*)")
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      if (data) {
        data.lessons = [...(data.lessons ?? [])].sort((a, b) => a.order_index - b.order_index);
      }
      return data;
    },
  });

export const myLearningQuery = (userId: string) =>
  queryOptions({
    queryKey: ["me", "learning", userId],
    queryFn: async () => {
      const [enr, prog] = await Promise.all([
        supabase
          .from("enrollments")
          .select("id, created_at, course_id, courses(*, lessons(id, title, order_index))")
          .eq("student_id", userId)
          .order("created_at", { ascending: false }),
        supabase.from("lesson_progress").select("*").eq("student_id", userId).order("completed_at", { ascending: false }),
      ]);
      if (enr.error) throw enr.error;
      if (prog.error) throw prog.error;
      const progress = prog.data ?? [];
      const done = new Set(progress.filter((p) => p.completed).map((p) => p.lesson_id));
      const items = (enr.data ?? [])
        .filter((e) => e.courses)
        .map((e) => {
          const course = e.courses!;
          const lessons = [...(course.lessons ?? [])].sort((a, b) => a.order_index - b.order_index);
          const completed = lessons.filter((l) => done.has(l.id)).length;
          const percent = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;
          const next = lessons.find((l) => !done.has(l.id));
          return { enrollmentId: e.id, enrolledAt: e.created_at, course, lessons, completed, total: lessons.length, percent, next };
        });
      return { items, progress, doneLessonIds: done };
    },
  });

export const latestResultQuery = (userId: string) =>
  queryOptions({
    queryKey: ["me", "career-results", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("career_results")
        .select("*")
        .eq("student_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

export function lessonProgressPercent(total: number, completed: number) {
  return total ? Math.round((completed / total) * 100) : 0;
}

export const projectsQuery = (userId: string) =>
  queryOptions({
    queryKey: ["me", "projects", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("student_projects").select("*").eq("student_id", userId).order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

export const checklistQuery = (userId: string) =>
  queryOptions({
    queryKey: ["me", "linkedin", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("linkedin_checklist").select("*").eq("student_id", userId).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
