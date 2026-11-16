import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, Compass, FolderGit2, Linkedin, ListChecks, Rocket, Route as RouteIcon, Sparkles, Target } from "lucide-react";
import heroImg from "@/assets/hero-compass.jpg";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { AREAS } from "@/lib/areas";
import { AreaCard } from "@/components/areas/AreaCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OrientaTI — Descubra seu caminho na tecnologia" },
      { name: "description", content: "Encontre sua área de TI, desenvolva habilidades e prepare-se para o mercado com orientação personalizada, cursos e carreira." },
      { property: "og:title", content: "OrientaTI — Descubra seu caminho na tecnologia" },
      { property: "og:description", content: "Teste de orientação profissional, trilhas de aprendizagem, cursos, LinkedIn e portfólio para estudantes de TI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const STEPS = [
  { icon: Target, title: "Descubra seu perfil", text: "Responda ao teste de orientação e veja quais áreas combinam com seus interesses e habilidades." },
  { icon: Compass, title: "Explore sua área", text: "Conheça o dia a dia, as tecnologias, os cargos e o mercado de cada área de TI." },
  { icon: Rocket, title: "Desenvolva suas habilidades", text: "Estude com cursos e materiais, monte seu portfólio e prepare seu LinkedIn." },
];

const FEATURES = [
  { icon: ListChecks, title: "Teste de orientação profissional", text: "16 perguntas sobre interesses, lógica, criatividade e mais, com ranking de compatibilidade por área." },
  { icon: RouteIcon, title: "Trilhas de aprendizagem", text: "Caminhos passo a passo para cada uma das 11 áreas de TI." },
  { icon: BookOpenCheck, title: "Cursos e materiais", text: "Cursos com aulas, exercícios e materiais baseados em documentação oficial." },
  { icon: Sparkles, title: "Desenvolvimento profissional", text: "Acompanhe seu progresso, atividades concluídas e estatísticas pessoais." },
  { icon: Linkedin, title: "LinkedIn", text: "Checklist de perfil e sugestões de textos personalizadas para sua área." },
  { icon: FolderGit2, title: "Portfólio", text: "Organize seus projetos com tecnologias, links do GitHub e demonstrações." },
];

function Landing() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_75%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-2 lg:pt-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan">
              <Sparkles className="size-3.5" /> Orientação de carreira para estudantes de TI
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              Descubra seu caminho na <span className="text-gradient-brand">tecnologia.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Encontre sua área de TI, desenvolva suas habilidades e prepare-se para o mercado de trabalho com orientação personalizada.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="hero" size="lg">
                <Link to="/auth" search={{ mode: "signup" }}>Começar minha jornada <ArrowRight /></Link>
              </Button>
              <Button asChild variant="glass" size="lg">
                <Link to="/areas">Explorar áreas de TI</Link>
              </Button>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
              {[["11", "áreas de TI"], ["16", "perguntas no teste"], ["12+", "cursos iniciais"]].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-2xl font-bold text-foreground">{n}</dt>
                  <dd className="text-xs text-muted-foreground">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-brand opacity-20 blur-3xl" />
            <img src={heroImg} alt="Bússola de vidro cercada por ícones de código, dados, redes e segurança" width={1280} height={1024} className="relative rounded-3xl border border-border shadow-glow" />
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan">Como funciona</p>
          <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">Três etapas para encontrar seu lugar em TI</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.title} className="surface relative p-6">
              <span className="absolute right-5 top-5 font-mono text-4xl font-bold text-muted/80">0{i + 1}</span>
              <span className="grid size-11 place-items-center rounded-xl bg-gradient-brand shadow-glow"><s.icon className="size-5 text-primary-foreground" /></span>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Áreas */}
      <section className="border-y border-border/60 bg-background-2/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan">Áreas de TI</p>
              <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">Conheça as principais carreiras</h2>
            </div>
            <Button asChild variant="outline"><Link to="/areas">Ver todas <ArrowRight /></Link></Button>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AREAS.slice(0, 8).map((a) => <AreaCard key={a.slug} area={a} />)}
          </div>
        </div>
      </section>

      {/* Recursos */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan">Recursos</p>
          <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">Tudo o que você precisa em um só lugar</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="surface surface-interactive p-6">
              <f.icon className="size-6 text-cyan" />
              <h3 className="mt-4 font-semibold text-foreground">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 text-center sm:p-16">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 bg-grid opacity-50" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold text-foreground sm:text-4xl">Seu futuro na tecnologia começa com uma escolha.</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Crie sua conta gratuita, faça o teste de orientação e comece sua trilha hoje.</p>
            <Button asChild variant="hero" size="lg" className="mt-8">
              <Link to="/auth" search={{ mode: "signup" }}>Criar minha conta <ArrowRight /></Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
