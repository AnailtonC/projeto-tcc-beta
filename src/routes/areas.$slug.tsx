import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { AreaDetail } from "@/components/areas/AreaDetail";
import { getArea } from "@/lib/areas";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/areas/$slug")({
  loader: ({ params }) => {
    const area = getArea(params.slug);
    if (!area) throw notFound();
    return { slug: area.slug, name: area.name, short: area.short };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — Áreas de TI | OrientaTI` },
          { name: "description", content: loaderData.short },
          { property: "og:title", content: `${loaderData.name} — OrientaTI` },
          { property: "og:description", content: loaderData.short },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary" },
        ]
      : [{ title: "Área não encontrada — OrientaTI" }, { name: "robots", content: "noindex" }],
  }),
  component: AreaPage,
  notFoundComponent: () => (
    <PublicLayout>
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-foreground">Área não encontrada</h1>
        <Button asChild className="mt-6"><Link to="/areas">Ver todas as áreas</Link></Button>
      </div>
    </PublicLayout>
  ),
});

function AreaPage() {
  const { slug } = Route.useLoaderData();
  const area = getArea(slug)!;
  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Button asChild variant="ghost" size="sm" className="mb-4"><Link to="/areas"><ArrowLeft /> Todas as áreas</Link></Button>
        <AreaDetail area={area} />
      </div>
    </PublicLayout>
  );
}
