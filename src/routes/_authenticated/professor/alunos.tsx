import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useUserId } from "@/hooks/use-auth";
import { teacherCoursesQuery, teacherStudentsQuery } from "@/services/teacher";
import { ListSkeleton, PageHeader } from "@/components/common/ui-bits";
import { StudentsTable } from "@/components/teacher/StudentsTable";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/_authenticated/professor/alunos")({
  head: () => ({ meta: [{ title: "Alunos — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: Students,
});

function Students() {
  const userId = useUserId();
  const [course, setCourse] = useState("all");
  const courses = useQuery(teacherCoursesQuery(userId));
  const { data, isLoading } = useQuery(teacherStudentsQuery(userId));
  const rows = (data ?? []).filter((r) => course === "all" || r.courseId === course);
  return (
    <div>
      <PageHeader eyebrow="Alunos" title="Alunos matriculados" description="Acompanhe o progresso dos estudantes nos seus cursos." actions={
        <Select value={course} onValueChange={setCourse}>
          <SelectTrigger className="w-64" aria-label="Filtrar por curso"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os cursos</SelectItem>
            {(courses.data ?? []).map((c) => <SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>)}
          </SelectContent>
        </Select>
      } />
      {isLoading ? <ListSkeleton /> : <StudentsTable rows={rows} />}
    </div>
  );
}
