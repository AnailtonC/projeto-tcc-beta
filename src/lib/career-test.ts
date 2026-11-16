import { AREAS, AREA_MAP, type AreaSlug } from "./areas";

export type Weights = Partial<Record<AreaSlug, number>>;

export interface QuestionOption {
  id: string;
  label: string;
  weights: Weights;
}

export interface Question {
  id: string;
  topic: string;
  text: string;
  options: QuestionOption[];
}

const W = {
  web: "desenvolvimento-web",
  mob: "desenvolvimento-mobile",
  red: "redes",
  bd: "banco-de-dados",
  seg: "seguranca",
  ia: "inteligencia-artificial",
  dad: "ciencia-de-dados",
  ux: "ux-ui",
  dev: "devops-cloud",
  qa: "qa-testes",
  sup: "suporte-tecnico",
} as const satisfies Record<string, AreaSlug>;

type Short = keyof typeof W;
const w = (o: Partial<Record<Short, number>>): Weights =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [W[k as Short], v])) as Weights;

export const QUESTIONS: Question[] = [
  { id: "q1", topic: "Interesses", text: "Qual atividade você faria por horas sem perceber o tempo passar?", options: [
    { id: "a", label: "Criar um site ou aplicativo que muitas pessoas usem", weights: w({ web: 3, mob: 2, ux: 1 }) },
    { id: "b", label: "Montar e configurar computadores e redes", weights: w({ red: 3, sup: 2, dev: 1 }) },
    { id: "c", label: "Descobrir padrões escondidos em números e gráficos", weights: w({ dad: 3, ia: 2, bd: 1 }) },
    { id: "d", label: "Investigar como um sistema poderia ser invadido", weights: w({ seg: 3, qa: 1, red: 1 }) },
  ]},
  { id: "q2", topic: "Preferências", text: "Que tipo de resultado mais te motiva no fim do dia?", options: [
    { id: "a", label: "Uma interface bonita e fácil de usar", weights: w({ ux: 3, web: 2, mob: 1 }) },
    { id: "b", label: "Tudo funcionando de forma estável, sem quedas", weights: w({ dev: 3, red: 2, sup: 1 }) },
    { id: "c", label: "Uma resposta confiável baseada em evidências", weights: w({ dad: 3, bd: 2, qa: 1 }) },
    { id: "d", label: "Ver uma máquina aprender a fazer algo sozinha", weights: w({ ia: 3, dad: 2 }) },
  ]},
  { id: "q3", topic: "Raciocínio lógico", text: "Diante de um quebra-cabeça lógico difícil, você costuma...", options: [
    { id: "a", label: "Dividir em partes e escrever um passo a passo", weights: w({ web: 2, mob: 2, bd: 1 }) },
    { id: "b", label: "Buscar padrões e testar hipóteses", weights: w({ ia: 3, dad: 2, seg: 1 }) },
    { id: "c", label: "Testar cada possibilidade até achar onde está o erro", weights: w({ qa: 3, sup: 2, seg: 1 }) },
    { id: "d", label: "Desenhar um esquema visual para enxergar o todo", weights: w({ ux: 2, red: 2, bd: 1 }) },
  ]},
  { id: "q4", topic: "Criatividade", text: "Como você se vê em relação à criatividade?", options: [
    { id: "a", label: "Adoro criar visuais, combinar cores e montar layouts", weights: w({ ux: 3, mob: 2, web: 1 }) },
    { id: "b", label: "Sou criativo(a) para encontrar soluções técnicas", weights: w({ dev: 2, web: 2, ia: 1 }) },
    { id: "c", label: "Prefiro seguir métodos e padrões bem definidos", weights: w({ red: 2, bd: 2, qa: 2 }) },
    { id: "d", label: "Sou criativo(a) imaginando como algo pode dar errado", weights: w({ seg: 3, qa: 2 }) },
  ]},
  { id: "q5", topic: "Resolução de problemas", text: "Um colega diz que o computador está travando. O que você faz primeiro?", options: [
    { id: "a", label: "Pergunto o que aconteceu e investigo com calma", weights: w({ sup: 3, red: 1 }) },
    { id: "b", label: "Verifico a conexão, a rede e os serviços", weights: w({ red: 3, dev: 1, sup: 1 }) },
    { id: "c", label: "Checo se não é vírus ou algum acesso suspeito", weights: w({ seg: 3, sup: 1 }) },
    { id: "d", label: "Anoto os passos para conseguir reproduzir o problema", weights: w({ qa: 3, sup: 1 }) },
  ]},
  { id: "q6", topic: "Organização", text: "Como você organiza seus estudos e tarefas?", options: [
    { id: "a", label: "Planilhas e listas bem estruturadas", weights: w({ bd: 3, dad: 2, qa: 1 }) },
    { id: "b", label: "Quadros visuais, cores e mapas mentais", weights: w({ ux: 3, mob: 1 }) },
    { id: "c", label: "Automatizo lembretes e rotinas com ferramentas", weights: w({ dev: 3, web: 1 }) },
    { id: "d", label: "Checklists rigorosos que sigo à risca", weights: w({ qa: 2, seg: 2, red: 1 }) },
  ]},
  { id: "q7", topic: "Trabalho em equipe", text: "Em um projeto em grupo, você naturalmente...", options: [
    { id: "a", label: "Cuida da apresentação e da experiência de quem vai usar", weights: w({ ux: 3, mob: 1 }) },
    { id: "b", label: "Programa a parte principal do projeto", weights: w({ web: 3, mob: 2 }) },
    { id: "c", label: "Revisa tudo e encontra os erros", weights: w({ qa: 3, seg: 1 }) },
    { id: "d", label: "Ajuda os colegas com dúvidas técnicas", weights: w({ sup: 3, dev: 1 }) },
  ]},
  { id: "q8", topic: "Infraestrutura", text: "Qual frase sobre infraestrutura combina mais com você?", options: [
    { id: "a", label: "Quero entender roteadores, cabos e protocolos", weights: w({ red: 3, sup: 1 }) },
    { id: "b", label: "Quero colocar sistemas na nuvem e automatizar publicações", weights: w({ dev: 3, web: 1 }) },
    { id: "c", label: "Prefiro que alguém cuide disso enquanto eu crio a aplicação", weights: w({ web: 2, mob: 2, ux: 1 }) },
    { id: "d", label: "Quero garantir que os servidores estejam protegidos", weights: w({ seg: 3, red: 1 }) },
  ]},
  { id: "q9", topic: "Programação", text: "Qual é a sua relação com programação?", options: [
    { id: "a", label: "Gosto de programar e criar funcionalidades", weights: w({ web: 3, mob: 3 }) },
    { id: "b", label: "Gosto de programar para analisar dados ou treinar modelos", weights: w({ ia: 3, dad: 2 }) },
    { id: "c", label: "Programo para automatizar tarefas e criar scripts", weights: w({ dev: 3, sup: 1, qa: 1 }) },
    { id: "d", label: "Prefiro programar pouco e focar em outras habilidades", weights: w({ ux: 2, sup: 2, red: 1 }) },
  ]},
  { id: "q10", topic: "Segurança", text: "Ao ler uma notícia sobre vazamento de dados, você pensa primeiro...", options: [
    { id: "a", label: "Como os invasores conseguiram entrar?", weights: w({ seg: 3, red: 1 }) },
    { id: "b", label: "Como o banco de dados deveria estar protegido?", weights: w({ bd: 3, seg: 1 }) },
    { id: "c", label: "Que testes poderiam ter evitado isso?", weights: w({ qa: 3, seg: 1 }) },
    { id: "d", label: "Como orientar as pessoas afetadas?", weights: w({ sup: 2, ux: 2 }) },
  ]},
  { id: "q11", topic: "Dados", text: "Você recebeu uma planilha enorme com dados de vendas. O que faz?", options: [
    { id: "a", label: "Crio gráficos e procuro tendências", weights: w({ dad: 3, ia: 1 }) },
    { id: "b", label: "Organizo em tabelas relacionadas, sem repetição", weights: w({ bd: 3, dad: 1 }) },
    { id: "c", label: "Penso em um modelo para prever as vendas futuras", weights: w({ ia: 3, dad: 2 }) },
    { id: "d", label: "Imagino um painel fácil para a equipe consultar", weights: w({ ux: 2, web: 2 }) },
  ]},
  { id: "q12", topic: "Experiência do usuário", text: "Quando você usa um aplicativo confuso, você...", options: [
    { id: "a", label: "Imagina como redesenharia as telas", weights: w({ ux: 3, mob: 1 }) },
    { id: "b", label: "Pensa em como reconstruiria o código", weights: w({ web: 2, mob: 2 }) },
    { id: "c", label: "Anota os problemas para reportar", weights: w({ qa: 3, ux: 1 }) },
    { id: "d", label: "Ajuda outras pessoas a conseguirem usá-lo", weights: w({ sup: 3 }) },
  ]},
  { id: "q13", topic: "Desenvolvimento de sistemas", text: "Qual parte de um sistema mais desperta seu interesse?", options: [
    { id: "a", label: "A interface e a interação com o usuário", weights: w({ web: 2, ux: 2, mob: 2 }) },
    { id: "b", label: "Os dados e como eles são armazenados", weights: w({ bd: 3, dad: 1 }) },
    { id: "c", label: "A infraestrutura que mantém tudo no ar", weights: w({ dev: 3, red: 2 }) },
    { id: "d", label: "A inteligência que toma decisões automaticamente", weights: w({ ia: 3, dad: 1 }) },
  ]},
  { id: "q14", topic: "Ambiente de trabalho", text: "Em qual cenário você se imagina trabalhando?", options: [
    { id: "a", label: "Criando produtos digitais em uma startup", weights: w({ web: 2, mob: 2, ux: 1 }) },
    { id: "b", label: "Em um centro de operações monitorando sistemas", weights: w({ seg: 2, dev: 2, red: 2 }) },
    { id: "c", label: "Analisando dados e conduzindo experimentos", weights: w({ dad: 3, ia: 2 }) },
    { id: "d", label: "Atendendo e ajudando pessoas diretamente", weights: w({ sup: 3, ux: 1 }) },
  ]},
  { id: "q15", topic: "Aprendizagem", text: "Como você prefere aprender algo novo?", options: [
    { id: "a", label: "Construindo um projeto prático do zero", weights: w({ web: 2, mob: 2, dev: 1 }) },
    { id: "b", label: "Lendo documentação e estudando a teoria a fundo", weights: w({ bd: 2, ia: 2, red: 1 }) },
    { id: "c", label: "Desmontando e testando como algo funciona", weights: w({ seg: 2, qa: 2, sup: 1 }) },
    { id: "d", label: "Observando como as pessoas usam as coisas", weights: w({ ux: 3, sup: 1 }) },
  ]},
  { id: "q16", topic: "Portfólio", text: "Qual destes projetos você escolheria para o seu portfólio?", options: [
    { id: "a", label: "Um aplicativo de celular", weights: w({ mob: 3, ux: 1 }) },
    { id: "b", label: "Um sistema web completo", weights: w({ web: 3, bd: 1 }) },
    { id: "c", label: "Um dashboard de análise de dados", weights: w({ dad: 3, bd: 1 }) },
    { id: "d", label: "Um laboratório de redes e servidores seguros", weights: w({ red: 2, dev: 2, seg: 1 }) },
  ]},
];

