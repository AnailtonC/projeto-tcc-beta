import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { AREAS } from "@/lib/areas";
import { AreaCard } from "@/components/areas/AreaCard";
import { PageHeader } from "@/components/common/ui-bits";

export const Route = createFileRoute("/areas/")({
  head: () => ({
    meta: [
      { title: "Áreas de TI — OrientaTI" },
      { name: "description", content: "Conheça 11 áreas de Tecnologia da Informação: habilidades, tecnologias, mercado, cargos e caminho de aprendizagem." },
      { property: "og:title", content: "Áreas de TI — OrientaTI" },
      { property: "og:description", content: "Desenvolvimento Web, Mobile, Redes, Dados, Segurança, IA, UX/UI, DevOps, QA e Suporte." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <PageHeader eyebrow="Explorar" title="Áreas de TI" description="Conheça as principais áreas da tecnologia e descubra qual combina com você." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((a) => <AreaCard key={a.slug} area={a} />)}
        </div>
      </div>
    </PublicLayout>
  ),
});
