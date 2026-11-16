import { AREA_MAP } from "./areas";

export const LINKEDIN_CHECKLIST = [
  { id: "foto", label: "Foto de perfil", tip: "Foto nítida, rosto visível, fundo neutro e expressão amigável." },
  { id: "banner", label: "Banner", tip: "Imagem de capa relacionada à sua área ou às tecnologias que estuda." },
  { id: "titulo", label: "Título profissional", tip: "Diga o que você estuda/faz e para onde quer ir. Ex.: Estudante de ADS | Front-end." },
  { id: "sobre", label: "Seção Sobre", tip: "3 a 5 parágrafos curtos: quem você é, o que estuda, o que busca." },
  { id: "formacao", label: "Formação acadêmica", tip: "Curso, instituição e período previsto de conclusão." },
  { id: "cursos", label: "Cursos", tip: "Adicione cursos relevantes concluídos, inclusive os desta plataforma." },
  { id: "certificados", label: "Licenças e certificados", tip: "Inclua certificados verificáveis com link sempre que possível." },
  { id: "competencias", label: "Competências", tip: "Liste de 5 a 10 competências técnicas e comportamentais reais." },
  { id: "projetos", label: "Projetos", tip: "Descreva projetos com objetivo, tecnologias e resultados." },
  { id: "github", label: "Link do GitHub", tip: "Adicione seu GitHub na seção de contato ou em destaque." },
  { id: "experiencias", label: "Experiências", tip: "Inclua estágios, monitorias, trabalhos voluntários e freelas reais." },
  { id: "networking", label: "Networking", tip: "Conecte-se com colegas, professores e profissionais da área." },
] as const;

export type ChecklistData = Partial<Record<(typeof LINKEDIN_CHECKLIST)[number]["id"], boolean>>;

export interface SuggestionInput {
  name: string;
  areaSlug?: string | null;
  course?: string;
  institution?: string;
}

export function buildSuggestions({ name, areaSlug, course, institution }: SuggestionInput) {
  const area = AREA_MAP[areaSlug ?? ""] ?? AREA_MAP["desenvolvimento-web"];
  const firstName = name.split(" ")[0] || "Seu nome";
  const curso = course?.trim() || "[seu curso]";
  const inst = institution?.trim() || "[sua instituição]";
  const techs = area.technologies.slice(0, 4).join(", ");
  const role = area.roles[0];

  return {
    headline: `Estudante de ${curso} | Em formação em ${area.name} | ${area.technologies.slice(0, 3).join(" · ")}`,
    about: `Olá! Sou ${firstName}, estudante de ${curso} na ${inst}, com foco em ${area.name}.

Atualmente estou estudando ${techs} e desenvolvendo projetos práticos para consolidar o que aprendo. Tenho interesse em ${area.whatTheyDo[0].toLowerCase()} e em ${area.whatTheyDo[1].toLowerCase()}.

Busco oportunidades de estágio ou posição inicial como ${role}, onde eu possa contribuir, aprender com o time e evoluir profissionalmente.

[Adicione aqui uma conquista real, um projeto do qual se orgulha ou uma característica sua.]`,
    project: `[Nome do projeto] — Projeto desenvolvido para praticar ${area.name.toLowerCase()}.
• Objetivo: [descreva o problema que o projeto resolve]
• Tecnologias: ${techs}
• O que aprendi: [descreva 2 ou 3 aprendizados reais]
• Link: [GitHub ou demonstração]`,
    skills: `Competências técnicas em desenvolvimento: ${area.technologies.slice(0, 5).join(", ")}.
Competências comportamentais: ${area.skills.slice(-2).join(" e ").toLowerCase()}.
[Liste apenas competências que você realmente pratica.]`,
    pitch: `Sou ${firstName}, estudante de ${curso} e estou construindo minha carreira em ${area.name}. Tenho estudado ${techs} e desenvolvido projetos práticos. Estou em busca da minha primeira oportunidade como ${role} para aplicar o que aprendi e crescer junto com uma equipe.`,
  };
}
