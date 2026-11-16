import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { toast } from "sonner";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHeader } from "@/components/common/ui-bits";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { FieldError } from "@/components/common/FieldError";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — OrientaTI" },
      { name: "description", content: "Fale com a equipe OrientaTI: dúvidas, sugestões, parcerias e solicitações sobre seus dados." },
      { property: "og:title", content: "Contato — OrientaTI" },
      { property: "og:description", content: "Envie sua mensagem para a equipe OrientaTI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(100),
  email: z.string().trim().email("E-mail inválido").max(255),
  subject: z.string().trim().min(2, "Informe o assunto").max(150),
  message: z.string().trim().min(10, "A mensagem deve ter pelo menos 10 caracteres").max(2000, "Máximo de 2000 caracteres"),
});
type FormData = z.infer<typeof schema>;

function Contact() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormData) => {
    const { error } = await supabase.from("contact_messages").insert(values);
    if (error) return toast.error("Não foi possível enviar. Tente novamente.");
    reset();
    setSent(true);
    toast.success("Mensagem enviada!");
  };

  return (
    <PublicLayout>
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <PageHeader eyebrow="Contato" title="Fale com a gente" description="Dúvidas, sugestões ou solicitações sobre seus dados? Envie uma mensagem para a equipe." />
        {sent ? (
          <div className="surface flex flex-col items-center p-10 text-center">
            <CheckCircle2 className="size-12 text-success" />
            <h2 className="mt-4 text-xl font-semibold text-foreground">Mensagem recebida</h2>
            <p className="mt-2 text-sm text-muted-foreground">Obrigado pelo contato. A equipe vai analisar sua mensagem.</p>
            <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>Enviar outra mensagem</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="surface space-y-5 p-6 sm:p-8" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="name">Nome</Label><Input id="name" {...register("name")} /><FieldError msg={errors.name?.message} /></div>
              <div className="space-y-2"><Label htmlFor="email">E-mail</Label><Input id="email" type="email" {...register("email")} /><FieldError msg={errors.email?.message} /></div>
            </div>
            <div className="space-y-2"><Label htmlFor="subject">Assunto</Label><Input id="subject" {...register("subject")} /><FieldError msg={errors.subject?.message} /></div>
            <div className="space-y-2"><Label htmlFor="message">Mensagem</Label><Textarea id="message" rows={6} {...register("message")} /><FieldError msg={errors.message?.message} /></div>
            <Button type="submit" variant="hero" disabled={isSubmitting}><Mail /> {isSubmitting ? "Enviando..." : "Enviar mensagem"}</Button>
          </form>
        )}
      </div>
    </PublicLayout>
  );
}
