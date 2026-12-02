import { createFileRoute, Link } from "@tanstack/react-router";
import { TEACHERS_ENABLED } from "@/lib/features";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, CheckCircle2, ClipboardList, FileClock, GraduationCap, Presentation, UserCheck, UserX, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { ListSkeleton, PageHeader, StatCard } from "@/components/common/ui-bits";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({ meta: [{ title: "Administração — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: AdminHome,
});

type Stats = Record<string, number>;

function AdminHome() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin", "stats"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("admin_stats");
      if (error) throw error;
      return data as Stats;
    },
  });
  if (isLoading) return <ListSkeleton rows={4} />;
  if (error || !data) return <p className="text-destructive">Não foi possível carregar as estatísticas.</p>;
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Administração" title="Estatísticas gerais" actions={TEACHERS_ENABLED && data.pending_teachers > 0 ? <Button asChild variant="hero"><Link to="/admin/professores">{data.pending_teachers} professor(es) pendente(s)</Link></Button> : undefined} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Total de usuários" value={data.total_users} />
        <StatCard icon={GraduationCap} label="Alunos" value={data.students} tone="cyan" />
        <StatCard icon={Presentation} label="Professores" value={data.teachers} tone="success" />
        <StatCard icon={UserCheck} label="Professores pendentes" value={data.pending_teachers} tone="warning" />
        <StatCard icon={BookOpen} label="Cursos publicados" value={data.published_courses} tone="success" />
        <StatCard icon={FileClock} label="Cursos pendentes (rascunho)" value={data.draft_courses} tone="warning" />
        <StatCard icon={ClipboardList} label="Testes realizados" value={data.tests} tone="cyan" />
        <StatCard icon={CheckCircle2} label="Aulas concluídas" value={data.lessons_completed} />
        <StatCard icon={UserX} label="Usuários suspensos" value={data.suspended} tone="warning" />
        <StatCard icon={BookOpen} label="Matrículas" value={data.enrollments} />
      </div>
    </div>
  );
}
