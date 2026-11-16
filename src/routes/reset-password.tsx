import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { KeyRound } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "@/components/common/Logo";
import { FieldError } from "@/components/common/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Redefinir senha — OrientaTI" },
      { name: "description", content: "Crie uma nova senha para sua conta OrientaTI." },
      { property: "og:title", content: "Redefinir senha — OrientaTI" },
      { property: "og:description", content: "Crie uma nova senha." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPassword,
});

const schema = z
  .object({
    password: z.string().min(8, "Mínimo de 8 caracteres").regex(/[A-Za-z]/, "Inclua letras").regex(/\d/, "Inclua números"),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "As senhas não coincidem" });

function ResetPassword() {
  const navigate = useNavigate();
  const [valid, setValid] = useState<boolean | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  useEffect(() => {
    const isRecovery = window.location.hash.includes("type=recovery");
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setValid(true);
    });
    supabase.auth.getSession().then(({ data: s }) => setValid(isRecovery || !!s.session));
    return () => data.subscription.unsubscribe();
  }, []);

  const onSubmit = async ({ password }: z.infer<typeof schema>) => {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return toast.error("Não foi possível alterar a senha. Solicite um novo link.");
    toast.success("Senha alterada com sucesso!");
    navigate({ to: "/auth", search: { mode: "login" } });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-hero px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center"><Logo /></div>
        <div className="surface p-8">
          <KeyRound className="size-8 text-cyan" />
          <h1 className="mt-3 text-2xl font-bold text-foreground">Criar nova senha</h1>
          {valid === false ? (
            <div className="mt-4 space-y-4">
              <p className="text-sm text-muted-foreground">Este link é inválido ou expirou. Solicite um novo link de recuperação.</p>
              <Button className="w-full" onClick={() => navigate({ to: "/auth", search: { mode: "forgot" } })}>Solicitar novo link</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
              <div className="space-y-2"><Label htmlFor="np">Nova senha</Label><Input id="np" type="password" autoComplete="new-password" {...register("password")} /><FieldError msg={errors.password?.message} /></div>
              <div className="space-y-2"><Label htmlFor="nc">Confirmar nova senha</Label><Input id="nc" type="password" autoComplete="new-password" {...register("confirm")} /><FieldError msg={errors.confirm?.message} /></div>
              <Button type="submit" variant="hero" className="w-full" disabled={isSubmitting || valid === null}>{isSubmitting ? "Salvando..." : "Salvar nova senha"}</Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
