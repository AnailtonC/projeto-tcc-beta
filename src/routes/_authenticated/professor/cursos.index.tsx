import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { BookOpen, Eye, FilePlus2, Pencil, Send, Trash2, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useUserId } from "@/hooks/use-auth";
import { teacherCoursesQuery } from "@/services/teacher";
import { CardGridSkeleton, EmptyState, PageHeader } from "@/components/common/ui-bits";
import { CourseCard } from "@/components/courses/CourseCard";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/_authenticated/professor/cursos/")({
  head: () => ({ meta: [{ title: "Meus cursos (professor) — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: TeacherCourses,
});

export async function setCourseStatus(id: string, status: "draft" | "published" | "archived") {
  const { error } = await supabase.from("courses").update({ status }).eq("id", id);
  if (error) throw error;
}

function TeacherCourses() {
  const userId = useUserId();
  const qc = useQueryClient();
  const { data, isLoading } = useQuery(teacherCoursesQuery(userId));
  const refresh = () => qc.invalidateQueries({ queryKey: ["teacher"] }).then(() => qc.invalidateQueries({ queryKey: ["courses"] }));

  const changeStatus = async (id: string, status: "draft" | "published", lessons: number) => {
    if (status === "published" && lessons === 0) return toast.error("Adicione pelo menos uma aula antes de publicar.");
    try {
      await setCourseStatus(id, status);
      toast.success(status === "published" ? "Curso publicado! Ele já aparece na Central de Aprendizagem." : "Curso voltou para rascunho.");
      refresh();
    } catch {
      toast.error("Não foi possível alterar o status.");
    }
  };
  const remove = async (id: string) => {
    const { error } = await supabase.from("courses").delete().eq("id", id);
    if (error) return toast.error("Não foi possível excluir.");
    toast.success("Curso excluído.");
    refresh();
  };

  return (
    <div>
      <PageHeader eyebrow="Cursos" title="Meus cursos" description="Você só pode editar os cursos criados por você." actions={<Button asChild variant="hero"><Link to="/professor/cursos/novo"><FilePlus2 /> Criar curso</Link></Button>} />
      {isLoading ? <CardGridSkeleton count={3} /> : !data?.length ? (
        <EmptyState icon={BookOpen} title="Nenhum curso criado" description="Crie seu primeiro curso, adicione aulas e publique para os alunos." action={<Button asChild variant="hero"><Link to="/professor/cursos/novo">Criar curso</Link></Button>} />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((c) => (
            <CourseCard key={c.id} course={c} statusBadge footer={
              <div className="flex flex-wrap gap-2">
                <Button asChild size="sm" variant="outline"><Link to="/professor/cursos/$courseId" params={{ courseId: c.id }}><Pencil /> Editar</Link></Button>
                <Button asChild size="sm" variant="ghost"><Link to="/painel/aprendizagem/$courseId" params={{ courseId: c.id }}><Eye /> Visualizar</Link></Button>
                {c.status === "published" ? (
                  <Button size="sm" variant="ghost" onClick={() => changeStatus(c.id, "draft", c.lessons.length)}><Undo2 /> Despublicar</Button>
                ) : c.status === "draft" ? (
                  <Button size="sm" variant="success" onClick={() => changeStatus(c.id, "published", c.lessons.length)}><Send /> Publicar</Button>
                ) : null}
                <AlertDialog>
                  <AlertDialogTrigger asChild><Button size="icon" variant="ghost" className="ml-auto size-8" aria-label="Excluir curso"><Trash2 className="text-destructive" /></Button></AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader><AlertDialogTitle>Excluir curso?</AlertDialogTitle><AlertDialogDescription>“{c.title}”, suas aulas, materiais e matrículas serão removidos permanentemente.</AlertDialogDescription></AlertDialogHeader>
                    <AlertDialogFooter><AlertDialogCancel>Cancelar</AlertDialogCancel><AlertDialogAction onClick={() => remove(c.id)}>Excluir</AlertDialogAction></AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            } />
          ))}
        </div>
      )}
    </div>
  );
}
