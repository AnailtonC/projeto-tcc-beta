import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Archive, ArrowLeft, Eye, Send, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useUserId } from "@/hooks/use-auth";
import { courseDetailQuery } from "@/services/courses";
import { EmptyState, ListSkeleton, PageHeader } from "@/components/common/ui-bits";
import { StatusBadge } from "@/components/courses/CourseCard";
import { CourseForm } from "@/components/teacher/CourseForm";
import { LessonManager } from "@/components/teacher/LessonManager";
import { MaterialManager } from "@/components/teacher/MaterialManager";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Tab = "info" | "aulas" | "materiais";

export const Route = createFileRoute("/_authenticated/admin/cursos/$courseId")({
  validateSearch: (s: Record<string, unknown>): { tab?: Tab } => ({ tab: ["info", "aulas", "materiais"].includes(s["tab"] as string) ? (s["tab"] as Tab) : undefined }),
  head: () => ({ meta: [{ title: "Editar curso (admin) — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: AdminEditCourse,
});

function AdminEditCourse() {
  const { courseId } = Route.useParams();
  const { tab = "info" } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const userId = useUserId();
  const qc = useQueryClient();
  const { data: course, isLoading } = useQuery(courseDetailQuery(courseId));

  if (isLoading) return <ListSkeleton rows={6} />;
  if (!course) return <EmptyState title="Curso não encontrado" action={<Button asChild><Link to="/admin/cursos">Todos os cursos</Link></Button>} />;

  const refresh = () => { qc.invalidateQueries({ queryKey: ["courses"] }); qc.invalidateQueries({ queryKey: ["admin"] }); };
  const setStatus = async (status: "draft" | "published" | "archived") => {
    if (status === "published" && course.lessons.length === 0) return toast.error("Adicione pelo menos uma aula antes de publicar.");
    const { error } = await supabase.from("courses").update({ status }).eq("id", course.id);
    if (error) return toast.error("Não foi possível alterar o status.");
    toast.success(status === "published" ? "Curso publicado! Já aparece para os alunos." : status === "archived" ? "Curso arquivado." : "Curso voltou para rascunho.");
    refresh();
  };

  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3"><Link to="/admin/cursos"><ArrowLeft /> Todos os cursos</Link></Button>
      <PageHeader
        eyebrow="Editar curso"
        title={course.title}
        actions={
          <>
            <StatusBadge status={course.status} />
            <Button asChild variant="outline"><Link to="/painel/aprendizagem/$courseId" params={{ courseId: course.id }}><Eye /> Visualizar</Link></Button>
            {course.status === "published" ? (
              <Button variant="outline" onClick={() => setStatus("draft")}><Undo2 /> Despublicar</Button>
            ) : (
              <Button variant="hero" onClick={() => setStatus("published")}><Send /> Publicar curso</Button>
            )}
            {course.status !== "archived" && <Button variant="outline" onClick={() => setStatus("archived")}><Archive /> Arquivar</Button>}
          </>
        }
      />
      <Tabs value={tab} onValueChange={(v) => navigate({ search: { tab: v as Tab }, replace: true })}>
        <TabsList className="mb-5 flex-wrap">
          <TabsTrigger value="info">Informações</TabsTrigger>
          <TabsTrigger value="aulas">Aulas ({course.lessons.length})</TabsTrigger>
          <TabsTrigger value="materiais">Materiais ({course.materials.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="info"><CourseForm key={course.updated_at} userId={userId} course={course} onSaved={refresh} /></TabsContent>
        <TabsContent value="aulas"><LessonManager courseId={course.id} lessons={course.lessons} /></TabsContent>
        <TabsContent value="materiais"><MaterialManager userId={userId} courseId={course.id} lessons={course.lessons} materials={course.materials} /></TabsContent>
      </Tabs>
    </div>
  );
}
