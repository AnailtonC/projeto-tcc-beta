import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useUserId } from "@/hooks/use-auth";
import { PageHeader } from "@/components/common/ui-bits";
import { CourseForm } from "@/components/teacher/CourseForm";

export const Route = createFileRoute("/_authenticated/professor/cursos/novo")({
  head: () => ({ meta: [{ title: "Criar curso — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: NewCourse,
});

function NewCourse() {
  const userId = useUserId();
  const navigate = useNavigate();
  const qc = useQueryClient();
  return (
    <div>
      <PageHeader eyebrow="Cursos" title="Criar curso" description="Preencha as informações principais. Depois você poderá adicionar aulas e materiais." />
      <CourseForm userId={userId} onSaved={(c) => {
        qc.invalidateQueries({ queryKey: ["teacher"] });
        qc.invalidateQueries({ queryKey: ["courses"] });
        navigate({ to: "/professor/cursos/$courseId", params: { courseId: c.id }, search: { tab: "aulas" } });
      }} />
    </div>
  );
}
