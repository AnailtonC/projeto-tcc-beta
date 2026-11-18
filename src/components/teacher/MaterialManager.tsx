import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { FileStack, FileUp, Plus, Trash2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import type { Tables } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";
import { uploadFile, validateFile } from "@/lib/storage";
import { MATERIAL_TYPES, MaterialItem } from "@/components/courses/MaterialItem";
import { EmptyState } from "@/components/common/ui-bits";
import { FieldError } from "@/components/common/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

type Material = Tables<"materials">;
type Lesson = Pick<Tables<"lessons">, "id" | "title" | "order_index">;

const schema = z
  .object({
    title: z.string().trim().min(2, "Informe o título").max(160),
    type: z.enum(["pdf", "link", "video", "text", "exercise", "documentation", "reference"]),
    lesson_id: z.string(),
    description: z.string().trim().max(4000).optional(),
    external_url: z.string().trim().max(500).refine((v) => !v || /^https?:\/\/.+\..+/.test(v), "URL inválida").optional(),
  })
  .refine((v) => !["link", "video", "documentation", "reference"].includes(v.type) || !!v.external_url, { path: ["external_url"], message: "Informe o link" })
  .refine((v) => !["text", "exercise"].includes(v.type) || (v.description?.length ?? 0) >= 5, { path: ["description"], message: "Escreva o conteúdo" });
type FormData = z.infer<typeof schema>;

export function MaterialManager({ userId, courseId, lessons, materials }: { userId: string; courseId: string; lessons: Lesson[]; materials: Material[] }) {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const lessonTitle = new Map(lessons.map((l) => [l.id, l.title]));
  const refresh = () => { qc.invalidateQueries({ queryKey: ["courses", "detail", courseId] }); qc.invalidateQueries({ queryKey: ["teacher"] }); };

  const remove = async (m: Material) => {
    const { error } = await supabase.from("materials").delete().eq("id", m.id);
    if (error) return toast.error("Não foi possível excluir.");
    if (m.file_url) await supabase.storage.from("course-materials").remove([m.file_url]);
    toast.success("Material excluído.");
    refresh();
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{materials.length} materiais</p>
        <Button variant="hero" onClick={() => setOpen(true)}><Plus /> Adicionar material</Button>
      </div>
      {materials.length === 0 ? (
        <EmptyState icon={FileStack} title="Nenhum material" description="Adicione PDFs, links, vídeos, textos, exercícios e referências." action={<Button onClick={() => setOpen(true)}><Plus /> Adicionar material</Button>} />
      ) : (
        <div className="space-y-3">
          {materials.map((m) => (
            <div key={m.id}>
              {m.lesson_id && <p className="mb-1 text-xs text-muted-foreground">Aula: {lessonTitle.get(m.lesson_id)}</p>}
              <MaterialItem m={m} actions={
                <AlertDialog>
                  <AlertDialogTrigger asChild><Button size="icon" variant="ghost" aria-label="Excluir material"><Trash2 className="text-destructive" /></Button></AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader><AlertDialogTitle>Excluir material?</AlertDialogTitle><AlertDialogDescription>“{m.title}” será removido do curso.</AlertDialogDescription></AlertDialogHeader>
                    <AlertDialogFooter><AlertDialogCancel>Cancelar</AlertDialogCancel><AlertDialogAction onClick={() => remove(m)}>Excluir</AlertDialogAction></AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              } />
            </div>
          ))}
        </div>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          {open && <MaterialForm userId={userId} courseId={courseId} lessons={lessons} onDone={() => { setOpen(false); refresh(); }} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function MaterialForm({ userId, courseId, lessons, onDone }: { userId: string; courseId: string; lessons: Lesson[]; onDone: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [fileErr, setFileErr] = useState<string | null>(null);
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { type: "link", lesson_id: "none" },
  });
  const type = watch("type");

  const onSubmit = async (v: FormData) => {
    if (v.type === "pdf" && !file) return setFileErr("Selecione um arquivo PDF");
    try {
      const file_url = v.type === "pdf" && file ? await uploadFile("course-materials", userId, file) : null;
      const { error } = await supabase.from("materials").insert({
        course_id: courseId,
        lesson_id: v.lesson_id === "none" ? null : v.lesson_id,
        title: v.title,
        type: v.type,
        description: v.description || null,
        external_url: v.type === "pdf" ? null : v.external_url || null,
        file_url,
        created_by: userId,
      });
      if (error) throw error;
      toast.success("Material adicionado!");
      onDone();
    } catch {
      toast.error("Não foi possível adicionar o material.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <DialogHeader><DialogTitle>Novo material</DialogTitle><DialogDescription>PDFs são armazenados com acesso restrito a usuários logados.</DialogDescription></DialogHeader>
      <div className="my-5 space-y-4">
        <div className="space-y-2"><Label htmlFor="m-title">Título</Label><Input id="m-title" {...register("title")} /><FieldError msg={errors.title?.message} /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Tipo</Label>
            <Select value={type} onValueChange={(v) => setValue("type", v as FormData["type"])}>
              <SelectTrigger aria-label="Tipo"><SelectValue /></SelectTrigger>
              <SelectContent>{Object.entries(MATERIAL_TYPES).map(([k, t]) => <SelectItem key={k} value={k}>{t.label}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Vincular à aula</Label>
            <Select value={watch("lesson_id")} onValueChange={(v) => setValue("lesson_id", v)}>
              <SelectTrigger aria-label="Aula"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Material geral do curso</SelectItem>
                {[...lessons].sort((a, b) => a.order_index - b.order_index).map((l) => <SelectItem key={l.id} value={l.id}>{l.title}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        {type === "pdf" ? (
          <div className="space-y-2">
            <Label htmlFor="m-file" className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground hover:border-cyan/40">
              <FileUp className="size-4" /> {file ? file.name : "Selecionar PDF (até 20 MB)"}
            </Label>
            <input id="m-file" type="file" accept="application/pdf" className="hidden" onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const err = validateFile(f, "pdf");
              setFileErr(err);
              setFile(err ? null : f);
            }} />
            <FieldError msg={fileErr ?? undefined} />
          </div>
        ) : !["text", "exercise"].includes(type) && (
          <div className="space-y-2"><Label htmlFor="m-url">Link</Label><Input id="m-url" placeholder="https://..." {...register("external_url")} /><FieldError msg={errors.external_url?.message} /></div>
        )}
        <div className="space-y-2"><Label htmlFor="m-desc">{["text", "exercise"].includes(type) ? "Conteúdo" : "Descrição"}</Label><Textarea id="m-desc" rows={4} {...register("description")} /><FieldError msg={errors.description?.message} /></div>
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>Cancelar</Button>
        <Button type="submit" variant="hero" disabled={isSubmitting}>{isSubmitting ? "Salvando..." : "Adicionar"}</Button>
      </DialogFooter>
    </form>
  );
}
