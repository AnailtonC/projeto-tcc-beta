import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHeader, CardGridSkeleton } from "@/components/common/ui-bits";
import { CourseCatalog } from "@/components/courses/CourseCatalog";
import { publishedCoursesQuery } from "@/services/courses";

export const Route = createFileRoute("/cursos/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedCoursesQuery()),
  head: () => ({
    meta: [
      { title: "Cursos de TI — OrientaTI" },
      { name: "description", content: "Catálogo de cursos de tecnologia com aulas, exercícios e materiais. Filtre por área, nível e preço." },
      { property: "og:title", content: "Cursos de TI — OrientaTI" },
      { property: "og:description", content: "Cursos gratuitos e pagos em desenvolvimento, dados, segurança, redes, UX e mais." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  pendingComponent: () => (
    <PublicLayout><div className="mx-auto max-w-7xl px-4 py-14 sm:px-6"><CardGridSkeleton /></div></PublicLayout>
  ),
  component: CoursesPage,
});

function CoursesPage() {
  const { data } = useSuspenseQuery(publishedCoursesQuery());
  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <PageHeader eyebrow="Central de aprendizagem" title="Cursos" description="Cursos publicados por professores da plataforma. Conteúdos marcados como demonstrativos foram criados pela equipe OrientaTI." />
        <CourseCatalog courses={data} />
      </div>
    </PublicLayout>
  );
}
