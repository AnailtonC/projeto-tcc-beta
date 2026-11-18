import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ImagePlus, Save, Send } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";
import { AREAS, LEVEL_LABEL } from "@/lib/areas";
import { uploadFile, validateFile } from "@/lib/storage";
import { CourseCover } from "@/components/courses/CourseCover";
import { FieldError } from "@/components/common/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const courseSchema = z
  .object({
    title: z.string().trim().min(3, "Mínimo de 3 caracteres").max(140),
    description: z.string().trim().min(20, "Descreva o curso (mínimo 20 caracteres)").max(4000),
    area: z.string().min(1, "Escolha a área"),
    category: z.string().trim().min(2, "Informe a categoria").max(60),
    level: z.enum(["iniciante", "intermediario", "avancado"]),
    objectives: z.string().trim().max(3000).optional(),
    is_free: z.boolean(),
    price_label: z.string().trim().max(40).optional(),
    workload_hours: z.union([z.coerce.number().int().min(1, "Mínimo 1h").max(1000, "Máximo 1000h"), z.literal("")]).optional(),
  })
  .refine((v) => v.is_free || (v.price_label?.length ?? 0) > 0, { path: ["price_label"], message: "Informe o preço (ex.: R$ 49,90)" });
export type CourseFormData = z.infer<typeof courseSchema>;

type Course = Tables<"courses">;

export function CourseForm({ userId, course, onSaved }: { userId: string; course?: Course; onSaved: (c: Course) => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<CourseFormData>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      title: course?.title ?? "",
      description: course?.description ?? "",
      area: course?.area ?? "",
      category: course?.category ?? "Curso",
      level: (course?.level as CourseFormData["level"]) ?? "iniciante",
      objectives: course?.objectives.join("\n") ?? "",
      is_free: course?.is_free ?? true,
      price_label: course?.price_label ?? "",
      workload_hours: course?.workload_hours ?? "",
    },
  });
  const isFree = watch("is_free");
  const area = watch("area");

  const save = async (v: CourseFormData, publish?: boolean) => {
    try {
      let cover_url = course?.cover_url ?? null;
      if (file) cover_url = await uploadFile("course-covers", userId, file);
      const row = {
        title: v.title,
        description: v.description,
        area: v.area,
        category: v.category,
        level: v.level,
        objectives: (v.objectives ?? "").split("\n").map((o) => o.trim()).filter(Boolean).slice(0, 12),
        is_free: v.is_free,
        price_label: v.is_free ? null : v.price_label || null,
        workload_hours: v.workload_hours === "" || v.workload_hours === undefined ? null : Number(v.workload_hours),
        cover_url,
        ...(publish !== undefined ? { status: publish ? "published" : "draft" } : {}),
      };
      const res = course
        ? await supabase.from("courses").update(row).eq("id", course.id).select().single()
        : await supabase.from("courses").insert({ ...row, teacher_id: userId, status: publish ? "published" : "draft" }).select().single();
      if (res.error) throw res.error;
      toast.success(course ? "Curso atualizado!" : publish ? "Curso publicado!" : "Rascunho salvo!");
      onSaved(res.data);
    } catch {
      toast.error("Não foi possível salvar o curso.");
    }
  };

  return (
    <form onSubmit={handleSubmit((v) => save(v, course ? undefined : false))} className="grid gap-6 lg:grid-cols-[1fr_320px]" noValidate>
      <div className="surface space-y-5 p-6">
        <div className="space-y-2"><Label htmlFor="c-title">Título</Label><Input id="c-title" {...register("title")} /><FieldError msg={errors.title?.message} /></div>
        <div className="space-y-2"><Label htmlFor="c-desc">Descrição</Label><Textarea id="c-desc" rows={5} {...register("description")} /><FieldError msg={errors.description?.message} /></div>
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-2">
            <Label>Área de TI</Label>
            <Select value={area} onValueChange={(v) => setValue("area", v, { shouldValidate: true })}>
              <SelectTrigger aria-label="Área de TI"><SelectValue placeholder="Escolha" /></SelectTrigger>
              <SelectContent>{AREAS.map((a) => <SelectItem key={a.slug} value={a.slug}>{a.name}</SelectItem>)}</SelectContent>
            </Select>
            <FieldError msg={errors.area?.message} />
          </div>
          <div className="space-y-2">
            <Label>Nível</Label>
            <Select value={watch("level")} onValueChange={(v) => setValue("level", v as CourseFormData["level"])}>
              <SelectTrigger aria-label="Nível"><SelectValue /></SelectTrigger>
              <SelectContent>{Object.entries(LEVEL_LABEL).map(([k, l]) => <SelectItem key={k} value={k}>{l}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2"><Label htmlFor="c-cat">Categoria</Label><Input id="c-cat" placeholder="Ex.: Trilha introdutória" {...register("category")} /><FieldError msg={errors.category?.message} /></div>
        </div>
        <div className="space-y-2"><Label htmlFor="c-obj">Objetivos (um por linha)</Label><Textarea id="c-obj" rows={4} placeholder={"Entender...\nAplicar...\nConstruir..."} {...register("objectives")} /></div>
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-2"><Label htmlFor="c-hours">Carga horária (h)</Label><Input id="c-hours" type="number" min={1} {...register("workload_hours")} /><FieldError msg={errors.workload_hours?.message as string | undefined} /></div>
          <div className="flex items-end gap-3 pb-2">
            <Switch id="c-free" checked={isFree} onCheckedChange={(v) => setValue("is_free", v)} />
            <Label htmlFor="c-free">Curso gratuito</Label>
          </div>
          {!isFree && <div className="space-y-2"><Label htmlFor="c-price">Preço</Label><Input id="c-price" placeholder="R$ 49,90" {...register("price_label")} /><FieldError msg={errors.price_label?.message} /></div>}
        </div>
      </div>
      <div className="space-y-4">
        <div className="surface overflow-hidden">
          {preview ? <img src={preview} alt="Prévia da capa" className="h-44 w-full object-cover" /> : <CourseCover cover={course?.cover_url} area={area || "desenvolvimento-web"} title="Capa" className="h-44" />}
          <div className="p-4">
            <Label htmlFor="c-cover" className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-border p-3 text-sm text-muted-foreground hover:border-cyan/40">
              <ImagePlus className="size-4" /> {file ? file.name : "Enviar capa (PNG, JPG, WEBP até 5 MB)"}
            </Label>
            <input id="c-cover" type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const err = validateFile(f, "image");
              if (err) return toast.error(err);
              setFile(f);
              setPreview(URL.createObjectURL(f));
            }} />
          </div>
        </div>
        <div className="surface space-y-2 p-4">
          {course ? (
            <Button type="submit" variant="hero" className="w-full" disabled={isSubmitting}><Save /> {isSubmitting ? "Salvando..." : "Atualizar curso"}</Button>
          ) : (
            <>
              <Button type="submit" variant="outline" className="w-full" disabled={isSubmitting}><Save /> Salvar rascunho</Button>
              <Button type="button" variant="hero" className="w-full" disabled={isSubmitting} onClick={handleSubmit((v) => save(v, true))}><Send /> Publicar agora</Button>
              <p className="text-xs text-muted-foreground">Dica: salve como rascunho, adicione aulas e publique quando estiver pronto.</p>
            </>
          )}
        </div>
      </div>
    </form>
  );
}
