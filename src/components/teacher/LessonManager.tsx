import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, ListVideo, Pencil, Plus, Trash2, Video, PencilRuler } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import type { Tables } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";
import { EmptyState } from "@/components/common/ui-bits";
import { FieldError } from "@/components/common/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

type Lesson = Tables<"lessons">;

const schema = z.object({
  title: z.string().trim().min(2, "Informe o título").max(160),
  description: z.string().trim().max(1000).optional(),
  content: z.string().trim().max(20000, "Máximo de 20.000 caracteres").optional(),
  video_url: z.string().trim().max(500).refine((v) => !v || /^https:\/\/.+/.test(v), "Use um link https:// (YouTube, Vimeo ou outro)").optional(),
  exercise: z.string().trim().max(4000).optional(),
});
type FormData = z.infer<typeof schema>;

export function LessonManager({ courseId, lessons }: { courseId: string; lessons: Lesson[] }) {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Lesson | "new" | null>(null);
  const sorted = [...lessons].sort((a, b) => a.order_index - b.order_index);
  const refresh = () => qc.invalidateQueries({ queryKey: ["courses", "detail", courseId] }).then(() => qc.invalidateQueries({ queryKey: ["teacher"] }));

  const move = async (idx: number, dir: -1 | 1) => {
    const a = sorted[idx];
    const b = sorted[idx + dir];
    if (!a || !b) return;
    const [r1, r2] = await Promise.all([
      supabase.from("lessons").update({ order_index: b.order_index }).eq("id", a.id),
      supabase.from("lessons").update({ order_index: a.order_index }).eq("id", b.id),
    ]);
    if (r1.error || r2.error) return toast.error("Não foi possível reordenar.");
    refresh();
  };

  const remove = async (l: Lesson) => {
    const { error } = await supabase.from("lessons").delete().eq("id", l.id);
    if (error) return toast.error("Não foi possível excluir a aula.");
    toast.success("Aula excluída.");
    refresh();
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{sorted.length} aulas · use as setas para organizar a ordem</p>
        <Button variant="hero" onClick={() => setEditing("new")}><Plus /> Adicionar aula</Button>
      </div>
      {sorted.length === 0 ? (
        <EmptyState icon={ListVideo} title="Nenhuma aula ainda" description="Adicione a primeira aula com texto, vídeo e exercício." action={<Button onClick={() => setEditing("new")}><Plus /> Adicionar aula</Button>} />
      ) : (
        <ol className="space-y-2">
          {sorted.map((l, i) => (
            <li key={l.id} className="flex items-center gap-3 rounded-xl border border-border bg-background-2 p-3">
              <span className="w-8 text-center font-mono text-sm text-cyan">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{l.title}</p>
                <div className="mt-0.5 flex gap-3 text-xs text-muted-foreground">
                  {l.video_url && <span className="inline-flex items-center gap-1"><Video className="size-3" /> vídeo</span>}
                  {l.exercise && <span className="inline-flex items-center gap-1"><PencilRuler className="size-3" /> exercício</span>}
                  <span>{l.content.length} caracteres</span>
                </div>
              </div>
              <Button size="icon" variant="ghost" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Mover para cima"><ArrowUp /></Button>
              <Button size="icon" variant="ghost" disabled={i === sorted.length - 1} onClick={() => move(i, 1)} aria-label="Mover para baixo"><ArrowDown /></Button>
              <Button size="icon" variant="ghost" onClick={() => setEditing(l)} aria-label="Editar aula"><Pencil /></Button>
              <AlertDialog>
                <AlertDialogTrigger asChild><Button size="icon" variant="ghost" aria-label="Excluir aula"><Trash2 className="text-destructive" /></Button></AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader><AlertDialogTitle>Excluir aula?</AlertDialogTitle><AlertDialogDescription>“{l.title}” e o progresso dos alunos nesta aula serão removidos.</AlertDialogDescription></AlertDialogHeader>
                  <AlertDialogFooter><AlertDialogCancel>Cancelar</AlertDialogCancel><AlertDialogAction onClick={() => remove(l)}>Excluir</AlertDialogAction></AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </li>
          ))}
        </ol>
      )}
      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          {editing !== null && (
            <LessonForm
              key={editing === "new" ? "new" : editing.id}
              courseId={courseId}
              lesson={editing === "new" ? null : editing}
              nextIndex={(sorted.at(-1)?.order_index ?? 0) + 1}
              onDone={() => { setEditing(null); refresh(); }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function LessonForm({ courseId, lesson, nextIndex, onDone }: { courseId: string; lesson: Lesson | null; nextIndex: number; onDone: () => void }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { title: lesson?.title ?? "", description: lesson?.description ?? "", content: lesson?.content ?? "", video_url: lesson?.video_url ?? "", exercise: lesson?.exercise ?? "" },
  });
  const onSubmit = async (v: FormData) => {
    const row = { title: v.title, description: v.description ?? "", content: v.content ?? "", video_url: v.video_url || null, exercise: v.exercise || null };
    const { error } = lesson
      ? await supabase.from("lessons").update(row).eq("id", lesson.id)
      : await supabase.from("lessons").insert({ ...row, course_id: courseId, order_index: nextIndex });
    if (error) return toast.error("Não foi possível salvar a aula.");
    toast.success(lesson ? "Aula atualizada!" : "Aula adicionada!");
    onDone();
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <DialogHeader>
        <DialogTitle>{lesson ? "Editar aula" : "Nova aula"}</DialogTitle>
        <DialogDescription>Adicione texto, um vídeo incorporável (YouTube/Vimeo) e um exercício.</DialogDescription>
      </DialogHeader>
      <div className="my-5 space-y-4">
        <div className="space-y-2"><Label htmlFor="l-title">Título</Label><Input id="l-title" {...register("title")} /><FieldError msg={errors.title?.message} /></div>
        <div className="space-y-2"><Label htmlFor="l-desc">Resumo</Label><Input id="l-desc" {...register("description")} /></div>
        <div className="space-y-2"><Label htmlFor="l-content">Conteúdo (texto)</Label><Textarea id="l-content" rows={8} {...register("content")} /><FieldError msg={errors.content?.message} /></div>
        <div className="space-y-2"><Label htmlFor="l-video">Link do vídeo</Label><Input id="l-video" placeholder="https://www.youtube.com/watch?v=..." {...register("video_url")} /><FieldError msg={errors.video_url?.message} /></div>
        <div className="space-y-2"><Label htmlFor="l-ex">Exercício</Label><Textarea id="l-ex" rows={3} {...register("exercise")} /></div>
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>Cancelar</Button>
        <Button type="submit" variant="hero" disabled={isSubmitting}>{isSubmitting ? "Salvando..." : "Salvar aula"}</Button>
      </DialogFooter>
    </form>
  );
}