export type Answers = Record<string, string>;

export interface AreaScore {
  area: AreaSlug;
  points: number;
  max: number;
  percent: number;
}

/** Maximum points each area can reach: per question, the best option for that area. */
export function maxPointsByArea(questions: Question[] = QUESTIONS): Record<AreaSlug, number> {
  const max = Object.fromEntries(AREAS.map((a) => [a.slug, 0])) as Record<AreaSlug, number>;
  for (const q of questions) {
    for (const a of AREAS) {
      const best = Math.max(0, ...q.options.map((o) => o.weights[a.slug] ?? 0));
      max[a.slug] += best;
    }
  }
  return max;
}

/** Percentual = pontos obtidos na área / pontuação máxima possível da área × 100. */
export function scoreAnswers(answers: Answers, questions: Question[] = QUESTIONS): AreaScore[] {
  const max = maxPointsByArea(questions);
  const points = Object.fromEntries(AREAS.map((a) => [a.slug, 0])) as Record<AreaSlug, number>;
  for (const q of questions) {
    const opt = q.options.find((o) => o.id === answers[q.id]);
    if (!opt) continue;
    for (const [area, value] of Object.entries(opt.weights)) {
      points[area as AreaSlug] += value ?? 0;
    }
  }
  return AREAS.map((a) => ({
    area: a.slug,
    points: points[a.slug],
    max: max[a.slug],
    percent: max[a.slug] > 0 ? Math.round((points[a.slug] / max[a.slug]) * 100) : 0,
  })).sort((x, y) => y.percent - x.percent || y.points - x.points);
}

export function isComplete(answers: Answers, questions: Question[] = QUESTIONS): boolean {
  return questions.every((q) => q.options.some((o) => o.id === answers[q.id]));
}

export function buildExplanation(scores: AreaScore[]): string {
  const [first, second, third] = scores;
  const a1 = AREA_MAP[first.area];
  const a2 = second ? AREA_MAP[second.area] : undefined;
  const a3 = third ? AREA_MAP[third.area] : undefined;
  const traits = a1.traits.map((t) => t.toLowerCase()).join(", ");
  let text = `Suas respostas indicam maior afinidade com ${a1.name} (${first.percent}% de compatibilidade). Você demonstrou características de um perfil ${traits}, o que combina com atividades como ${a1.whatTheyDo[0].toLowerCase()} e ${a1.whatTheyDo[1].toLowerCase()}.`;
  if (a2 && a3) {
    text += ` Também apareceram afinidades com ${a2.name} (${second.percent}%) e ${a3.name} (${third.percent}%), áreas que podem complementar sua formação.`;
  }
  text += " Este resultado é uma orientação baseada nas suas respostas — não é um diagnóstico psicológico nem garantia de sucesso profissional. Explore as áreas e experimente na prática.";
  return text;
}
