import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { useUserId } from "@/hooks/use-auth";
import { PageHeader } from "@/components/common/ui-bits";
import { CourseForm } from "@/components/teacher/CourseForm";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/admin/cursos/novo")({
  head: () => ({ meta: [{ title: "Criar novo curso (admin) — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: AdminNewCourse,
});

function AdminNewCourse() {
  const userId = useUserId();
  const navigate = useNavigate();
  const qc = useQueryClient();
  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3"><Link to="/admin/cursos"><ArrowLeft /> Todos os cursos</Link></Button>
      <PageHeader eyebrow="Cursos" title="Criar novo curso" description="Preencha as informações principais. Depois adicione aulas e materiais." />
      <CourseForm userId={userId} onSaved={(c) => {
        qc.invalidateQueries({ queryKey: ["admin"] });
        qc.invalidateQueries({ queryKey: ["courses"] });
        navigate({ to: "/admin/cursos/$courseId", params: { courseId: c.id }, search: { tab: "aulas" } });
      }} />
    </div>
  );
}
