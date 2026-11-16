import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHeader } from "@/components/common/ui-bits";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de privacidade — OrientaTI" },
      { name: "description", content: "Saiba quais dados a OrientaTI coleta, como são usados e quais são os seus direitos segundo a LGPD." },
      { property: "og:title", content: "Política de privacidade — OrientaTI" },
      { property: "og:description", content: "Como a OrientaTI trata seus dados pessoais." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

const SECTIONS = [
  ["Dados que coletamos", "Nome, e-mail, informações de perfil que você preencher (biografia, instituição, foto), respostas e resultados do teste de orientação, inscrições em cursos, progresso das aulas, projetos de portfólio e o checklist do LinkedIn."],
  ["Como usamos seus dados", "Para oferecer as funcionalidades da plataforma: autenticação, recomendações de áreas e cursos, acompanhamento de progresso e personalização de sugestões. Não vendemos seus dados."],
  ["Quem pode ver seus dados", "Você vê todos os seus dados. Professores veem nome e progresso apenas dos alunos inscritos nos seus cursos. Administradores podem acessar dados para gestão e moderação da plataforma."],
  ["Segurança", "As senhas são gerenciadas pelo sistema de autenticação e nunca ficam armazenadas em texto. O acesso aos dados é controlado por regras de permissão no banco de dados."],
  ["Seus direitos (LGPD)", "Você pode acessar, corrigir e solicitar a exclusão dos seus dados. Para isso, utilize a página de contato."],
  ["Sobre o teste de orientação", "O resultado do teste é uma orientação baseada nas suas respostas. Não é um diagnóstico psicológico nem garantia de sucesso profissional."],
];

function Privacy() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <PageHeader eyebrow="Legal" title="Política de privacidade" description="Última atualização: 2026." />
        <div className="space-y-4">
          {SECTIONS.map(([t, d]) => (
            <section key={t} className="surface p-6">
              <h2 className="text-lg font-semibold text-foreground">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </section>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
