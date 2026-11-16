import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Briefcase, CheckCircle2, Code2, ExternalLink, FolderGit2, GraduationCap, Route as RouteIcon, Sparkles, TrendingUp, UserCheck } from "lucide-react";
import type { ReactNode } from "react";
import type { ITArea } from "@/lib/areas";
import { Badge } from "@/components/ui/badge";
import { publishedCoursesQuery } from "@/services/courses";
import { CourseCard } from "@/components/courses/CourseCard";
import { EmptyState } from "@/components/common/ui-bits";

function Block({ icon: Icon, title, children }: { icon: typeof Code2; title: string; children: ReactNode }) {
  return (
    <section className="surface p-6">
      <h2 className="mb-4 flex items-center gap-2.5 text-lg font-semibold text-foreground">
        <span className="grid size-8 place-items-center rounded-lg bg-accent text-cyan"><Icon className="size-4" /></span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-2.5 text-sm text-muted-foreground">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function AreaDetail({ area, inDashboard = false }: { area: ITArea; inDashboard?: boolean }) {
  const Icon = area.icon;
  const { data: courses, isLoading } = useQuery(publishedCoursesQuery());
  const related = (courses ?? []).filter((c) => c.area === area.slug);

  return (
    <div className="space-y-6">
      <header className="surface relative overflow-hidden p-6 sm:p-10">
        <div className="absolute inset-0 bg-gradient-hero opacity-80" />
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
          <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-brand shadow-glow">
            <Icon className="size-8 text-primary-foreground" />
          </span>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan">Área de TI</p>
            <h1 className="mt-1 text-3xl font-bold text-foreground sm:text-4xl">{area.name}</h1>
            <p className="mt-3 max-w-3xl text-muted-foreground">{area.description}</p>
          </div>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Block icon={Briefcase} title="O que esses profissionais fazem"><Bullets items={area.whatTheyDo} /></Block>
        <Block icon={UserCheck} title="Perfil de estudante compatível"><Bullets items={area.studentProfile} /></Block>
        <Block icon={Sparkles} title="Principais habilidades">
          <div className="flex flex-wrap gap-2">{area.skills.map((s) => <Badge key={s} variant="blue">{s}</Badge>)}</div>
        </Block>
        <Block icon={Code2} title="Tecnologias utilizadas">
          <div className="flex flex-wrap gap-2">{area.technologies.map((s) => <Badge key={s} variant="cyan" className="font-mono">{s}</Badge>)}</div>
        </Block>
        <Block icon={TrendingUp} title="Mercado de trabalho"><p className="text-sm leading-relaxed text-muted-foreground">{area.market}</p></Block>
        <Block icon={GraduationCap} title="Possíveis cargos">
          <div className="grid gap-2 sm:grid-cols-2">
            {area.roles.map((r) => <div key={r} className="rounded-lg border border-border bg-background-2 px-3 py-2 text-sm text-foreground">{r}</div>)}
          </div>
        </Block>
      </div>

      <Block icon={RouteIcon} title="Caminho de aprendizagem">
        <ol className="grid gap-4 md:grid-cols-5">
          {area.learningPath.map((step, i) => (
            <li key={step.title} className="relative rounded-xl border border-border bg-background-2 p-4">
              <span className="font-mono text-xs text-cyan">0{i + 1}</span>
              <p className="mt-1 font-semibold text-foreground">{step.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </Block>

      <div className="grid gap-6 lg:grid-cols-2">
        <Block icon={FolderGit2} title="Exemplos de projetos"><Bullets items={area.projects} /></Block>
        <Block icon={ExternalLink} title="Materiais recomendados">
          <ul className="space-y-2">
            {area.resources.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-lg border border-border bg-background-2 px-4 py-3 text-sm text-foreground transition-colors hover:border-cyan/40">
                  {r.title}
                  <ExternalLink className="size-4 text-muted-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </Block>
      </div>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">Cursos relacionados</h2>
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Carregando cursos...</p>
        ) : related.length === 0 ? (
          <EmptyState title="Ainda não há cursos publicados nesta área" description="Novos cursos são publicados por professores com frequência." />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <Link key={c.id} to={inDashboard ? "/painel/aprendizagem/$courseId" : "/cursos/$courseId"} params={{ courseId: c.id }}>
                <CourseCard course={c} />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
