import { useQuery, useQueryClient } from "@tanstack/react-query";
import { TEACHERS_ENABLED } from "@/lib/features";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Clock, KeyRound, LogOut, Presentation } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useAuth, useUserId } from "@/hooks/use-auth";
import { useSignOut } from "@/components/layout/DashboardShell";
import { Section } from "@/components/common/ui-bits";
import { FieldError } from "@/components/common/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

const pwSchema = z
  .object({
    current: z.string().min(1, "Informe a senha atual"),
    password: z.string().min(8, "Mínimo de 8 caracteres").regex(/[A-Za-z]/, "Inclua letras").regex(/\d/, "Inclua números"),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "As senhas não coincidem" });

const appSchema = z.object({
  expertise: z.string().trim().min(3, "Informe suas áreas de atuação").max(300),
  professional_bio: z.string().trim().min(30, "Mínimo de 30 caracteres").max(2000),
});

export function SettingsPanel() {
  const { user, isTeacher } = useAuth();
  const signOut = useSignOut();
  const isEmailUser = user?.app_metadata?.provider === "email";
  return (
    <div className="space-y-6">
      {isEmailUser ? <PasswordSection email={user?.email ?? ""} /> : (
        <Section title="Senha" description="Sua conta usa login com Google. A senha é gerenciada pela sua conta Google.">
          <p className="text-sm text-muted-foreground">Nenhuma ação necessária.</p>
        </Section>
      )}
      {TEACHERS_ENABLED && !isTeacher && <TeacherRequestSection />}
      {TEACHERS_ENABLED && isTeacher && (
        <Section title="Acesso docente" description="Você tem acesso ao painel do professor.">
          <Button asChild variant="outline"><Link to="/professor"><Presentation /> Ir para o painel do professor</Link></Button>
        </Section>
      )}
      <Section title="Sessão" description="Encerre sua sessão neste dispositivo.">
        <Button variant="destructive" onClick={signOut}><LogOut /> Sair da conta</Button>
      </Section>
    </div>
  );
}

function PasswordSection({ email }: { email: string }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<z.infer<typeof pwSchema>>({ resolver: zodResolver(pwSchema) });
  const onSubmit = async (v: z.infer<typeof pwSchema>) => {
    const { error: authErr } = await supabase.auth.signInWithPassword({ email, password: v.current });
    if (authErr) return toast.error("Senha atual incorreta.");
    const { error } = await supabase.auth.updateUser({ password: v.password, current_password: v.current } as never);
    if (error) return toast.error("Não foi possível alterar a senha.");
    reset();
    toast.success("Senha alterada!");
  };
  return (
    <Section title="Alterar senha" description="Use uma senha forte com letras e números.">
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-3" noValidate>
        <div className="space-y-2"><Label htmlFor="cur">Senha atual</Label><Input id="cur" type="password" autoComplete="current-password" {...register("current")} /><FieldError msg={errors.current?.message} /></div>
        <div className="space-y-2"><Label htmlFor="np">Nova senha</Label><Input id="np" type="password" autoComplete="new-password" {...register("password")} /><FieldError msg={errors.password?.message} /></div>
        <div className="space-y-2"><Label htmlFor="cp">Confirmar</Label><Input id="cp" type="password" autoComplete="new-password" {...register("confirm")} /><FieldError msg={errors.confirm?.message} /></div>
        <div className="sm:col-span-3"><Button type="submit" disabled={isSubmitting}><KeyRound /> {isSubmitting ? "Salvando..." : "Alterar senha"}</Button></div>
      </form>
    </Section>
  );
}

function TeacherRequestSection() {
  const userId = useUserId();
  const qc = useQueryClient();
  const { data: apps, isLoading } = useQuery({
    queryKey: ["me", "teacher-applications", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("teacher_applications").select("*").eq("user_id", userId).order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof appSchema>>({ resolver: zodResolver(appSchema) });
  const pending = apps?.find((a) => a.status === "pending");
  const last = apps?.[0];

  const onSubmit = async (v: z.infer<typeof appSchema>) => {
    const { error } = await supabase.from("teacher_applications").insert({ user_id: userId, ...v });
    if (error) return toast.error("Não foi possível enviar a solicitação.");
    toast.success("Solicitação enviada para análise.");
    qc.invalidateQueries({ queryKey: ["me", "teacher-applications"] });
  };

  return (
    <Section title="Solicitar acesso docente" description="Professores podem criar e publicar cursos após aprovação de um administrador.">
      {isLoading ? null : pending ? (
        <div className="flex items-center gap-3 rounded-xl border border-warning/30 bg-warning/5 p-4 text-sm">
          <Clock className="size-5 text-warning" />
          <span className="text-foreground">Sua solicitação está em análise. Você será liberado(a) assim que um administrador aprovar.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {last?.status === "rejected" && (
            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-foreground">
              <Badge variant="danger">Não aprovada</Badge>
              <p className="mt-2 text-muted-foreground">{last.review_note || "Sua última solicitação não foi aprovada. Você pode enviar uma nova."}</p>
            </div>
          )}
          <div className="space-y-2"><Label htmlFor="exp">Áreas de atuação</Label><Input id="exp" placeholder="Ex.: Redes de Computadores, Segurança" {...register("expertise")} /><FieldError msg={errors.expertise?.message} /></div>
          <div className="space-y-2"><Label htmlFor="pbio">Experiência profissional e docente</Label><Textarea id="pbio" rows={4} {...register("professional_bio")} /><FieldError msg={errors.professional_bio?.message} /></div>
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Enviando..." : "Enviar solicitação"}</Button>
        </form>
      )}
    </Section>
  );
}
