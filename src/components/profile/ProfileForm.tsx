import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Camera } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth, useUserId } from "@/hooks/use-auth";
import { uploadFile, validateFile } from "@/lib/storage";
import { UserAvatar } from "@/components/layout/DashboardShell";
import { FieldError } from "@/components/common/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

const schema = z.object({
  full_name: z.string().trim().min(3, "Informe seu nome completo").max(120),
  headline: z.string().trim().max(160, "Máximo de 160 caracteres").optional(),
  institution: z.string().trim().max(160).optional(),
  bio: z.string().trim().max(1000, "Máximo de 1000 caracteres").optional(),
});
type FormData = z.infer<typeof schema>;

export function ProfileForm({ variant = "student" }: { variant?: "student" | "teacher" }) {
  const userId = useUserId();
  const { profile, roles, refreshProfile } = useAuth();
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting, isDirty } } = useForm<FormData>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (profile) reset({ full_name: profile.full_name, headline: profile.headline ?? "", institution: profile.institution ?? "", bio: profile.bio ?? "" });
  }, [profile, reset]);

  if (!profile) return <Skeleton className="h-96 w-full rounded-xl" />;

  const onSubmit = async (v: FormData) => {
    const { error } = await supabase.from("profiles").update({ full_name: v.full_name, headline: v.headline || null, institution: v.institution || null, bio: v.bio || null }).eq("id", userId);
    if (error) return toast.error("Não foi possível salvar o perfil.");
    toast.success("Perfil atualizado!");
    await refreshProfile();
  };

  const onAvatar = async (file?: File) => {
    if (!file) return;
    const err = validateFile(file, "image");
    if (err) return toast.error(err);
    setUploading(true);
    try {
      const path = await uploadFile("user-media", userId, file);
      const { error } = await supabase.from("profiles").update({ avatar_url: path }).eq("id", userId);
      if (error) throw error;
      toast.success("Foto atualizada!");
      await refreshProfile();
    } catch {
      toast.error("Falha ao enviar a foto.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 lg:grid-cols-[280px_1fr]" noValidate>
      <div className="surface flex flex-col items-center p-6 text-center">
        <UserAvatar name={profile.full_name} avatar={profile.avatar_url} className="size-24 text-xl" />
        <p className="mt-4 font-semibold text-foreground">{profile.full_name}</p>
        <p className="text-sm text-muted-foreground">{profile.email}</p>
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {roles.includes("student") && <Badge variant="cyan">Aluno(a)</Badge>}
          {roles.includes("teacher") && <Badge variant="blue">Professor(a)</Badge>}
          {roles.includes("admin") && <Badge variant="warning">Admin</Badge>}
        </div>
        <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => onAvatar(e.target.files?.[0])} />
        <Button type="button" variant="outline" size="sm" className="mt-5" onClick={() => fileRef.current?.click()} disabled={uploading}>
          <Camera /> {uploading ? "Enviando..." : "Alterar foto"}
        </Button>
        <p className="mt-2 text-xs text-muted-foreground">PNG, JPG ou WEBP até 5 MB</p>
      </div>
      <div className="surface space-y-5 p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2"><Label htmlFor="full_name">Nome completo</Label><Input id="full_name" {...register("full_name")} /><FieldError msg={errors.full_name?.message} /></div>
          <div className="space-y-2"><Label htmlFor="institution">{variant === "teacher" ? "Instituição / empresa" : "Instituição de ensino"}</Label><Input id="institution" {...register("institution")} /><FieldError msg={errors.institution?.message} /></div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="headline">{variant === "teacher" ? "Título profissional" : "Curso / objetivo"}</Label>
          <Input id="headline" placeholder={variant === "teacher" ? "Ex.: Professora de Banco de Dados" : "Ex.: Análise e Desenvolvimento de Sistemas"} {...register("headline")} />
          <FieldError msg={errors.headline?.message} />
        </div>
        <div className="space-y-2"><Label htmlFor="bio">{variant === "teacher" ? "Biografia profissional" : "Sobre mim"}</Label><Textarea id="bio" rows={6} {...register("bio")} /><FieldError msg={errors.bio?.message} /></div>
        <div className="flex justify-end"><Button type="submit" variant="hero" disabled={isSubmitting || !isDirty}>{isSubmitting ? "Salvando..." : "Salvar alterações"}</Button></div>
      </div>
    </form>
  );
}
