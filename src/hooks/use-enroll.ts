import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export function useEnroll(userId: string | undefined) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (courseId: string) => {
      if (!userId) throw new Error("Entre na sua conta para se inscrever.");
      const { error } = await supabase.from("enrollments").insert({ student_id: userId, course_id: courseId });
      if (error && error.code !== "23505") throw error;
    },
    onSuccess: () => {
      toast.success("Inscrição realizada! Bons estudos.");
      qc.invalidateQueries({ queryKey: ["me"] });
    },
    onError: (e: Error) => toast.error(e.message || "Não foi possível concluir a inscrição."),
  });
}

export function useUnenroll(userId: string | undefined) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (courseId: string) => {
      const { error } = await supabase.from("enrollments").delete().eq("student_id", userId!).eq("course_id", courseId);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Você saiu do curso.");
      qc.invalidateQueries({ queryKey: ["me"] });
    },
    onError: () => toast.error("Não foi possível cancelar a inscrição."),
  });
}
