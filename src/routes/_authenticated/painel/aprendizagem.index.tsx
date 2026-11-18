import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useUserId } from "@/hooks/use-auth";
import { myLearningQuery, publishedCoursesQuery } from "@/services/courses";
import { CardGridSkeleton, PageHeader } from "@/components/common/ui-bits";
import { CourseCatalog } from "@/components/courses/CourseCatalog";

export const Route = createFileRoute("/_authenticated/painel/aprendizagem/")({
  validateSearch: (s: Record<string, unknown>): { area?: string } => ({ area: typeof s.area === "string" ? s.area : undefined }),
  head: () => ({ meta: [{ title: "Central de aprendizagem — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: Learning,
});

function Learning() {
  const { area } = Route.useSearch();
  const userId = useUserId();
  const courses = useQuery(publishedCoursesQuery());
  const learning = useQuery(myLearningQuery(userId));
  const progress = Object.fromEntries((learning.data?.items ?? []).map((i) => [i.course.id, i.percent]));
  return (
    <div>
      <PageHeader eyebrow="Aprendizagem" title="Central de aprendizagem" description="Encontre cursos por área, nível e preço. Cursos publicados por professores aparecem aqui automaticamente." />
      {courses.isLoading ? <CardGridSkeleton /> : courses.error ? (
        <p className="text-destructive">Não foi possível carregar os cursos.</p>
      ) : (
        <CourseCatalog key={area ?? "all"} courses={courses.data ?? []} inDashboard progressByCourse={progress} initialArea={area} />
      )}
    </div>
  );
}
