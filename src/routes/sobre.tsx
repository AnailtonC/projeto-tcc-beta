import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, GraduationCap, HeartHandshake, ShieldCheck } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHeader } from "@/components/common/ui-bits";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre a OrientaTI" },
      { name: "description", content: "A OrientaTI é uma plataforma educacional de orientação de carreira e aprendizagem para estudantes de Tecnologia da Informação." },
      { property: "og:title", content: "Sobre a OrientaTI" },
      { property: "og:description", content: "Nossa missão: ajudar estudantes de TI a encontrar e trilhar seu caminho profissional." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

const VALUES = [
  { icon: Compass, title: "Orientação", text: "Ajudamos estudantes a conhecer as áreas de TI e tomar decisões mais conscientes sobre a carreira." },
  { icon: GraduationCap, title: "Aprendizagem", text: "Reunimos cursos, trilhas e materiais baseados em fontes oficiais e verificáveis." },
  { icon: HeartHandshake, title: "Desenvolvimento", text: "Apoiamos a construção de portfólio, perfil no LinkedIn e a preparação para estágios." },
  { icon: ShieldCheck, title: "Responsabilidade", text: "O teste de orientação é uma ferramenta de apoio, não um diagnóstico psicológico." },
];

function About() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <PageHeader eyebrow="Sobre" title="Sobre a OrientaTI" description="Uma plataforma educacional para quem está começando — ou recomeçando — na Tecnologia da Informação." />
        <div className="surface p-6 sm:p-8">
          <p className="leading-relaxed text-muted-foreground">
            A OrientaTI nasceu como um projeto acadêmico com um objetivo simples: ajudar estudantes de TI a descobrir áreas compatíveis com seus interesses, organizar seus estudos e se preparar para o mercado de trabalho. Na plataforma, alunos fazem um teste de orientação, exploram 11 áreas da tecnologia, estudam com cursos publicados por professores e acompanham seu desenvolvimento profissional.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Professores podem criar e publicar cursos com aulas, exercícios e materiais. Administradores aprovam professores e cuidam da qualidade dos conteúdos.
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {VALUES.map((v) => (
            <div key={v.title} className="surface p-6">
              <v.icon className="size-6 text-cyan" />
              <h2 className="mt-3 text-lg font-semibold text-foreground">{v.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="hero" size="lg"><Link to="/auth" search={{ mode: "signup" }}>Criar minha conta</Link></Button>
        </div>
      </div>
    </PublicLayout>
  );
}
