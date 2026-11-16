import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, CheckCircle2, Clock, User } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { courseDetailQuery } from "@/services/courses";
import { CourseCover } from "@/components/courses/CourseCover";
import { MaterialItem } from "@/components/courses/MaterialItem";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getArea, LEVEL_LABEL } from "@/lib/areas";
import { useAuth } from "@/hooks/use-auth";
import { useEnroll } from "@/hooks/use-enroll";

export const Route = createFileRoute("/cursos/$courseId")({
  loader: async ({ context, params }) => {
    const course = await context.queryClient.ensureQueryData(courseDetailQuery(params.courseId));
    if (!course || course.status !== "published") throw notFound();
    return { title: course.title, description: course.description };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Cursos | OrientaTI` },
          { name: "description", content: loaderData.description.slice(0, 155) },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.description.slice(0, 155) },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary" },
        ]
      : [{ title: "Curso indisponível — OrientaTI" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <PublicLayout>
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-foreground">Curso não encontrado</h1>
        <p className="mt-2 text-muted-foreground">Ele pode ter sido removido ou ainda não foi publicado.</p>
        <Button asChild className="mt-6"><Link to="/cursos">Ver catálogo</Link></Button>
      </div>
    </PublicLayout>
  ),
  component: PublicCourse,
});

function PublicCourse() {
  const { courseId } = Route.useParams();
  const { data: course } = useSuspenseQuery(courseDetailQuery(courseId));
  const { user } = useAuth();
  const enroll = useEnroll(user?.id);
  const navigate = useNavigate();
  if (!course) return null;
  const area = getArea(course.area);

  const handleEnroll = async () => {
    if (!user) {
      navigate({ to: "/auth", search: { mode: "login", redirect: `/painel/aprendizagem/${course.id}` } });
      return;
    }
    await enroll.mutateAsync(course.id);
    navigate({ to: "/painel/aprendizagem/$courseId", params: { courseId: course.id } });
  };

  return (
    <PublicLayout>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Button asChild variant="ghost" size="sm" className="mb-4"><Link to="/cursos"><ArrowLeft /> Catálogo</Link></Button>
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <div>
              <div className="mb-3 flex flex-wrap gap-1.5">
                <Badge variant="cyan">{area?.name}</Badge>
                <Badge variant="muted">{LEVEL_LABEL[course.level]}</Badge>
                {course.is_free ? <Badge variant="success">Gratuito</Badge> : <Badge variant="warning">{course.price_label || "Pago"}</Badge>}
                {course.is_demo && <Badge variant="muted">Conteúdo demonstrativo</Badge>}
              </div>
              <h1 className="text-3xl font-bold text-foreground sm:text-4xl">{course.title}</h1>
              <p className="mt-4 whitespace-pre-line text-muted-foreground">{course.description}</p>
              <div className="mt-4 flex flex-wrap gap-5 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><User className="size-4" />{course.teacher_name}</span>
                <span className="inline-flex items-center gap-1.5"><BookOpen className="size-4" />{course.lessons.length} aulas</span>
                {course.workload_hours && <span className="inline-flex items-center gap-1.5"><Clock className="size-4" />{course.workload_hours}h</span>}
              </div>
            </div>
            {course.objectives.length > 0 && (
              <section className="surface p-6">
                <h2 className="mb-4 text-lg font-semibold text-foreground">Objetivos</h2>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {course.objectives.map((o) => (
                    <li key={o} className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan" />{o}</li>
                  ))}
                </ul>
              </section>
            )}
            <section className="surface p-6">
              <h2 className="mb-4 text-lg font-semibold text-foreground">Aulas</h2>
              <ol className="space-y-2">
                {course.lessons.map((l, i) => (
                  <li key={l.id} className="flex gap-4 rounded-xl border border-border bg-background-2 p-4">
                    <span className="font-mono text-sm text-cyan">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="font-medium text-foreground">{l.title}</p>
                      {l.description && <p className="text-sm text-muted-foreground">{l.description}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            {course.materials.length > 0 && (
              <section className="surface p-6">
                <h2 className="mb-4 text-lg font-semibold text-foreground">Materiais</h2>
                <div className="space-y-3">{course.materials.map((m) => <MaterialItem key={m.id} m={m} canOpenFiles={!!user} />)}</div>
              </section>
            )}
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="surface overflow-hidden">
              <CourseCover cover={course.cover_url} area={course.area} title={course.title} className="h-44" />
              <div className="p-5">
                <p className="font-display text-2xl font-bold text-foreground">{course.is_free ? "Gratuito" : course.price_label || "Pago"}</p>
                <Button variant="hero" className="mt-4 w-full" size="lg" onClick={handleEnroll} disabled={enroll.isPending}>
                  {enroll.isPending ? "Inscrevendo..." : user ? "Inscrever-se e começar" : "Entrar para se inscrever"}
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">Acompanhe seu progresso aula por aula no painel.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </PublicLayout>
  );
}
