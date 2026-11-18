import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/ui-bits";
import { AREAS } from "@/lib/areas";
import { AreaCard } from "@/components/areas/AreaCard";

export const Route = createFileRoute("/_authenticated/painel/areas/")({
  head: () => ({ meta: [{ title: "Explorar áreas — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: () => (
    <div>
      <PageHeader eyebrow="Explorar" title="Áreas de TI" description="Conheça cada área: habilidades, tecnologias, mercado e caminho de aprendizagem." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {AREAS.map((a) => <AreaCard key={a.slug} area={a} inDashboard />)}
      </div>
    </div>
  ),
});
