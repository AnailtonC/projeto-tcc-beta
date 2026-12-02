import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { GraduationCap, MailCheck, Presentation } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Logo } from "@/components/common/Logo";
import { GoogleIcon } from "@/components/common/GoogleIcon";
import { FieldError } from "@/components/common/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { fetchRoles, homeForRoles, useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { TEACHERS_ENABLED } from "@/lib/features";

type Mode = "login" | "signup" | "forgot";
type AuthSearch = { mode?: Mode; redirect?: string };

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>): AuthSearch => ({
    mode: s.mode === "signup" || s.mode === "forgot" ? s.mode : s.mode === "login" ? "login" : undefined,
    redirect: typeof s.redirect === "string" && s.redirect.startsWith("/") && !s.redirect.startsWith("//") ? s.redirect : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Entrar ou criar conta — OrientaTI" },
      { name: "description", content: "Acesse sua conta OrientaTI ou cadastre-se como aluno ou professor." },
      { property: "og:title", content: "Entrar — OrientaTI" },
      { property: "og:description", content: "Acesse sua conta OrientaTI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

const loginSchema = z.object({
  email: z.string().trim().email("E-mail inválido"),
  password: z.string().min(1, "Informe sua senha"),
});
const signupSchema = z
  .object({
    full_name: z.string().trim().min(3, "Informe seu nome completo").max(120),
    email: z.string().trim().email("E-mail inválido").max(255),
    password: z.string().min(8, "Mínimo de 8 caracteres").regex(/[A-Za-z]/, "Inclua letras").regex(/\d/, "Inclua números"),
    confirm: z.string(),
    role: z.enum(["student", "teacher"]),
    professional_bio: z.string().trim().max(2000).optional(),
    expertise: z.string().trim().max(300).optional(),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "As senhas não coincidem" })
  .refine((v) => v.role !== "teacher" || (v.professional_bio?.length ?? 0) >= 30, { path: ["professional_bio"], message: "Descreva sua experiência (mínimo 30 caracteres)" });
const forgotSchema = z.object({ email: z.string().trim().email("E-mail inválido") });

function AuthPage() {
  const search = Route.useSearch();
  const mode: Mode = search.mode ?? "login";
  const navigate = useNavigate();
  const router = useRouter();
  const { user, ready } = useAuth();

  const goHome = async (uid: string) => {
    if (search.redirect) return router.history.replace(search.redirect);
    const roles = await fetchRoles(uid);
    navigate({ to: homeForRoles(roles), replace: true });
  };

  useEffect(() => {
    if (ready && user) void goHome(user.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, user?.id]);

  const setMode = (m: Mode) => navigate({ to: "/auth", search: { mode: m, redirect: search.redirect }, replace: true });

  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden border-r border-border bg-background-2 lg:block">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Logo />
          <div>
            <h2 className="max-w-md text-4xl font-bold leading-tight text-foreground">Descubra seu caminho na <span className="text-gradient-brand">tecnologia.</span></h2>
            <p className="mt-4 max-w-md text-muted-foreground">Teste de orientação, trilhas, cursos, portfólio e LinkedIn em uma única plataforma.</p>
          </div>
          <p className="text-xs text-muted-foreground">© OrientaTI</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md animate-fade-up">
          <div className="mb-8 lg:hidden"><Logo /></div>
          {mode !== "forgot" && (
            <div className="mb-6 grid grid-cols-2 rounded-xl border border-border bg-card p-1" role="tablist">
              {(["login", "signup"] as const).map((m) => (
                <button key={m} role="tab" aria-selected={mode === m} onClick={() => setMode(m)} className={cn("rounded-lg py-2 text-sm font-semibold transition-colors", mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
                  {m === "login" ? "Entrar" : "Criar conta"}
                </button>
              ))}
            </div>
          )}
          {mode === "login" && <LoginForm onDone={goHome} onForgot={() => setMode("forgot")} />}
          {mode === "signup" && <SignupForm />}
          {mode === "forgot" && <ForgotForm onBack={() => setMode("login")} />}
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Ao continuar, você concorda com nossa <Link to="/privacidade" className="text-cyan hover:underline">política de privacidade</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

function GoogleButton() {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      type="button"
      variant="google"
      className="h-10 w-full"
      disabled={loading}
      onClick={async () => {
        setLoading(true);
        const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/auth` });
        if (result.error) {
          toast.error("Não foi possível entrar com o Google.");
          setLoading(false);
        }
      }}
    >
      <GoogleIcon /> Continuar com Google
    </Button>
  );
}

function Divider() {
  return (
    <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
      <span className="h-px flex-1 bg-border" /> ou com e-mail <span className="h-px flex-1 bg-border" />
    </div>
  );
}

function LoginForm({ onDone, onForgot }: { onDone: (uid: string) => void; onForgot: () => void }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof loginSchema>>({ resolver: zodResolver(loginSchema) });
  const onSubmit = async (v: z.infer<typeof loginSchema>) => {
    const { data, error } = await supabase.auth.signInWithPassword(v);
    if (error) {
      toast.error(error.message.includes("Email not confirmed") ? "Confirme seu e-mail antes de entrar." : "E-mail ou senha incorretos.");
      return;
    }
    toast.success("Bem-vindo(a) de volta!");
    onDone(data.user.id);
  };
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Entrar na sua conta</h1>
      <p className="mt-1 text-sm text-muted-foreground">Continue sua jornada na tecnologia.</p>
      <div className="mt-6"><GoogleButton /></div>
      <Divider />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="space-y-2"><Label htmlFor="email">E-mail</Label><Input id="email" type="email" autoComplete="email" {...register("email")} /><FieldError msg={errors.email?.message} /></div>
        <div className="space-y-2">
          <div className="flex items-center justify-between"><Label htmlFor="password">Senha</Label><button type="button" onClick={onForgot} className="text-xs text-cyan hover:underline">Esqueci minha senha</button></div>
          <Input id="password" type="password" autoComplete="current-password" {...register("password")} /><FieldError msg={errors.password?.message} />
        </div>
        <Button type="submit" variant="hero" className="w-full" size="lg" disabled={isSubmitting}>{isSubmitting ? "Entrando..." : "Entrar"}</Button>
      </form>
    </div>
  );
}

function SignupForm() {
  const [done, setDone] = useState<string | null>(null);
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: { role: "student" },
  });
  const role = watch("role");

  const onSubmit = async (v: z.infer<typeof signupSchema>) => {
    const { error } = await supabase.auth.signUp({
      email: v.email,
      password: v.password,
      options: {
        emailRedirectTo: window.location.origin,
        data: {
          full_name: v.full_name,
          requested_role: TEACHERS_ENABLED ? v.role : "student",
          professional_bio: v.role === "teacher" ? v.professional_bio : undefined,
          expertise: v.role === "teacher" ? v.expertise : undefined,
        },
      },
    });
    if (error) {
      toast.error(error.message.includes("already") ? "Este e-mail já está cadastrado." : error.message);
      return;
    }
    setDone(v.email);
  };

  if (done) {
    return (
      <div className="surface p-8 text-center">
        <MailCheck className="mx-auto size-12 text-cyan" />
        <h1 className="mt-4 text-xl font-bold text-foreground">Confirme seu e-mail</h1>
        <p className="mt-2 text-sm text-muted-foreground">Enviamos um link de confirmação para <strong className="text-foreground">{done}</strong>. Clique nele para ativar sua conta.</p>
        {TEACHERS_ENABLED && role === "teacher" && <p className="mt-3 text-sm text-muted-foreground">Sua solicitação de acesso docente será analisada por um administrador.</p>}
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Criar sua conta</h1>
      <p className="mt-1 text-sm text-muted-foreground">Gratuito para estudantes.</p>
      <div className="mt-6"><GoogleButton /></div>
      <Divider />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {TEACHERS_ENABLED && <fieldset>
          <legend className="mb-2 text-sm font-medium text-foreground">Eu sou</legend>
          <div className="grid grid-cols-2 gap-2">
            {([["student", "Aluno(a)", GraduationCap], ["teacher", "Professor(a)", Presentation]] as const).map(([val, label, Icon]) => (
              <button key={val} type="button" onClick={() => setValue("role", val)} aria-pressed={role === val} className={cn("flex items-center gap-2 rounded-xl border p-3 text-sm font-medium transition-colors", role === val ? "border-cyan bg-cyan/10 text-foreground" : "border-border bg-card text-muted-foreground hover:border-cyan/40")}>
                <Icon className="size-4" /> {label}
              </button>
            ))}
          </div>
        </fieldset>}
        <div className="space-y-2"><Label htmlFor="full_name">Nome completo</Label><Input id="full_name" autoComplete="name" {...register("full_name")} /><FieldError msg={errors.full_name?.message} /></div>
        <div className="space-y-2"><Label htmlFor="su-email">E-mail</Label><Input id="su-email" type="email" autoComplete="email" {...register("email")} /><FieldError msg={errors.email?.message} /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2"><Label htmlFor="su-pass">Senha</Label><Input id="su-pass" type="password" autoComplete="new-password" {...register("password")} /><FieldError msg={errors.password?.message} /></div>
          <div className="space-y-2"><Label htmlFor="su-confirm">Confirmar senha</Label><Input id="su-confirm" type="password" autoComplete="new-password" {...register("confirm")} /><FieldError msg={errors.confirm?.message} /></div>
        </div>
        {TEACHERS_ENABLED && role === "teacher" && (
          <div className="space-y-4 rounded-xl border border-cyan/30 bg-cyan/5 p-4">
            <p className="text-xs text-muted-foreground">O acesso docente é liberado após aprovação de um administrador. Enquanto isso, você pode usar a plataforma como aluno(a).</p>
            <div className="space-y-2"><Label htmlFor="expertise">Áreas de atuação</Label><Input id="expertise" placeholder="Ex.: Desenvolvimento Web, Banco de Dados" {...register("expertise")} /></div>
            <div className="space-y-2"><Label htmlFor="bio">Experiência profissional e docente</Label><Textarea id="bio" rows={4} {...register("professional_bio")} /><FieldError msg={errors.professional_bio?.message} /></div>
          </div>
        )}
        <Button type="submit" variant="hero" className="w-full" size="lg" disabled={isSubmitting}>{isSubmitting ? "Criando conta..." : TEACHERS_ENABLED && role === "teacher" ? "Criar conta e solicitar acesso docente" : "Criar conta"}</Button>
      </form>
    </div>
  );
}

function ForgotForm({ onBack }: { onBack: () => void }) {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof forgotSchema>>({ resolver: zodResolver(forgotSchema) });
  const onSubmit = async ({ email }: z.infer<typeof forgotSchema>) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    if (error) return toast.error("Não foi possível enviar o e-mail. Tente novamente.");
    setSent(true);
  };
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Recuperar senha</h1>
      <p className="mt-1 text-sm text-muted-foreground">Enviaremos um link para você criar uma nova senha.</p>
      {sent ? (
        <div className="surface mt-6 p-6 text-center">
          <MailCheck className="mx-auto size-10 text-cyan" />
          <p className="mt-3 text-sm text-muted-foreground">Se o e-mail estiver cadastrado, você receberá o link em instantes.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
          <div className="space-y-2"><Label htmlFor="fp-email">E-mail</Label><Input id="fp-email" type="email" {...register("email")} /><FieldError msg={errors.email?.message} /></div>
          <Button type="submit" variant="hero" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Enviando..." : "Enviar link"}</Button>
        </form>
      )}
      <Button variant="ghost" className="mt-4 w-full" onClick={onBack}>Voltar para o login</Button>
    </div>
  );
}
