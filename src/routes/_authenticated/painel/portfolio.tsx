import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ExternalLink, FolderGit2, Github, ImagePlus, Lightbulb, Pencil, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { useUserId } from "@/hooks/use-auth";
import { latestResultQuery, projectsQuery } from "@/services/courses";
import { getArea } from "@/lib/areas";
import { uploadFile, useStorageUrl, validateFile } from "@/lib/storage";
import { CardGridSkeleton, EmptyState, PageHeader, Section } from "@/components/common/ui-bits";
import { FieldError } from "@/components/common/FieldError";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/_authenticated/painel/portfolio")({
  head: () => ({ meta: [{ title: "Portfólio — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: Portfolio,
});

type Project = Tables<"student_projects">;
const STATUS: Record<string, { label: string; variant: "muted" | "warning" | "success" }> = {
  planejado: { label: "Planejado", variant: "muted" },
  em_andamento: { label: "Em andamento", variant: "warning" },
  concluido: { label: "Concluído", variant: "success" },
};

const optUrl = z.string().trim().max(500).refine((v) => !v || /^https?:\/\/.+\..+/.test(v), "Informe uma URL válida (https://...)");
const schema = z.object({
  title: z.string().trim().min(2, "Informe o título").max(140),
  description: z.string().trim().max(3000).optional(),
  technologies: z.string().trim().max(300).optional(),
  github_url: optUrl.optional(),
  demo_url: optUrl.optional(),
  status: z.enum(["planejado", "em_andamento", "concluido"]),
});
type FormData = z.infer<typeof schema>;

function Portfolio() {
  const userId = useUserId();
  const { data: projects, isLoading } = useQuery(projectsQuery(userId));
  const results = useQuery(latestResultQuery(userId));
  const [editing, setEditing] = useState<Project | "new" | null>(null);
  const area = getArea(results.data?.[0]?.recommended_area);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Desenvolvimento profissional" title="Portfólio" description="Organize seus projetos para mostrar em entrevistas, no LinkedIn e no GitHub." actions={<Button variant="hero" onClick={() => setEditing("new")}><Plus /> Adicionar projeto</Button>} />
      {isLoading ? <CardGridSkeleton count={3} /> : !projects?.length ? (
        <EmptyState icon={FolderGit2} title="Seu portfólio está vazio" description="Adicione seu primeiro projeto — mesmo projetos de estudo mostram sua evolução." action={<Button variant="hero" onClick={() => setEditing("new")}><Plus /> Adicionar projeto</Button>} />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((p) => <ProjectCard key={p.id} p={p} onEdit={() => setEditing(p)} />)}
        </div>
      )}
      {area && (
        <Section title={`Ideias de projetos para ${area.name}`} description="Exemplos para inspirar seu próximo projeto.">
          <ul className="grid gap-3 sm:grid-cols-2">
            {area.projects.map((idea) => <li key={idea} className="flex gap-2.5 rounded-lg border border-border bg-background-2 p-3 text-sm text-muted-foreground"><Lightbulb className="size-4 shrink-0 text-warning" />{idea}</li>)}
          </ul>
        </Section>
      )}
      <ProjectDialog project={editing} onClose={() => setEditing(null)} />
    </div>
  );
}

