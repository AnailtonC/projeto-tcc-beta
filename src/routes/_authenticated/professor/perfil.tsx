import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/ui-bits";
import { ProfileForm } from "@/components/profile/ProfileForm";

export const Route = createFileRoute("/_authenticated/professor/perfil")({
  head: () => ({ meta: [{ title: "Perfil profissional — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: () => (
    <div>
      <PageHeader eyebrow="Conta" title="Perfil profissional" description="Seu nome aparece nos cursos que você publica." />
      <ProfileForm variant="teacher" />
    </div>
  ),
});
