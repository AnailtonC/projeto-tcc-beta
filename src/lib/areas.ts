import {
  Globe,
  Smartphone,
  Network,
  Database,
  ShieldCheck,
  BrainCircuit,
  BarChart3,
  PenTool,
  CloudCog,
  Bug,
  Headset,
  type LucideIcon,
} from "lucide-react";

export type AreaSlug =
  | "desenvolvimento-web"
  | "desenvolvimento-mobile"
  | "redes"
  | "banco-de-dados"
  | "seguranca"
  | "inteligencia-artificial"
  | "ciencia-de-dados"
  | "ux-ui"
  | "devops-cloud"
  | "qa-testes"
  | "suporte-tecnico";

export interface ITArea {
  slug: AreaSlug;
  name: string;
  short: string;
  icon: LucideIcon;
  description: string;
  whatTheyDo: string[];
  skills: string[];
  technologies: string[];
  studentProfile: string[];
  market: string;
  projects: string[];
  learningPath: { title: string; description: string }[];
  resources: { title: string; url: string }[];
  roles: string[];
  traits: string[];
  strengths: string[];
  challenges: string[];
}

export const AREAS: ITArea[] = [
  {
    slug: "desenvolvimento-web",
    name: "Desenvolvimento Web",
    short: "Crie sites, sistemas e aplicações que rodam no navegador.",
    icon: Globe,
    description:
      "O desenvolvimento web envolve a criação de sites e aplicações acessadas pelo navegador. Divide-se em front-end (interface que o usuário vê), back-end (regras de negócio, APIs e bancos de dados) e full stack (as duas frentes).",
    whatTheyDo: [
      "Constroem interfaces responsivas e acessíveis",
      "Desenvolvem APIs e integrações entre sistemas",
      "Corrigem bugs e otimizam o desempenho de aplicações",
      "Trabalham com designers e times de produto em novas funcionalidades",
    ],
    skills: ["Lógica de programação", "HTML, CSS e JavaScript", "Versionamento com Git", "Consumo de APIs", "Resolução de problemas", "Comunicação em equipe"],
    technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js", "Python", "PostgreSQL", "Git"],
    studentProfile: ["Gosta de ver resultados visuais rapidamente", "Curte programar e resolver problemas", "Tem interesse em produtos digitais usados por muitas pessoas"],
    market:
      "É uma das áreas com mais vagas de entrada em TI, incluindo estágios e posições júnior. Empresas de todos os portes precisam de presença digital e sistemas web, e há muitas oportunidades remotas.",
    projects: ["Portfólio pessoal responsivo", "Lista de tarefas com persistência", "Clone simplificado de uma rede social", "Dashboard que consome uma API pública"],
    learningPath: [
      { title: "Fundamentos", description: "HTML semântico, CSS, Flexbox/Grid e lógica de programação." },
      { title: "JavaScript", description: "DOM, eventos, assincronismo e consumo de APIs." },
      { title: "Framework", description: "React (ou similar), componentes, estado e roteamento." },
      { title: "Back-end", description: "APIs REST, autenticação e banco de dados relacional." },
      { title: "Portfólio", description: "Publicar projetos completos no GitHub com deploy." },
    ],
    resources: [
      { title: "MDN Web Docs", url: "https://developer.mozilla.org/pt-BR/docs/Learn" },
      { title: "React — documentação oficial", url: "https://react.dev/learn" },
      { title: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/" },
    ],
    roles: ["Desenvolvedor(a) Front-end", "Desenvolvedor(a) Back-end", "Desenvolvedor(a) Full Stack", "Estagiário(a) de Desenvolvimento"],
    traits: ["Orientado(a) a construir", "Curioso(a) por novas tecnologias", "Atento(a) à experiência de quem usa"],
    strengths: ["Pensamento lógico aplicado", "Facilidade com criação de soluções práticas", "Interesse por produtos digitais"],
    challenges: ["Ecossistema muda rapidamente", "Exige prática constante de programação", "Muitas tecnologias para escolher no início"],
  },
  {
    slug: "desenvolvimento-mobile",
    name: "Desenvolvimento Mobile",
    short: "Desenvolva aplicativos para Android e iOS.",
    icon: Smartphone,
    description:
      "Profissionais mobile criam aplicativos para smartphones e tablets, de forma nativa (Kotlin, Swift) ou multiplataforma (Flutter, React Native), cuidando de desempenho, usabilidade e integração com recursos do dispositivo.",
    whatTheyDo: ["Desenvolvem telas e fluxos de aplicativos", "Integram apps com APIs e serviços em nuvem", "Usam recursos como câmera, GPS e notificações", "Publicam e mantêm apps nas lojas"],
    skills: ["Programação orientada a objetos", "Design de interfaces mobile", "Consumo de APIs", "Gerenciamento de estado", "Testes em dispositivos"],
    technologies: ["Kotlin", "Swift", "Flutter", "Dart", "React Native", "Firebase", "Android Studio", "Xcode"],
    studentProfile: ["Usa muitos aplicativos e repara nos detalhes", "Gosta de programar e de design", "Quer criar produtos que cabem no bolso das pessoas"],
    market: "A demanda por apps é contínua em bancos, varejo, saúde e startups. Frameworks multiplataforma ampliaram as oportunidades para quem está começando.",
    projects: ["App de lista de compras", "App de clima consumindo API", "Agenda de estudos com notificações", "Catálogo de produtos com busca"],
    learningPath: [
      { title: "Lógica e POO", description: "Fundamentos de programação e orientação a objetos." },
      { title: "Escolha da stack", description: "Nativo (Kotlin/Swift) ou multiplataforma (Flutter/React Native)." },
      { title: "Interfaces", description: "Layouts, listas, navegação e boas práticas mobile." },
      { title: "Dados", description: "APIs, armazenamento local e autenticação." },
      { title: "Publicação", description: "Testes, build e publicação nas lojas." },
    ],
    resources: [
      { title: "Android Developers", url: "https://developer.android.com/courses" },
      { title: "Flutter — Get started", url: "https://docs.flutter.dev/get-started" },
      { title: "React Native", url: "https://reactnative.dev/docs/getting-started" },
    ],
    roles: ["Desenvolvedor(a) Android", "Desenvolvedor(a) iOS", "Desenvolvedor(a) Flutter", "Desenvolvedor(a) React Native"],
    traits: ["Atento(a) a detalhes de interface", "Pensa no usuário em movimento", "Gosta de produtos de consumo"],
    strengths: ["Criatividade aplicada a interfaces", "Programação orientada a produto", "Interesse por usabilidade"],
    challenges: ["Diversidade de dispositivos e telas", "Regras de publicação das lojas", "Necessidade de otimização de desempenho"],
  },
  {
    slug: "redes",
    name: "Redes de Computadores",
    short: "Projete e mantenha a infraestrutura que conecta tudo.",
    icon: Network,
    description:
      "A área de redes cuida da comunicação entre computadores e sistemas: cabeamento, roteadores, switches, Wi-Fi, protocolos, endereçamento e monitoramento, garantindo que dados trafeguem com segurança e disponibilidade.",
    whatTheyDo: ["Configuram roteadores, switches e firewalls", "Planejam endereçamento IP e sub-redes", "Monitoram e diagnosticam falhas de conectividade", "Documentam a infraestrutura de rede"],
    skills: ["Modelos OSI e TCP/IP", "Endereçamento IP e sub-redes", "Diagnóstico de problemas", "Organização e documentação", "Noções de segurança"],
    technologies: ["TCP/IP", "DNS", "DHCP", "VLAN", "Cisco IOS", "Wireshark", "Linux", "VPN"],
    studentProfile: ["Gosta de entender como as coisas funcionam por baixo", "Prefere trabalho prático com equipamentos", "É organizado(a) e metódico(a)"],
    market: "Toda organização conectada precisa de profissionais de redes. Há oportunidades em provedores de internet, empresas de telecom, data centers e equipes de infraestrutura.",
    projects: ["Simulação de rede de uma pequena empresa no Packet Tracer", "Plano de endereçamento com sub-redes", "Análise de tráfego com Wireshark", "Rede doméstica segmentada com VLANs"],
    learningPath: [
      { title: "Fundamentos", description: "Modelos OSI/TCP-IP, cabeamento e dispositivos." },
      { title: "Endereçamento", description: "IPv4, IPv6, sub-redes e CIDR." },
      { title: "Serviços", description: "DNS, DHCP, NAT e roteamento." },
      { title: "Prática", description: "Laboratórios em simuladores e equipamentos." },
      { title: "Certificações", description: "Preparação para certificações reconhecidas do mercado." },
    ],
    resources: [
      { title: "Cisco Networking Academy", url: "https://www.netacad.com/" },
      { title: "Cloudflare Learning Center", url: "https://www.cloudflare.com/pt-br/learning/" },
    ],
    roles: ["Técnico(a) de Redes", "Analista de Redes", "Administrador(a) de Redes", "Analista de Infraestrutura"],
    traits: ["Metódico(a)", "Prático(a)", "Analítico(a) diante de falhas"],
    strengths: ["Raciocínio sistemático", "Interesse por infraestrutura", "Paciência para diagnósticos"],
    challenges: ["Plantões e atendimentos emergenciais", "Muitos protocolos para dominar", "Equipamentos de diferentes fabricantes"],
  },
  {
    slug: "banco-de-dados",
    name: "Banco de Dados",
    short: "Modele, organize e proteja os dados das organizações.",
    icon: Database,
    description:
      "Profissionais de banco de dados projetam, implementam e mantêm estruturas que armazenam informações de forma íntegra, segura e performática, além de escrever consultas e otimizar o acesso aos dados.",
    whatTheyDo: ["Modelam bancos relacionais e não relacionais", "Escrevem e otimizam consultas SQL", "Configuram backups e recuperação", "Controlam acessos e permissões"],
    skills: ["SQL", "Modelagem de dados", "Normalização", "Otimização de consultas", "Atenção a detalhes"],
    technologies: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Redis", "Oracle"],
    studentProfile: ["Gosta de organizar informações", "Tem facilidade com lógica", "Valoriza precisão e consistência"],
    market: "Dados são essenciais para qualquer sistema. Há vagas para desenvolvedores com forte conhecimento em SQL, administradores de banco (DBA) e engenheiros de dados.",
    projects: ["Banco de dados de uma biblioteca", "Modelagem de uma loja virtual", "Relatórios com consultas SQL avançadas", "Comparativo entre banco relacional e NoSQL"],
    learningPath: [
      { title: "Conceitos", description: "Tabelas, chaves, relacionamentos e modelagem ER." },
      { title: "SQL básico", description: "SELECT, INSERT, UPDATE, DELETE e filtros." },
      { title: "SQL avançado", description: "JOINs, subconsultas, índices e transações." },
      { title: "Administração", description: "Backup, segurança e desempenho." },
      { title: "NoSQL", description: "Documentos, chave-valor e quando usar cada modelo." },
    ],
    resources: [
      { title: "PostgreSQL — Tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html" },
      { title: "MongoDB University", url: "https://learn.mongodb.com/" },
    ],
    roles: ["Analista de Banco de Dados", "DBA", "Engenheiro(a) de Dados", "Desenvolvedor(a) SQL"],
    traits: ["Organizado(a)", "Detalhista", "Lógico(a)"],
    strengths: ["Estruturação de informações", "Precisão", "Raciocínio lógico"],
    challenges: ["Responsabilidade sobre dados críticos", "Otimização exige experiência", "Diversidade de sistemas gerenciadores"],
  },
  {
    slug: "seguranca",
    name: "Segurança da Informação",
    short: "Proteja sistemas, dados e pessoas contra ameaças digitais.",
    icon: ShieldCheck,
    description:
      "Segurança da Informação protege a confidencialidade, a integridade e a disponibilidade de dados e sistemas. Envolve prevenção, detecção e resposta a incidentes, além de conformidade com leis como a LGPD.",
    whatTheyDo: ["Identificam vulnerabilidades em sistemas", "Monitoram eventos e respondem a incidentes", "Definem políticas e boas práticas de segurança", "Conscientizam usuários sobre riscos"],
    skills: ["Redes e sistemas operacionais", "Análise de riscos", "Pensamento crítico", "Ética profissional", "Noções de programação"],
    technologies: ["Linux", "Wireshark", "Nmap", "Burp Suite", "SIEM", "OWASP", "Criptografia"],
    studentProfile: ["Gosta de desafios e enigmas", "Tem curiosidade sobre como as coisas podem falhar", "Valoriza ética e responsabilidade"],
    market: "A demanda por profissionais de segurança cresce com o aumento de ataques e com a LGPD. Há vagas em SOCs, consultorias, bancos e equipes internas de segurança.",
    projects: ["Relatório de análise de vulnerabilidades em ambiente de laboratório", "Política de senhas para uma empresa fictícia", "Desafios CTF documentados", "Guia de conscientização sobre phishing"],
    learningPath: [
      { title: "Base técnica", description: "Redes, Linux e sistemas operacionais." },
      { title: "Fundamentos", description: "Tríade CIA, ameaças, riscos e criptografia." },
      { title: "Segurança web", description: "OWASP Top 10 e desenvolvimento seguro." },
      { title: "Defesa", description: "Monitoramento, SIEM e resposta a incidentes." },
      { title: "Prática ética", description: "Laboratórios, CTFs e certificações." },
    ],
    resources: [
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/" },
    ],
    roles: ["Analista de Segurança", "Analista de SOC", "Pentester", "Especialista em Governança e LGPD"],
    traits: ["Investigativo(a)", "Ético(a)", "Atento(a) a riscos"],
    strengths: ["Pensamento crítico", "Curiosidade técnica", "Responsabilidade"],
    challenges: ["Ameaças mudam constantemente", "Exige base ampla em redes e sistemas", "Pressão em incidentes"],
  },
  {
    slug: "inteligencia-artificial",
    name: "Inteligência Artificial",
    short: "Crie sistemas que aprendem e tomam decisões a partir de dados.",
    icon: BrainCircuit,
    description:
      "A Inteligência Artificial desenvolve sistemas capazes de reconhecer padrões, prever resultados e gerar conteúdo. Envolve aprendizado de máquina, redes neurais, processamento de linguagem natural e visão computacional.",
    whatTheyDo: ["Treinam e avaliam modelos de machine learning", "Preparam e analisam conjuntos de dados", "Integram modelos de IA em produtos", "Avaliam riscos éticos e vieses"],
    skills: ["Python", "Matemática e estatística", "Raciocínio analítico", "Experimentação", "Ética em IA"],
    technologies: ["Python", "scikit-learn", "PyTorch", "TensorFlow", "Jupyter", "pandas", "LLMs"],
    studentProfile: ["Gosta de matemática e lógica", "Tem curiosidade científica", "Quer trabalhar com tecnologias de fronteira"],
    market: "IA está presente em quase todos os setores. As vagas exigem base sólida em programação e dados; para iniciantes, o caminho costuma passar por dados e desenvolvimento.",
    projects: ["Classificador de textos simples", "Modelo de previsão com dados públicos", "Chatbot integrado a uma API de IA", "Análise de viés em um conjunto de dados"],
    learningPath: [
      { title: "Python e matemática", description: "Programação, álgebra linear e estatística básicas." },
      { title: "Dados", description: "Manipulação e visualização de dados." },
      { title: "Machine Learning", description: "Modelos supervisionados e não supervisionados." },
      { title: "Deep Learning", description: "Redes neurais, NLP e visão computacional." },
      { title: "IA responsável", description: "Ética, viés e uso responsável." },
    ],
    resources: [
      { title: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course" },
      { title: "scikit-learn", url: "https://scikit-learn.org/stable/getting_started.html" },
    ],
    roles: ["Engenheiro(a) de Machine Learning", "Cientista de IA", "Desenvolvedor(a) de IA", "Analista de Dados com foco em IA"],
    traits: ["Analítico(a)", "Experimentador(a)", "Curioso(a) por inovação"],
    strengths: ["Raciocínio matemático", "Capacidade de abstração", "Interesse por pesquisa"],
    challenges: ["Exige base matemática", "Área com evolução muito rápida", "Responsabilidade ética sobre impactos"],
  },
  {
    slug: "ciencia-de-dados",
    name: "Ciência de Dados",
    short: "Transforme dados em informações para decisões melhores.",
    icon: BarChart3,
    description:
      "Ciência de Dados combina programação, estatística e conhecimento de negócio para extrair insights de dados. Inclui coleta, limpeza, análise, visualização e comunicação de resultados.",
    whatTheyDo: ["Coletam e limpam dados de diferentes fontes", "Criam análises e dashboards", "Aplicam estatística para responder perguntas", "Comunicam resultados para áreas de negócio"],
    skills: ["Estatística", "Python ou R", "SQL", "Visualização de dados", "Comunicação e storytelling"],
    technologies: ["Python", "pandas", "SQL", "Power BI", "Jupyter", "Matplotlib", "Excel"],
    studentProfile: ["Gosta de números e padrões", "Faz muitas perguntas sobre o porquê das coisas", "Comunica bem suas conclusões"],
    market: "Empresas buscam profissionais para apoiar decisões com dados. Cargos de analista de dados e BI são portas de entrada comuns.",
    projects: ["Análise exploratória de dados públicos", "Dashboard de indicadores", "Relatório com conclusões de negócio", "Pipeline simples de limpeza de dados"],
    learningPath: [
      { title: "Fundamentos", description: "Estatística descritiva e planilhas." },
      { title: "SQL", description: "Consultas para extrair e agregar dados." },
      { title: "Python para dados", description: "pandas, limpeza e análise exploratória." },
      { title: "Visualização", description: "Gráficos, dashboards e storytelling." },
      { title: "Modelagem", description: "Introdução a modelos preditivos." },
    ],
    resources: [
      { title: "Python — Tutorial oficial", url: "https://docs.python.org/pt-br/3/tutorial/" },
      { title: "pandas — Getting started", url: "https://pandas.pydata.org/docs/getting_started/index.html" },
      { title: "Kaggle Learn", url: "https://www.kaggle.com/learn" },
    ],
    roles: ["Analista de Dados", "Analista de BI", "Cientista de Dados", "Engenheiro(a) de Dados"],
    traits: ["Investigativo(a)", "Analítico(a)", "Comunicativo(a)"],
    strengths: ["Pensamento quantitativo", "Curiosidade", "Capacidade de síntese"],
    challenges: ["Dados reais são bagunçados", "Exige conhecimento de negócio", "Combina várias habilidades"],
  },
  {
    slug: "ux-ui",
    name: "UX/UI Design",
    short: "Projete experiências digitais simples, úteis e agradáveis.",
    icon: PenTool,
    description:
      "UX/UI Design une pesquisa com usuários, arquitetura de informação e design visual para criar produtos fáceis e agradáveis de usar. UX foca na experiência; UI, na interface visual e interativa.",
    whatTheyDo: ["Pesquisam necessidades de usuários", "Criam wireframes e protótipos", "Desenham interfaces e sistemas de design", "Testam a usabilidade de produtos"],
    skills: ["Empatia", "Pesquisa com usuários", "Prototipação", "Design visual", "Comunicação"],
    technologies: ["Figma", "FigJam", "Design Systems", "Heurísticas de usabilidade", "Acessibilidade (WCAG)"],
    studentProfile: ["É criativo(a) e observador(a)", "Gosta de entender pessoas", "Se incomoda com interfaces confusas"],
    market: "Empresas de produto digital valorizam designers que unem pesquisa e interface. Portfólio com estudos de caso é decisivo para conseguir vagas.",
    projects: ["Estudo de caso de redesign de um app", "Protótipo navegável de um serviço", "Avaliação heurística documentada", "Mini design system"],
    learningPath: [
      { title: "Fundamentos de UX", description: "Pesquisa, personas e jornada do usuário." },
      { title: "Usabilidade", description: "Heurísticas e testes com usuários." },
      { title: "UI", description: "Tipografia, cores, grid e componentes." },
      { title: "Ferramentas", description: "Figma, protótipos e design systems." },
      { title: "Portfólio", description: "Estudos de caso bem documentados." },
    ],
    resources: [
      { title: "NN/g — 10 Heurísticas", url: "https://www.nngroup.com/articles/ten-usability-heuristics/" },
      { title: "Material Design 3", url: "https://m3.material.io/" },
      { title: "W3C — Acessibilidade (WAI)", url: "https://www.w3.org/WAI/" },
    ],
    roles: ["UX Designer", "UI Designer", "Product Designer", "UX Researcher"],
    traits: ["Criativo(a)", "Empático(a)", "Observador(a)"],
    strengths: ["Senso estético", "Empatia com usuários", "Comunicação visual"],
    challenges: ["Defender decisões com argumentos", "Equilibrar negócio e usuário", "Portfólio exige dedicação"],
  },
  {
    slug: "devops-cloud",
    name: "DevOps e Cloud",
    short: "Automatize entregas e opere sistemas na nuvem.",
    icon: CloudCog,
    description:
      "DevOps aproxima desenvolvimento e operações com automação, integração contínua e monitoramento. Cloud computing oferece infraestrutura sob demanda em provedores como AWS, Azure e Google Cloud.",
    whatTheyDo: ["Criam pipelines de CI/CD", "Gerenciam infraestrutura como código", "Operam contêineres e orquestradores", "Monitoram disponibilidade e custos"],
    skills: ["Linux", "Redes", "Scripting", "Automação", "Visão sistêmica"],
    technologies: ["Git", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "AWS", "Azure", "Google Cloud"],
    studentProfile: ["Gosta de automatizar tarefas repetitivas", "Se interessa por infraestrutura e programação", "Pensa em como sistemas funcionam em escala"],
    market: "A migração para a nuvem impulsiona a demanda por DevOps e Cloud. Costuma ser uma área para quem já tem base em desenvolvimento ou infraestrutura.",
    projects: ["Aplicação em Docker com docker-compose", "Pipeline de CI com testes automatizados", "Infraestrutura simples com Terraform", "Monitoramento de uma aplicação"],
    learningPath: [
      { title: "Base", description: "Linux, redes e Git." },
      { title: "Contêineres", description: "Docker e boas práticas de imagens." },
      { title: "CI/CD", description: "Pipelines automatizados." },
      { title: "Cloud", description: "Serviços fundamentais de um provedor." },
      { title: "Orquestração", description: "Kubernetes e infraestrutura como código." },
    ],
    resources: [
      { title: "Docker — Get started", url: "https://docs.docker.com/get-started/" },
      { title: "Kubernetes — Tutoriais", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/" },
      { title: "Pro Git (pt-BR)", url: "https://git-scm.com/book/pt-br/v2" },
    ],
    roles: ["Engenheiro(a) DevOps", "Analista de Cloud", "SRE", "Engenheiro(a) de Plataforma"],
    traits: ["Sistemático(a)", "Automatizador(a)", "Visão do todo"],
    strengths: ["Combinação de infraestrutura e código", "Organização", "Foco em confiabilidade"],
    challenges: ["Muitas ferramentas", "Responsabilidade pela disponibilidade", "Exige base prévia"],
  },
  {
    slug: "qa-testes",
    name: "QA e Testes de Software",
    short: "Garanta a qualidade dos sistemas antes que cheguem ao usuário.",
    icon: Bug,
    description:
      "QA (Quality Assurance) garante que o software atenda aos requisitos e funcione bem. Inclui planejamento de testes, testes manuais e automatizados, e melhoria contínua de processos.",
    whatTheyDo: ["Escrevem planos e casos de teste", "Executam testes manuais e exploratórios", "Automatizam testes de API e interface", "Reportam e acompanham defeitos"],
    skills: ["Atenção a detalhes", "Pensamento crítico", "Escrita clara", "Lógica de programação", "Comunicação"],
    technologies: ["Playwright", "Cypress", "Jest", "Postman", "Selenium", "JIRA"],
    studentProfile: ["Percebe erros que outros não notam", "É organizado(a) e paciente", "Gosta de pensar em cenários do tipo e se..."],
    market: "Qualidade é essencial para empresas de software. A área é uma boa porta de entrada e evolui para automação, que é muito demandada.",
    projects: ["Plano de testes de um site", "Suíte E2E automatizada com Playwright", "Coleção de testes de API", "Relatório de bugs bem documentado"],
    learningPath: [
      { title: "Fundamentos", description: "Tipos de testes, ciclo de vida e casos de teste." },
      { title: "Testes manuais", description: "Exploratórios, regressão e reporte de bugs." },
      { title: "Programação", description: "Lógica e JavaScript ou Python." },
      { title: "Automação", description: "Testes de API e E2E." },
      { title: "Qualidade contínua", description: "Integração com pipelines de CI." },
    ],
    resources: [
      { title: "Playwright", url: "https://playwright.dev/docs/intro" },
      { title: "Jest", url: "https://jestjs.io/docs/getting-started" },
    ],
    roles: ["Analista de QA", "QA Automation", "Analista de Testes", "SDET"],
    traits: ["Detalhista", "Questionador(a)", "Organizado(a)"],
    strengths: ["Olhar crítico", "Organização", "Comunicação escrita"],
    challenges: ["Equilibrar prazo e qualidade", "Manter testes atualizados", "Exige programação na automação"],
  },
  {
    slug: "suporte-tecnico",
    name: "Suporte Técnico e Sistemas",
    short: "Ajude pessoas e mantenha computadores e sistemas funcionando.",
    icon: Headset,
    description:
      "O suporte técnico atende usuários, resolve problemas de hardware, software e acesso, e administra sistemas operacionais. É uma área de entrada importante que desenvolve visão ampla de TI.",
    whatTheyDo: ["Atendem chamados de usuários", "Instalam e configuram sistemas e softwares", "Diagnosticam problemas de hardware e rede", "Documentam soluções em bases de conhecimento"],
    skills: ["Comunicação e empatia", "Diagnóstico de problemas", "Sistemas operacionais", "Organização", "Paciência"],
    technologies: ["Windows", "Linux", "Active Directory", "Office 365", "Ferramentas de help desk", "Scripts (PowerShell/Bash)"],
    studentProfile: ["Gosta de ajudar pessoas", "Tem facilidade com computadores", "Mantém a calma em situações de pressão"],
    market: "Há muitas vagas de suporte e help desk em empresas de todos os tamanhos, frequentemente como primeiro emprego em TI, com possibilidade de evoluir para infraestrutura, redes ou segurança.",
    projects: ["Base de conhecimento com soluções documentadas", "Script de automação de tarefas", "Montagem e manutenção de um computador", "Guia de configuração para novos funcionários"],
    learningPath: [
      { title: "Hardware e SO", description: "Componentes, Windows e Linux." },
      { title: "Atendimento", description: "Comunicação, empatia e registro de chamados." },
      { title: "Redes básicas", description: "Conectividade, IP e Wi-Fi." },
      { title: "Administração", description: "Usuários, permissões e serviços." },
      { title: "Automação", description: "Scripts para tarefas repetitivas." },
    ],
    resources: [
      { title: "Ubuntu — Command line for beginners", url: "https://ubuntu.com/tutorials/command-line-for-beginners" },
      { title: "Microsoft Learn", url: "https://learn.microsoft.com/pt-br/training/" },
    ],
    roles: ["Técnico(a) de Suporte", "Analista de Help Desk", "Analista de Sistemas", "Administrador(a) de Sistemas"],
    traits: ["Prestativo(a)", "Paciente", "Prático(a)"],
    strengths: ["Comunicação", "Resolução prática de problemas", "Visão ampla de TI"],
    challenges: ["Alto volume de atendimentos", "Lidar com usuários frustrados", "Atualização constante de sistemas"],
  },
];

export const AREA_MAP: Record<string, ITArea> = Object.fromEntries(AREAS.map((a) => [a.slug, a]));

export function getArea(slug: string | null | undefined): ITArea | undefined {
  if (!slug) return undefined;
  return AREA_MAP[slug];
}

export const LEVEL_LABEL: Record<string, string> = {
  iniciante: "Iniciante",
  intermediario: "Intermediário",
  avancado: "Avançado",
};
