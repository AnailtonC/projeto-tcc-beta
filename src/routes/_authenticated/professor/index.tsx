import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, FilePlus2, ListVideo, Send, Users } from "lucide-react";
import { useAuth, useUserId } from "@/hooks/use-auth";
import { teacherCoursesQuery, teacherStudentsQuery } from "@/services/teacher";
import { EmptyState, ListSkeleton, PageHeader, Section, StatCard } from "@/components/common/ui-bits";
import { StatusBadge } from "@/components/courses/CourseCard";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/_authenticated/professor/")({
  head: () => ({ meta: [{ title: "Painel do professor — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: TeacherHome,
});

function TeacherHome() {
  const userId = useUserId();
  const { profile } = useAuth();
  const courses = useQuery(teacherCoursesQuery(userId));
  const students = useQuery(teacherStudentsQuery(userId));
  const list = courses.data ?? [];
  const rows = students.data ?? [];
  const avg = rows.length ? Math.round(rows.reduce((s, r) => s + r.percent, 0) / rows.length) : 0;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Painel docente" title={`Olá, ${profile?.full_name?.split(" ")[0] ?? "professor(a)"}!`} description="Gerencie seus cursos e acompanhe seus alunos." actions={<Button asChild variant="hero"><Link to="/professor/cursos/novo"><FilePlus2 /> Criar curso</Link></Button>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={BookOpen} label="Meus cursos" value={list.length} hint={`${list.filter((c) => c.status === "draft").length} rascunhos`} />
        <StatCard icon={Send} label="Publicados" value={list.filter((c) => c.status === "published").length} tone="success" />
        <StatCard icon={ListVideo} label="Aulas criadas" value={list.reduce((s, c) => s + c.lessons.length, 0)} tone="cyan" />
        <StatCard icon={Users} label="Matrículas" value={rows.length} tone="warning" hint={`Progresso médio: ${avg}%`} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Cursos recentes" actions={<Button asChild variant="ghost" size="sm"><Link to="/professor/cursos">Ver todos</Link></Button>}>
          {courses.isLoading ? <ListSkeleton rows={3} /> : list.length === 0 ? (
            <EmptyState icon={BookOpen} title="Você ainda não criou cursos" action={<Button asChild variant="hero"><Link to="/professor/cursos/novo">Criar primeiro curso</Link></Button>} />
          ) : (
            <ul className="space-y-2">
              {list.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link to="/professor/cursos/$courseId" params={{ courseId: c.id }} className="flex items-center gap-3 rounded-xl border border-border bg-background-2 p-3 hover:border-cyan/40">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-foreground">{c.title}</p>
                      <p className="text-xs text-muted-foreground">{c.lessons.length} aulas · {c.enrollments.length} alunos</p>
                    </div>
                    <StatusBadge status={c.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>
        <Section title="Progresso dos alunos" actions={<Button asChild variant="ghost" size="sm"><Link to="/professor/alunos">Ver alunos</Link></Button>}>
          {students.isLoading ? <ListSkeleton rows={3} /> : rows.length === 0 ? <p className="text-sm text-muted-foreground">Nenhum aluno matriculado ainda.</p> : (
            <ul className="space-y-3">
              {rows.slice(0, 6).map((r) => (
                <li key={r.key}>
                  <div className="flex justify-between text-sm"><span className="truncate text-foreground">{r.student.full_name}</span><span className="text-muted-foreground">{r.percent}%</span></div>
                  <p className="mb-1.5 truncate text-xs text-muted-foreground">{r.courseTitle}</p>
                  <Progress value={r.percent} />
                </li>
              ))}
            </ul>
          )}
        </Section>
      </div>
    </div>
  );
}
