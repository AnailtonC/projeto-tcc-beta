import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { FileStack } from "lucide-react";
import { useUserId } from "@/hooks/use-auth";
import { teacherCoursesQuery } from "@/services/teacher";
import { EmptyState, ListSkeleton, PageHeader, Section } from "@/components/common/ui-bits";
import { MaterialItem } from "@/components/courses/MaterialItem";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/professor/materiais")({
  head: () => ({ meta: [{ title: "Materiais — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: Materials,
});

function Materials() {
  const userId = useUserId();
  const { data, isLoading } = useQuery(teacherCoursesQuery(userId));
  return (
    <div>
      <PageHeader eyebrow="Conteúdo" title="Materiais" description="PDFs, links, vídeos, textos, exercícios, documentação e referências dos seus cursos." />
      {isLoading ? <ListSkeleton /> : !data?.length ? (
        <EmptyState icon={FileStack} title="Nenhum curso ainda" action={<Button asChild variant="hero"><Link to="/professor/cursos/novo">Criar curso</Link></Button>} />
      ) : (
        <div className="space-y-5">
          {data.map((c) => (
            <Section key={c.id} title={c.title} description={`${c.materials.length} materiais`} actions={<Button asChild size="sm" variant="outline"><Link to="/professor/cursos/$courseId" params={{ courseId: c.id }} search={{ tab: "materiais" }}>Adicionar material</Link></Button>}>
              {c.materials.length === 0 ? <p className="text-sm text-muted-foreground">Nenhum material neste curso.</p> : (
                <div className="space-y-3">{c.materials.map((m) => <MaterialItem key={m.id} m={m} />)}</div>
              )}
            </Section>
          ))}
        </div>
      )}
    </div>
  );
}
