import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/ui-bits";
import { ProfileForm } from "@/components/profile/ProfileForm";

export const Route = createFileRoute("/_authenticated/painel/perfil")({
  head: () => ({ meta: [{ title: "Meu perfil — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: () => (
    <div>
      <PageHeader eyebrow="Conta" title="Meu perfil" description="Mantenha suas informações atualizadas." />
      <ProfileForm />
    </div>
  ),
});
