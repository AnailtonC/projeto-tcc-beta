import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Check, Copy, RefreshCw, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth, useUserId } from "@/hooks/use-auth";
import { checklistQuery, latestResultQuery } from "@/services/courses";
import { LINKEDIN_CHECKLIST, buildSuggestions, type ChecklistData } from "@/lib/linkedin";
import { AREAS } from "@/lib/areas";
import { ListSkeleton, PageHeader, Section } from "@/components/common/ui-bits";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/painel/linkedin")({
  head: () => ({ meta: [{ title: "Carreira & LinkedIn — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: LinkedinPage,
});

const FIELDS = [
  { key: "headline", label: "Título profissional", rows: 2 },
  { key: "about", label: "Resumo (Sobre)", rows: 10 },
  { key: "project", label: "Descrição de projeto", rows: 6 },
  { key: "skills", label: "Descrição de competências", rows: 4 },
  { key: "pitch", label: "Apresentação profissional (pitch)", rows: 5 },
] as const;

function LinkedinPage() {
  const userId = useUserId();
  const { profile } = useAuth();
  const qc = useQueryClient();
  const checklist = useQuery(checklistQuery(userId));
  const results = useQuery(latestResultQuery(userId));
  const [data, setData] = useState<ChecklistData>({});
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    if (checklist.data) setData((checklist.data.checklist_data ?? {}) as ChecklistData);
  }, [checklist.data]);

  const toggle = async (id: (typeof LINKEDIN_CHECKLIST)[number]["id"], value: boolean) => {
    const next = { ...data, [id]: value };
    setData(next);
    setSaving(id);
    const { error } = await supabase.from("linkedin_checklist").upsert({ student_id: userId, checklist_data: next }, { onConflict: "student_id" });
    setSaving(null);
    if (error) {
      setData(data);
      return toast.error("Não foi possível salvar.");
    }
    qc.invalidateQueries({ queryKey: ["me", "linkedin"] });
  };

  const doneCount = LINKEDIN_CHECKLIST.filter((c) => data[c.id]).length;
  const percent = Math.round((doneCount / LINKEDIN_CHECKLIST.length) * 100);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Desenvolvimento profissional" title="Carreira & LinkedIn" description="Monte um perfil profissional completo e use sugestões de texto adaptadas à sua área." />
      <Section title="Checklist de perfil" description={`${doneCount} de ${LINKEDIN_CHECKLIST.length} etapas concluídas`} actions={<span className="font-display text-2xl font-bold text-gradient-brand">{percent}%</span>}>
        <Progress value={percent} className="mb-5" />
        {checklist.isLoading ? <ListSkeleton rows={4} /> : (
          <div className="grid gap-3 md:grid-cols-2">
            {LINKEDIN_CHECKLIST.map((c) => (
              <label key={c.id} htmlFor={`cl-${c.id}`} className={cn("flex cursor-pointer gap-3 rounded-xl border p-4 transition-colors", data[c.id] ? "border-success/40 bg-success/5" : "border-border bg-background-2 hover:border-cyan/40")}>
                <Checkbox id={`cl-${c.id}`} checked={!!data[c.id]} onCheckedChange={(v) => toggle(c.id, v === true)} disabled={saving === c.id} className="mt-0.5" />
                <div>
                  <p className={cn("text-sm font-medium", data[c.id] ? "text-foreground line-through decoration-success/60" : "text-foreground")}>{c.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{c.tip}</p>
                </div>
              </label>
            ))}
          </div>
        )}
      </Section>
      <SuggestionGenerator name={profile?.full_name ?? ""} defaultArea={results.data?.[0]?.recommended_area} defaultCourse={profile?.headline ?? ""} defaultInstitution={profile?.institution ?? ""} />
    </div>
  );
}

function SuggestionGenerator({ name, defaultArea, defaultCourse, defaultInstitution }: { name: string; defaultArea?: string; defaultCourse: string; defaultInstitution: string }) {
  const [area, setArea] = useState(defaultArea ?? "desenvolvimento-web");
  const [course, setCourse] = useState(defaultCourse);
  const [inst, setInst] = useState(defaultInstitution);
  const generated = useMemo(() => buildSuggestions({ name, areaSlug: area, course, institution: inst }), [name, area, course, inst]);
  const [texts, setTexts] = useState(generated);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => { if (defaultArea) setArea(defaultArea); }, [defaultArea]);
  useEffect(() => { setCourse((c) => c || defaultCourse); setInst((i) => i || defaultInstitution); }, [defaultCourse, defaultInstitution]);
  useEffect(() => setTexts(generated), [generated]);

  const copy = async (key: string, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(key);
    toast.success("Texto copiado!");
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <Section title="Gerador de sugestões" description="Exemplos editáveis personalizados para a área escolhida. Ajuste com suas informações reais.">
      <div className="mb-5 grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <Label>Área de TI</Label>
          <Select value={area} onValueChange={setArea}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>{AREAS.map((a) => <SelectItem key={a.slug} value={a.slug}>{a.name}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="space-y-2"><Label htmlFor="sg-course">Seu curso</Label><Input id="sg-course" value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Ex.: Ciência da Computação" /></div>
        <div className="space-y-2"><Label htmlFor="sg-inst">Instituição</Label><Input id="sg-inst" value={inst} onChange={(e) => setInst(e.target.value)} placeholder="Ex.: Universidade Federal" /></div>
      </div>
      <div className="mb-5 flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/5 p-4 text-sm text-muted-foreground">
        <ShieldAlert className="mt-0.5 size-4 shrink-0 text-warning" />
        As sugestões não inventam experiências. Substitua os trechos entre colchetes por informações verdadeiras sobre você.
      </div>
      <div className="space-y-5">
        {FIELDS.map((f) => (
          <div key={f.key} className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor={`sg-${f.key}`}>{f.label}</Label>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" onClick={() => setTexts((t) => ({ ...t, [f.key]: generated[f.key] }))}><RefreshCw /> Restaurar</Button>
                <Button variant="ghost" size="sm" onClick={() => copy(f.key, texts[f.key])}>{copied === f.key ? <Check /> : <Copy />} Copiar</Button>
              </div>
            </div>
            <Textarea id={`sg-${f.key}`} rows={f.rows} value={texts[f.key]} onChange={(e) => setTexts((t) => ({ ...t, [f.key]: e.target.value }))} className="font-mono text-xs leading-relaxed sm:text-sm" />
          </div>
        ))}
      </div>
    </Section>
  );
}
