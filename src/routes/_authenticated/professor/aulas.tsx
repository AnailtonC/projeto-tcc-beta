import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ListVideo, PencilRuler, Video } from "lucide-react";
import { useUserId } from "@/hooks/use-auth";
import { teacherCoursesQuery } from "@/services/teacher";
import { EmptyState, ListSkeleton, PageHeader, Section } from "@/components/common/ui-bits";
import { StatusBadge } from "@/components/courses/CourseCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/professor/aulas")({
  head: () => ({ meta: [{ title: "Aulas — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: Lessons,
});

function Lessons() {
  const userId = useUserId();
  const { data, isLoading } = useQuery(teacherCoursesQuery(userId));
  return (
    <div>
      <PageHeader eyebrow="Conteúdo" title="Aulas" description="Todas as aulas dos seus cursos. Abra um curso para adicionar, editar, excluir ou reorganizar aulas." />
      {isLoading ? <ListSkeleton /> : !data?.length ? (
        <EmptyState icon={ListVideo} title="Nenhum curso ainda" description="Crie um curso para começar a adicionar aulas." action={<Button asChild variant="hero"><Link to="/professor/cursos/novo">Criar curso</Link></Button>} />
      ) : (
        <div className="space-y-5">
          {data.map((c) => (
            <Section key={c.id} title={c.title} description={`${c.lessons.length} aulas`} actions={<div className="flex items-center gap-2"><StatusBadge status={c.status} /><Button asChild size="sm" variant="outline"><Link to="/professor/cursos/$courseId" params={{ courseId: c.id }} search={{ tab: "aulas" }}>Gerenciar aulas</Link></Button></div>}>
              {c.lessons.length === 0 ? <p className="text-sm text-muted-foreground">Nenhuma aula neste curso.</p> : (
                <ol className="space-y-1.5">
                  {[...c.lessons].sort((a, b) => a.order_index - b.order_index).map((l, i) => (
                    <li key={l.id} className="flex items-center gap-3 rounded-lg bg-background-2 px-3 py-2 text-sm">
                      <span className="font-mono text-cyan">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1 text-foreground">{l.title}</span>
                      {l.video_url && <Video className="size-4 text-muted-foreground" aria-label="Com vídeo" />}
                      {l.exercise && <PencilRuler className="size-4 text-muted-foreground" aria-label="Com exercício" />}
                    </li>
                  ))}
                </ol>
              )}
            </Section>
          ))}
        </div>
      )}
    </div>
  );
}
