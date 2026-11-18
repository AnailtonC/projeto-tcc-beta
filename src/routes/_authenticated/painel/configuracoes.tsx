import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/ui-bits";
import { SettingsPanel } from "@/components/profile/SettingsPanel";

export const Route = createFileRoute("/_authenticated/painel/configuracoes")({
  head: () => ({ meta: [{ title: "Configurações — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: () => (
    <div>
      <PageHeader eyebrow="Conta" title="Configurações" description="Senha, acesso docente e sessão." />
      <SettingsPanel />
    </div>
  ),
});
