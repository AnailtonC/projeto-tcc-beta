import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Award, BookOpen, CheckCircle2, Library, TrendingUp } from "lucide-react";
import { useUserId } from "@/hooks/use-auth";
import { myLearningQuery } from "@/services/courses";
import { CardGridSkeleton, EmptyState, PageHeader, Section, StatCard } from "@/components/common/ui-bits";
import { CourseCard } from "@/components/courses/CourseCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/_authenticated/painel/cursos")({
  head: () => ({ meta: [{ title: "Meus cursos — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: MyCourses,
});

function MyCourses() {
  const userId = useUserId();
  const { data, isLoading } = useQuery(myLearningQuery(userId));
  const items = data?.items ?? [];
  const ongoing = items.filter((i) => i.percent < 100);
  const finished = items.filter((i) => i.percent === 100 && i.total > 0);
  const totalLessons = items.reduce((s, i) => s + i.total, 0);
  const doneLessons = items.reduce((s, i) => s + i.completed, 0);
  const overall = totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0;
  const lessonTitle = new Map(items.flatMap((i) => i.lessons.map((l) => [l.id, { title: l.title, course: i.course.title }] as const)));
  const history = (data?.progress ?? []).filter((p) => lessonTitle.has(p.lesson_id)).slice(0, 10);

  const grid = (list: typeof items) =>
    list.length === 0 ? (
      <EmptyState icon={Library} title="Nenhum curso aqui" description="Inscreva-se em cursos na central de aprendizagem." action={<Button asChild variant="hero"><Link to="/painel/aprendizagem">Explorar cursos</Link></Button>} />
    ) : (
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((i) => (
          <Link key={i.course.id} to="/painel/aprendizagem/$courseId" params={{ courseId: i.course.id }}>
            <CourseCard course={i.course} progress={i.percent} />
          </Link>
        ))}
      </div>
    );

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Aprendizagem" title="Meus cursos" description="Seus cursos, progresso e histórico de aprendizagem." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={BookOpen} label="Cursos inscritos" value={items.length} />
        <StatCard icon={Award} label="Cursos concluídos" value={finished.length} tone="success" />
        <StatCard icon={CheckCircle2} label="Aulas concluídas" value={`${doneLessons}/${totalLessons}`} tone="cyan" />
        <StatCard icon={TrendingUp} label="Progresso geral" value={`${overall}%`} tone="warning" />
      </div>
      {isLoading ? <CardGridSkeleton count={3} /> : (
        <Tabs defaultValue="ongoing">
          <TabsList>
            <TabsTrigger value="ongoing">Em andamento ({ongoing.length})</TabsTrigger>
            <TabsTrigger value="done">Concluídos ({finished.length})</TabsTrigger>
            <TabsTrigger value="all">Todos ({items.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="ongoing" className="mt-5">{grid(ongoing)}</TabsContent>
          <TabsContent value="done" className="mt-5">{grid(finished)}</TabsContent>
          <TabsContent value="all" className="mt-5">{grid(items)}</TabsContent>
        </Tabs>
      )}
      <Section title="Histórico de aprendizagem" description="Últimas aulas concluídas">
        {history.length === 0 ? <p className="text-sm text-muted-foreground">Nenhuma aula concluída ainda.</p> : (
          <ul className="divide-y divide-border">
            {history.map((h) => (
              <li key={h.id} className="flex items-center gap-3 py-3">
                <CheckCircle2 className="size-4 text-success" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-foreground">{lessonTitle.get(h.lesson_id)?.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{lessonTitle.get(h.lesson_id)?.course}</p>
                </div>
                <span className="text-xs text-muted-foreground">{format(new Date(h.completed_at), "dd/MM/yyyy")}</span>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </div>
  );
}
