import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { AreaDetail } from "@/components/areas/AreaDetail";
import { getArea } from "@/lib/areas";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/ui-bits";

export const Route = createFileRoute("/_authenticated/painel/areas/$slug")({
  loader: ({ params }) => {
    if (!getArea(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${getArea(loaderData?.slug)?.name ?? "Área"} — OrientaTI` }, { name: "robots", content: "noindex" }] }),
  notFoundComponent: () => <EmptyState title="Área não encontrada" action={<Button asChild><Link to="/painel/areas">Ver áreas</Link></Button>} />,
  component: () => {
    const { slug } = Route.useLoaderData();
    return (
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-4"><Link to="/painel/areas"><ArrowLeft /> Todas as áreas</Link></Button>
        <AreaDetail area={getArea(slug)!} inDashboard />
      </div>
    );
  },
});
