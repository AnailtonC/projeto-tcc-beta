import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, CheckCircle2, ClipboardList, ExternalLink, FolderGit2, Library, Linkedin, PlayCircle, Sparkles, Trophy } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useAuth, useUserId } from "@/hooks/use-auth";
import { checklistQuery, latestResultQuery, myLearningQuery, projectsQuery } from "@/services/courses";
import { getArea } from "@/lib/areas";
import { LINKEDIN_CHECKLIST } from "@/lib/linkedin";
import { EmptyState, ListSkeleton, Section, StatCard } from "@/components/common/ui-bits";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_authenticated/painel/")({
  head: () => ({ meta: [{ title: "Visão geral — OrientaTI" }, { name: "description", content: "Seu painel de estudos e carreira." }, { name: "robots", content: "noindex" }] }),
  component: Overview,
});

function Overview() {
  const userId = useUserId();
  const { profile } = useAuth();
  const learning = useQuery(myLearningQuery(userId));
  const results = useQuery(latestResultQuery(userId));
  const projects = useQuery(projectsQuery(userId));
  const checklist = useQuery(checklistQuery(userId));

  const latest = results.data?.[0];
  const area = getArea(latest?.recommended_area);
  const items = learning.data?.items ?? [];
  const inProgress = items.filter((i) => i.percent < 100);
  const lessonsDone = learning.data?.doneLessonIds.size ?? 0;
  const cl = (checklist.data?.checklist_data ?? {}) as Record<string, boolean>;
  const clPercent = Math.round((LINKEDIN_CHECKLIST.filter((c) => cl[c.id]).length / LINKEDIN_CHECKLIST.length) * 100);
  const firstName = profile?.full_name?.split(" ")[0] ?? "";
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";
  const chartData = items.map((i) => ({ name: i.course.title.length > 18 ? i.course.title.slice(0, 18) + "…" : i.course.title, progresso: i.percent }));

  return (
    <div className="space-y-6">
      <div className="animate-fade-up">
        <p className="font-mono text-xs uppercase tracking-widest text-cyan">Visão geral</p>
        <h1 className="mt-1 text-2xl font-bold text-foreground sm:text-3xl">{greet}{firstName && `, ${firstName}`}! 👋</h1>
        <p className="mt-1 text-muted-foreground">Acompanhe sua jornada na tecnologia.</p>
      </div>

      {/* Recommended area */}
      {results.isLoading ? (
        <Skeleton className="h-40 w-full rounded-xl" />
      ) : area && latest ? (
        <div className="surface relative overflow-hidden p-6">
          <div className="absolute inset-0 bg-gradient-hero opacity-70" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-2xl bg-gradient-brand shadow-glow"><area.icon className="size-7 text-primary-foreground" /></span>
              <div>
                <p className="text-sm text-muted-foreground">Área de TI recomendada</p>
                <p className="text-2xl font-bold text-foreground">{area.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="font-display text-4xl font-bold text-gradient-brand">{latest.compatibility}%</p>
                <p className="text-xs text-muted-foreground">compatibilidade</p>
              </div>
              <Button asChild variant="glass"><Link to="/painel/resultado">Ver resultado <ArrowRight /></Link></Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="surface flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="grid size-12 place-items-center rounded-xl bg-accent text-cyan"><ClipboardList className="size-6" /></span>
            <div>
              <p className="font-semibold text-foreground">Descubra sua área de TI</p>
              <p className="text-sm text-muted-foreground">Responda 16 perguntas e receba recomendações personalizadas.</p>
            </div>
          </div>
          <Button asChild variant="hero"><Link to="/painel/teste">Fazer o teste <ArrowRight /></Link></Button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={BookOpen} label="Cursos inscritos" value={learning.isLoading ? "–" : items.length} hint={`${items.filter((i) => i.percent === 100).length} concluídos`} />
        <StatCard icon={CheckCircle2} label="Aulas concluídas" value={learning.isLoading ? "–" : lessonsDone} tone="success" />
        <StatCard icon={FolderGit2} label="Projetos no portfólio" value={projects.isLoading ? "–" : projects.data?.length ?? 0} tone="cyan" hint={`${projects.data?.filter((p) => p.status === "concluido").length ?? 0} concluídos`} />
        <StatCard icon={Linkedin} label="Perfil LinkedIn" value={checklist.isLoading ? "–" : `${clPercent}%`} tone="warning" hint="do checklist concluído" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Section title="Cursos em andamento" actions={<Button asChild variant="ghost" size="sm"><Link to="/painel/cursos">Ver todos</Link></Button>}>
          {learning.isLoading ? <ListSkeleton rows={3} /> : inProgress.length === 0 ? (
            <EmptyState icon={Library} title="Nenhum curso em andamento" description="Explore a central de aprendizagem e inscreva-se em um curso." action={<Button asChild variant="hero"><Link to="/painel/aprendizagem">Explorar cursos</Link></Button>} />
          ) : (
            <ul className="space-y-3">
              {inProgress.slice(0, 4).map((i) => (
                <li key={i.course.id}>
                  <Link to="/painel/aprendizagem/$courseId" params={{ courseId: i.course.id }} className="block rounded-xl border border-border bg-background-2 p-4 transition-colors hover:border-cyan/40">
                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate font-medium text-foreground">{i.course.title}</p>
                      <span className="text-sm font-semibold text-foreground">{i.percent}%</span>
                    </div>
                    <Progress value={i.percent} className="mt-3" />
                    <p className="mt-2 text-xs text-muted-foreground">{i.completed} de {i.total} aulas</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <Section title="Próximas atividades">
          {learning.isLoading ? <ListSkeleton rows={3} /> : inProgress.filter((i) => i.next).length === 0 ? (
            <p className="text-sm text-muted-foreground">Nenhuma atividade pendente. Que tal começar um novo curso?</p>
          ) : (
            <ul className="space-y-2">
              {inProgress.filter((i) => i.next).slice(0, 5).map((i) => (
                <li key={i.course.id}>
                  <Link to="/painel/aprendizagem/$courseId" params={{ courseId: i.course.id }} search={{ aula: i.next!.id }} className="flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-background-2">
                    <PlayCircle className="size-5 shrink-0 text-cyan" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">{i.next!.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{i.course.title}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Section title="Progresso de aprendizagem" description="Percentual concluído em cada curso.">
          {chartData.length === 0 ? (
            <p className="text-sm text-muted-foreground">Inscreva-se em cursos para visualizar seu progresso aqui.</p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: "var(--color-accent)" }} contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, color: "var(--color-foreground)" }} formatter={(v) => [`${v}%`, "Progresso"]} />
                  <Bar dataKey="progresso" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Section>

        <Section title="Materiais recomendados" description={area ? `Para ${area.name}` : "Faça o teste para recomendações personalizadas"}>
          <ul className="space-y-2">
            {(area ?? getArea("desenvolvimento-web")!).resources.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-lg border border-border bg-background-2 px-3 py-2.5 text-sm text-foreground hover:border-cyan/40">
                  {r.title} <ExternalLink className="size-4 text-muted-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section title="Atalhos rápidos">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { to: "/painel/teste" as const, label: "Refazer teste", icon: Sparkles },
            { to: "/painel/aprendizagem" as const, label: "Buscar cursos", icon: Library },
            { to: "/painel/portfolio" as const, label: "Adicionar projeto", icon: FolderGit2 },
            { to: "/painel/linkedin" as const, label: "Melhorar LinkedIn", icon: Trophy },
          ].map((s) => (
            <Link key={s.to} to={s.to} className="flex items-center gap-3 rounded-xl border border-border bg-background-2 p-4 text-sm font-medium text-foreground transition-colors hover:border-cyan/40">
              <s.icon className="size-5 text-cyan" /> {s.label}
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}
