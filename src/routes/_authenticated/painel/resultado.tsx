import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { AlertTriangle, ArrowRight, ClipboardList, History, Info, Sparkles, Star, Trash2, UserCheck } from "lucide-react";
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useUserId } from "@/hooks/use-auth";
import { latestResultQuery } from "@/services/courses";
import { AREA_MAP, getArea } from "@/lib/areas";
import { EmptyState, ListSkeleton, PageHeader, Section } from "@/components/common/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/painel/resultado")({
  head: () => ({ meta: [{ title: "Resultado do teste — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: ResultPage,
});

type ScoreRow = { area: string; percent: number; points: number; max: number };

function ResultPage() {
  const userId = useUserId();
  const qc = useQueryClient();
  const { data: results, isLoading } = useQuery(latestResultQuery(userId));
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (isLoading) return <ListSkeleton rows={5} />;
  if (!results?.length) {
    return (
      <div>
        <PageHeader eyebrow="Resultado" title="Seu resultado" />
        <EmptyState icon={ClipboardList} title="Você ainda não fez o teste" description="Responda ao teste de orientação para ver suas áreas mais compatíveis." action={<Button asChild variant="hero"><Link to="/painel/teste">Fazer o teste</Link></Button>} />
      </div>
    );
  }

  const result = results.find((r) => r.id === selectedId) ?? results[0];
  const scores = (result.area_scores as ScoreRow[]).slice().sort((a, b) => b.percent - a.percent);
  const top = getArea(result.recommended_area)!;
  const chart = scores.map((s) => ({ name: AREA_MAP[s.area]?.name ?? s.area, percent: s.percent }));

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Resultado" title="Seu resultado" description={`Teste realizado em ${format(new Date(result.created_at), "dd 'de' MMMM 'de' yyyy, HH:mm", { locale: ptBR })}`} actions={<Button asChild variant="outline"><Link to="/painel/teste">Refazer teste</Link></Button>} />

      <div className="surface relative overflow-hidden p-6 sm:p-8">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative grid items-center gap-6 md:grid-cols-[auto_1fr_auto]">
          <span className="grid size-20 place-items-center rounded-3xl bg-gradient-brand shadow-glow"><top.icon className="size-10 text-primary-foreground" /></span>
          <div>
            <p className="text-sm text-muted-foreground">Área mais compatível</p>
            <h2 className="text-3xl font-bold text-foreground">{top.name}</h2>
            <p className="mt-1 text-muted-foreground">{top.short}</p>
          </div>
          <div className="text-left md:text-right">
            <p className="font-display text-5xl font-extrabold text-gradient-brand">{result.compatibility}%</p>
            <p className="text-sm text-muted-foreground">de compatibilidade</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Section title="Gráfico de compatibilidade" description="Percentual = pontos obtidos ÷ pontuação máxima da área × 100">
          <div className="h-[420px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chart} layout="vertical" margin={{ left: 10, right: 20 }}>
                <XAxis type="number" domain={[0, 100]} tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={150} tick={{ fill: "var(--color-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: "var(--color-accent)" }} contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, color: "var(--color-foreground)" }} formatter={(v) => [`${v}%`, "Compatibilidade"]} />
                <Bar dataKey="percent" radius={[0, 6, 6, 0]}>
                  {chart.map((_, i) => <Cell key={i} fill={i === 0 ? "var(--color-chart-2)" : i < 3 ? "var(--color-chart-1)" : "var(--color-muted)"} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Section>
        <Section title="Ranking de áreas">
          <ol className="space-y-2">
            {scores.map((s, i) => (
              <li key={s.area}>
                <Link to="/painel/areas/$slug" params={{ slug: s.area }} className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-background-2">
                  <span className={cn("grid size-7 place-items-center rounded-md font-mono text-xs", i === 0 ? "bg-cyan text-cyan-foreground" : "bg-muted text-muted-foreground")}>{i + 1}</span>
                  <span className="flex-1 text-sm text-foreground">{AREA_MAP[s.area]?.name}</span>
                  <span className="text-sm font-semibold text-foreground">{s.percent}%</span>
                </Link>
              </li>
            ))}
          </ol>
        </Section>
      </div>

      <Section title="Explicação personalizada">
        <p className="leading-relaxed text-muted-foreground">{result.explanation}</p>
      </Section>

      <div className="grid gap-6 md:grid-cols-3">
        <Section title="Características do perfil"><Items icon={UserCheck} items={top.traits} /></Section>
        <Section title="Pontos fortes"><Items icon={Star} items={top.strengths} /></Section>
        <Section title="Possíveis desafios"><Items icon={AlertTriangle} items={top.challenges} /></Section>
      </div>

      <Section title="Próximos passos recomendados">
        <ol className="grid gap-3 md:grid-cols-5">
          {top.learningPath.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-border bg-background-2 p-4">
              <span className="font-mono text-xs text-cyan">Passo {i + 1}</span>
              <p className="mt-1 font-medium text-foreground">{s.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild variant="hero"><Link to="/painel/areas/$slug" params={{ slug: top.slug }}>Conhecer a área <ArrowRight /></Link></Button>
          <Button asChild variant="outline"><Link to="/painel/aprendizagem" search={{ area: top.slug }}><Sparkles /> Cursos recomendados</Link></Button>
          <Button asChild variant="outline"><Link to="/painel/linkedin">Preparar LinkedIn</Link></Button>
        </div>
      </Section>

      <div className="flex items-start gap-3 rounded-xl border border-border bg-background-2 p-4 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-cyan" />
        Este resultado é uma ferramenta de orientação e reflexão. Não é um diagnóstico psicológico nem garantia de sucesso profissional.
      </div>

      <Section title="Histórico de testes" description={`${results.length} ${results.length === 1 ? "teste realizado" : "testes realizados"}`} actions={<History className="size-5 text-muted-foreground" />}>
        <ul className="divide-y divide-border">
          {results.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">{AREA_MAP[r.recommended_area]?.name} · {r.compatibility}%</p>
                <p className="text-xs text-muted-foreground">{format(new Date(r.created_at), "dd/MM/yyyy HH:mm")}</p>
              </div>
              {r.id === result.id ? <Badge variant="cyan">Exibindo</Badge> : <Button size="sm" variant="ghost" onClick={() => setSelectedId(r.id)}>Ver</Button>}
              <AlertDialog>
                <AlertDialogTrigger asChild><Button size="icon" variant="ghost" aria-label="Excluir resultado"><Trash2 className="text-destructive" /></Button></AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Excluir este resultado?</AlertDialogTitle>
                    <AlertDialogDescription>O teste e o resultado serão removidos do seu histórico.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={async () => {
                      const { error } = await supabase.from("career_tests").delete().eq("id", r.test_id);
                      if (error) return toast.error("Não foi possível excluir.");
                      toast.success("Resultado excluído.");
                      if (selectedId === r.id) setSelectedId(null);
                      qc.invalidateQueries({ queryKey: ["me"] });
                    }}>Excluir</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

function Items({ icon: Icon, items }: { icon: typeof Star; items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-2.5 text-sm text-muted-foreground"><Icon className="mt-0.5 size-4 shrink-0 text-cyan" />{i}</li>
      ))}
    </ul>
  );
}
