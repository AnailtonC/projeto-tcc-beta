import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Check, ClipboardList, Info } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useUserId } from "@/hooks/use-auth";
import { QUESTIONS, buildExplanation, isComplete, scoreAnswers, type Answers } from "@/lib/career-test";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/painel/teste")({
  head: () => ({ meta: [{ title: "Teste de carreira — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: CareerTest,
});

function CareerTest() {
  const userId = useUserId();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [saving, setSaving] = useState(false);

  const q = QUESTIONS[index];
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / QUESTIONS.length) * 100);
  const isLast = index === QUESTIONS.length - 1;

  const finish = async () => {
    if (!isComplete(answers)) {
      const missing = QUESTIONS.findIndex((qq) => !answers[qq.id]);
      setIndex(missing);
      return toast.error("Responda todas as perguntas para finalizar.");
    }
    setSaving(true);
    try {
      const scores = scoreAnswers(answers);
      const { data: test, error } = await supabase.from("career_tests").insert({ student_id: userId, answers }).select("id").single();
      if (error) throw error;
      const { error: e2 } = await supabase.from("career_results").insert({
        student_id: userId,
        test_id: test.id,
        area_scores: scores.map((s) => ({ area: s.area, points: s.points, max: s.max, percent: s.percent })),
        recommended_area: scores[0].area,
        compatibility: scores[0].percent,
        explanation: buildExplanation(scores),
      });
      if (e2) throw e2;
      await qc.invalidateQueries({ queryKey: ["me"] });
      toast.success("Resultado salvo!");
      navigate({ to: "/painel/resultado" });
    } catch {
      toast.error("Não foi possível salvar o resultado. Tente novamente.");
    } finally {
      setSaving(false);
    }
  };

  if (!started) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="surface p-8 text-center sm:p-10">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-gradient-brand shadow-glow"><ClipboardList className="size-8 text-primary-foreground" /></span>
          <h1 className="mt-6 text-3xl font-bold text-foreground">Teste de orientação profissional</h1>
          <p className="mt-3 text-muted-foreground">
            São {QUESTIONS.length} perguntas sobre interesses, preferências, raciocínio, criatividade, organização e trabalho em equipe. Leva cerca de 5 minutos.
          </p>
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-background-2 p-4 text-left text-sm text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0 text-cyan" />
            O resultado é uma orientação baseada nas suas respostas. Não é um diagnóstico psicológico nem garantia de sucesso profissional.
          </div>
          <Button variant="hero" size="lg" className="mt-8" onClick={() => setStarted(true)}>Começar teste <ArrowRight /></Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-muted-foreground">Pergunta {index + 1} de {QUESTIONS.length}</span>
          <span className="font-semibold text-foreground">{progress}%</span>
        </div>
        <Progress value={progress} aria-label="Progresso do teste" />
      </div>
      <div key={q.id} className="surface animate-fade-up p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-cyan">{q.topic}</p>
        <h2 className="mt-2 text-xl font-semibold text-foreground sm:text-2xl">{q.text}</h2>
        <div className="mt-6 space-y-3" role="radiogroup" aria-label={q.text}>
          {q.options.map((o, i) => {
            const selected = answers[q.id] === o.id;
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  setAnswers((a) => ({ ...a, [q.id]: o.id }));
                  if (!isLast) setTimeout(() => setIndex((x) => Math.min(x + 1, QUESTIONS.length - 1)), 220);
                }}
                className={cn(
                  "flex w-full items-center gap-4 rounded-xl border p-4 text-left text-sm transition-all",
                  selected ? "border-cyan bg-cyan/10 text-foreground" : "border-border bg-background-2 text-muted-foreground hover:border-cyan/40 hover:text-foreground",
                )}
              >
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-lg border font-mono text-xs", selected ? "border-cyan bg-cyan text-cyan-foreground" : "border-border")}>
                  {selected ? <Check className="size-4" /> : String.fromCharCode(65 + i)}
                </span>
                {o.label}
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <Button variant="outline" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}><ArrowLeft /> Voltar</Button>
        {isLast || answeredCount === QUESTIONS.length ? (
          <Button variant="hero" onClick={finish} disabled={saving}>{saving ? "Calculando..." : "Finalizar e ver resultado"} <Check /></Button>
        ) : (
          <Button onClick={() => setIndex((i) => Math.min(QUESTIONS.length - 1, i + 1))} disabled={!answers[q.id]}>Avançar <ArrowRight /></Button>
        )}
      </div>
    </div>
  );
}
