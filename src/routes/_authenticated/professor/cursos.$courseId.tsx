import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Eye, Send, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useUserId } from "@/hooks/use-auth";
import { courseDetailQuery } from "@/services/courses";
import { teacherStudentsQuery } from "@/services/teacher";
import { EmptyState, ListSkeleton, PageHeader } from "@/components/common/ui-bits";
import { StatusBadge } from "@/components/courses/CourseCard";
import { CourseForm } from "@/components/teacher/CourseForm";
import { LessonManager } from "@/components/teacher/LessonManager";
import { MaterialManager } from "@/components/teacher/MaterialManager";
import { StudentsTable } from "@/components/teacher/StudentsTable";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Tab = "info" | "aulas" | "materiais" | "alunos";

export const Route = createFileRoute("/_authenticated/professor/cursos/$courseId")({
  validateSearch: (s: Record<string, unknown>): { tab?: Tab } => ({ tab: ["info", "aulas", "materiais", "alunos"].includes(s.tab as string) ? (s.tab as Tab) : undefined }),
  head: () => ({ meta: [{ title: "Editar curso — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: EditCourse,
});

function EditCourse() {
  const { courseId } = Route.useParams();
  const { tab = "info" } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const userId = useUserId();
  const qc = useQueryClient();
  const { data: course, isLoading } = useQuery(courseDetailQuery(courseId));
  const students = useQuery(teacherStudentsQuery(userId));

  if (isLoading) return <ListSkeleton rows={6} />;
  if (!course || course.teacher_id !== userId) {
    return <EmptyState title="Curso não encontrado" description="Você só pode editar cursos criados por você." action={<Button asChild><Link to="/professor/cursos">Meus cursos</Link></Button>} />;
  }

  const refresh = () => { qc.invalidateQueries({ queryKey: ["courses"] }); qc.invalidateQueries({ queryKey: ["teacher"] }); };
  const setStatus = async (status: "draft" | "published") => {
    if (status === "published" && course.lessons.length === 0) return toast.error("Adicione pelo menos uma aula antes de publicar.");
    const { error } = await supabase.from("courses").update({ status }).eq("id", course.id);
    if (error) return toast.error("Não foi possível alterar o status.");
    toast.success(status === "published" ? "Curso publicado! Já aparece para os alunos." : "Curso voltou para rascunho.");
    refresh();
  };

  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3"><Link to="/professor/cursos"><ArrowLeft /> Meus cursos</Link></Button>
      <PageHeader
        eyebrow="Editar curso"
        title={course.title}
        actions={
          <>
            <StatusBadge status={course.status} />
            <Button asChild variant="outline"><Link to="/painel/aprendizagem/$courseId" params={{ courseId: course.id }}><Eye /> Visualizar</Link></Button>
            {course.status === "published" ? (
              <Button variant="outline" onClick={() => setStatus("draft")}><Undo2 /> Despublicar</Button>
            ) : course.status === "draft" ? (
              <Button variant="hero" onClick={() => setStatus("published")}><Send /> Publicar curso</Button>
            ) : null}
          </>
        }
      />
      {course.status === "archived" && <p className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-foreground">Este curso foi arquivado pela moderação e não aparece para os alunos.</p>}
      <Tabs value={tab} onValueChange={(v) => navigate({ search: { tab: v as Tab }, replace: true })}>
        <TabsList className="mb-5 flex-wrap">
          <TabsTrigger value="info">Informações</TabsTrigger>
          <TabsTrigger value="aulas">Aulas ({course.lessons.length})</TabsTrigger>
          <TabsTrigger value="materiais">Materiais ({course.materials.length})</TabsTrigger>
          <TabsTrigger value="alunos">Alunos</TabsTrigger>
        </TabsList>
        <TabsContent value="info"><CourseForm key={course.updated_at} userId={userId} course={course} onSaved={refresh} /></TabsContent>
        <TabsContent value="aulas"><LessonManager courseId={course.id} lessons={course.lessons} /></TabsContent>
        <TabsContent value="materiais"><MaterialManager userId={userId} courseId={course.id} lessons={course.lessons} materials={course.materials} /></TabsContent>
        <TabsContent value="alunos">
          {students.isLoading ? <ListSkeleton /> : <StudentsTable rows={(students.data ?? []).filter((r) => r.courseId === course.id)} showCourse={false} />}
        </TabsContent>
      </Tabs>
    </div>
  );
}