function ProjectCard({ p, onEdit }: { p: Project; onEdit: () => void }) {
  const userId = useUserId();
  const qc = useQueryClient();
  const img = useStorageUrl("user-media", p.image_url);
  const st = STATUS[p.status];
  const remove = async () => {
    const { error } = await supabase.from("student_projects").delete().eq("id", p.id);
    if (error) return toast.error("Não foi possível excluir.");
    toast.success("Projeto excluído.");
    qc.invalidateQueries({ queryKey: ["me", "projects", userId] });
  };
  return (
    <article className="surface flex flex-col overflow-hidden">
      {img ? <img src={img} alt={`Imagem do projeto ${p.title}`} className="h-40 w-full object-cover" loading="lazy" /> : (
        <div className="grid h-40 place-items-center bg-background-2 bg-grid"><FolderGit2 className="size-10 text-cyan" /></div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-foreground">{p.title}</h3>
          <Badge variant={st.variant}>{st.label}</Badge>
        </div>
        {p.description && <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.description}</p>}
        {p.technologies.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{p.technologies.map((t) => <Badge key={t} variant="cyan" className="font-mono">{t}</Badge>)}</div>}
        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="flex gap-3 text-sm">
            {p.github_url && <a href={p.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-cyan hover:underline"><Github className="size-4" /> GitHub</a>}
            {p.demo_url && <a href={p.demo_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-cyan hover:underline"><ExternalLink className="size-4" /> Demo</a>}
          </div>
          <div className="flex">
            <Button size="icon" variant="ghost" onClick={onEdit} aria-label="Editar projeto"><Pencil /></Button>
            <AlertDialog>
              <AlertDialogTrigger asChild><Button size="icon" variant="ghost" aria-label="Excluir projeto"><Trash2 className="text-destructive" /></Button></AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader><AlertDialogTitle>Excluir projeto?</AlertDialogTitle><AlertDialogDescription>“{p.title}” será removido do seu portfólio.</AlertDialogDescription></AlertDialogHeader>
                <AlertDialogFooter><AlertDialogCancel>Cancelar</AlertDialogCancel><AlertDialogAction onClick={remove}>Excluir</AlertDialogAction></AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | "new" | null; onClose: () => void }) {
  const open = project !== null;
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        {open && <ProjectForm key={project === "new" ? "new" : project.id} project={project === "new" ? null : project} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
}

function ProjectForm({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const userId = useUserId();
  const qc = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: project?.title ?? "",
      description: project?.description ?? "",
      technologies: project?.technologies.join(", ") ?? "",
      github_url: project?.github_url ?? "",
      demo_url: project?.demo_url ?? "",
      status: (project?.status as FormData["status"]) ?? "em_andamento",
    },
  });

  const onSubmit = async (v: FormData) => {
    try {
      let image_url = project?.image_url ?? null;
      if (file) image_url = await uploadFile("user-media", userId, file);
      const row = {
        title: v.title,
        description: v.description ?? "",
        technologies: (v.technologies ?? "").split(",").map((t) => t.trim()).filter(Boolean).slice(0, 15),
        github_url: v.github_url || null,
        demo_url: v.demo_url || null,
        status: v.status,
        image_url,
      };
      const { error } = project
        ? await supabase.from("student_projects").update(row).eq("id", project.id)
        : await supabase.from("student_projects").insert({ ...row, student_id: userId });
      if (error) throw error;
      toast.success(project ? "Projeto atualizado!" : "Projeto adicionado!");
      qc.invalidateQueries({ queryKey: ["me", "projects", userId] });
      onClose();
    } catch {
      toast.error("Não foi possível salvar o projeto.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <DialogHeader>
        <DialogTitle>{project ? "Editar projeto" : "Novo projeto"}</DialogTitle>
        <DialogDescription>Descreva apenas projetos que você realmente desenvolveu.</DialogDescription>
      </DialogHeader>
      <div className="my-5 space-y-4">
        <div className="space-y-2"><Label htmlFor="p-title">Título</Label><Input id="p-title" {...register("title")} /><FieldError msg={errors.title?.message} /></div>
        <div className="space-y-2"><Label htmlFor="p-desc">Descrição</Label><Textarea id="p-desc" rows={4} {...register("description")} /><FieldError msg={errors.description?.message} /></div>
        <div className="space-y-2"><Label htmlFor="p-tech">Tecnologias (separadas por vírgula)</Label><Input id="p-tech" placeholder="React, TypeScript, PostgreSQL" {...register("technologies")} /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2"><Label htmlFor="p-gh">Link do GitHub</Label><Input id="p-gh" placeholder="https://github.com/..." {...register("github_url")} /><FieldError msg={errors.github_url?.message} /></div>
          <div className="space-y-2"><Label htmlFor="p-demo">Link de demonstração</Label><Input id="p-demo" placeholder="https://..." {...register("demo_url")} /><FieldError msg={errors.demo_url?.message} /></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={watch("status")} onValueChange={(v) => setValue("status", v as FormData["status"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{Object.entries(STATUS).map(([k, s]) => <SelectItem key={k} value={k}>{s.label}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="p-img">Imagem</Label>
            <label htmlFor="p-img" className="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-input bg-transparent px-3 text-sm text-muted-foreground hover:border-cyan/40">
              <ImagePlus className="size-4" /> <span className="truncate">{file?.name ?? (project?.image_url ? "Trocar imagem" : "Escolher imagem")}</span>
            </label>
            <input id="p-img" type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const err = validateFile(f, "image");
              if (err) return toast.error(err);
              setFile(f);
            }} />
          </div>
        </div>
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
        <Button type="submit" variant="hero" disabled={isSubmitting}>{isSubmitting ? "Salvando..." : "Salvar projeto"}</Button>
      </DialogFooter>
    </form>
  );
}
