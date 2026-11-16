
insert into public.courses (id, teacher_id, teacher_name, title, description, area, category, level, objectives, is_free, workload_hours, status, is_demo) values
('a0000000-0000-4000-8000-000000000001', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'Fundamentos da Web: HTML, CSS e JavaScript', 'Entenda como a web funciona e construa suas primeiras páginas usando as três tecnologias base do desenvolvimento front-end. Curso guiado pela documentação oficial do MDN Web Docs.', 'desenvolvimento-web', 'Trilha introdutória', 'iniciante', array['Entender a estrutura de uma página HTML','Estilizar páginas com CSS e Flexbox','Adicionar interatividade com JavaScript','Publicar um primeiro projeto de portfólio'], true, 20, 'published', true),
('a0000000-0000-4000-8000-000000000002', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'React na prática: componentes e estado', 'Aprenda a construir interfaces modernas com React: componentes, props, estado e efeitos. Baseado no material oficial em react.dev.', 'desenvolvimento-web', 'Framework', 'intermediario', array['Criar componentes reutilizáveis','Gerenciar estado com hooks','Renderizar listas e condicionais','Organizar um projeto React'], true, 16, 'published', true),
('a0000000-0000-4000-8000-000000000003', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'Desenvolvimento Mobile: primeiros passos', 'Conheça as abordagens nativas e multiplataforma para criar aplicativos Android e iOS, com base na documentação oficial do Android, Flutter e React Native.', 'desenvolvimento-mobile', 'Trilha introdutória', 'iniciante', array['Diferenciar desenvolvimento nativo e multiplataforma','Configurar um ambiente de desenvolvimento','Criar telas e navegação básicas'], true, 14, 'published', true),
('a0000000-0000-4000-8000-000000000004', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'Fundamentos de Redes de Computadores', 'Modelo OSI e TCP/IP, endereçamento IP, DNS e HTTP explicados de forma prática para quem está começando em infraestrutura.', 'redes', 'Infraestrutura', 'iniciante', array['Explicar as camadas OSI e TCP/IP','Calcular endereços e máscaras de sub-rede','Compreender DNS e HTTP'], true, 18, 'published', true),
('a0000000-0000-4000-8000-000000000005', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'SQL e Modelagem de Dados com PostgreSQL', 'Modele bancos relacionais e escreva consultas SQL usando o tutorial oficial do PostgreSQL como referência.', 'banco-de-dados', 'Banco de dados', 'iniciante', array['Modelar entidades e relacionamentos','Escrever consultas SELECT com filtros e JOINs','Aplicar normalização básica'], true, 15, 'published', true),
('a0000000-0000-4000-8000-000000000006', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'Segurança da Informação e OWASP Top 10', 'Princípios de segurança (confidencialidade, integridade e disponibilidade) e as vulnerabilidades web mais comuns segundo o OWASP Top 10.', 'seguranca', 'Segurança', 'iniciante', array['Compreender a tríade CIA','Identificar vulnerabilidades do OWASP Top 10','Aplicar boas práticas de senhas e autenticação'], true, 12, 'published', true),
('a0000000-0000-4000-8000-000000000007', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'Introdução ao Machine Learning', 'Conceitos de aprendizado de máquina, tipos de problemas e primeiros modelos, guiado pelo Machine Learning Crash Course do Google e pela documentação do scikit-learn.', 'inteligencia-artificial', 'Inteligência Artificial', 'intermediario', array['Diferenciar aprendizado supervisionado e não supervisionado','Treinar e avaliar um modelo simples','Reconhecer riscos de viés em dados'], true, 15, 'published', true),
('a0000000-0000-4000-8000-000000000008', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'Python para Análise de Dados', 'Do básico de Python à manipulação de dados com pandas, com base na documentação oficial do Python e do pandas.', 'ciencia-de-dados', 'Dados', 'iniciante', array['Escrever scripts em Python','Carregar e limpar dados com pandas','Gerar análises descritivas'], true, 20, 'published', true),
('a0000000-0000-4000-8000-000000000009', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'UX/UI: usabilidade e design de interfaces', 'Fundamentos de experiência do usuário, heurísticas de usabilidade de Nielsen e diretrizes de design de interfaces.', 'ux-ui', 'Design', 'iniciante', array['Aplicar as 10 heurísticas de usabilidade','Conduzir uma pesquisa simples com usuários','Criar wireframes e protótipos'], true, 12, 'published', true),
('a0000000-0000-4000-8000-000000000010', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'DevOps essencial: Git, Docker e CI/CD', 'Controle de versão com Git, contêineres com Docker e noções de integração e entrega contínuas.', 'devops-cloud', 'DevOps', 'intermediario', array['Versionar projetos com Git','Criar imagens e contêineres Docker','Entender pipelines de CI/CD'], true, 16, 'published', true),
('a0000000-0000-4000-8000-000000000011', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'Testes de Software e Qualidade', 'Tipos de testes, pirâmide de testes e automação com ferramentas modernas como Jest e Playwright.', 'qa-testes', 'Qualidade', 'iniciante', array['Diferenciar testes unitários, de integração e E2E','Escrever casos de teste','Automatizar um teste E2E simples'], true, 12, 'published', true),
('a0000000-0000-4000-8000-000000000012', null, 'Equipe OrientaTI (conteúdo demonstrativo)', 'Suporte Técnico e Sistemas Operacionais', 'Atendimento ao usuário, diagnóstico de problemas, linha de comando e administração básica de sistemas Windows e Linux.', 'suporte-tecnico', 'Suporte', 'iniciante', array['Aplicar um método de diagnóstico de problemas','Usar comandos básicos do terminal Linux','Documentar chamados com clareza'], true, 14, 'published', true);

insert into public.lessons (course_id, title, description, content, exercise, order_index) values
('a0000000-0000-4000-8000-000000000001', 'Como a web funciona', 'Cliente, servidor, navegador e o protocolo HTTP.', 'Quando você digita um endereço no navegador, ele envia uma requisição HTTP a um servidor, que responde com arquivos HTML, CSS e JavaScript. O navegador interpreta esses arquivos e monta a página.

Nesta aula você vai entender os papéis do cliente (navegador) e do servidor, o que é um domínio, e como o DNS traduz nomes em endereços IP.', 'Abra as ferramentas de desenvolvedor do seu navegador (F12), acesse a aba "Rede" e recarregue uma página. Anote três requisições feitas e o tipo de arquivo de cada uma.', 1),
('a0000000-0000-4000-8000-000000000001', 'Estruturando conteúdo com HTML', 'Tags, semântica e acessibilidade.', 'HTML define a estrutura do conteúdo. Use elementos semânticos como header, nav, main, section, article e footer para descrever o significado de cada parte da página. Isso melhora a acessibilidade e o SEO.

Sempre forneça texto alternativo (alt) em imagens e use títulos (h1 a h6) em ordem hierárquica.', 'Crie uma página "Sobre mim" com cabeçalho, uma seção de habilidades em lista e um rodapé, usando apenas elementos semânticos.', 2),
('a0000000-0000-4000-8000-000000000001', 'Estilos com CSS e layouts com Flexbox', 'Seletores, box model e Flexbox.', 'CSS controla a aparência. Entenda o box model (conteúdo, padding, borda e margem) e use Flexbox para alinhar elementos em linha ou coluna.

Prefira unidades relativas (rem, %) para criar layouts responsivos e use media queries para adaptar a página a telas menores.', 'Estilize sua página "Sobre mim" com uma paleta de duas cores e organize a lista de habilidades em cards com Flexbox.', 3),
('a0000000-0000-4000-8000-000000000001', 'Interatividade com JavaScript', 'Variáveis, funções, eventos e DOM.', 'JavaScript permite reagir a ações do usuário. Selecione elementos com document.querySelector, escute eventos com addEventListener e altere o conteúdo da página dinamicamente.

Comece com pequenos scripts: um botão que alterna tema, um contador ou a validação de um formulário.', 'Adicione um botão à sua página que mostre ou esconda a seção de habilidades.', 4),
('a0000000-0000-4000-8000-000000000002', 'Pensando em componentes', 'Dividindo a interface em partes reutilizáveis.', 'Em React, a interface é composta por componentes: funções que retornam JSX. Cada componente deve ter uma responsabilidade clara.

Comece desenhando a interface e identificando blocos que se repetem. Esses blocos são candidatos a componentes.', 'Desenhe (no papel ou em uma ferramenta) a interface de uma lista de tarefas e identifique pelo menos quatro componentes.', 1),
('a0000000-0000-4000-8000-000000000002', 'Props e estado', 'Passando dados e reagindo a mudanças.', 'Props são dados que um componente recebe do componente pai. Estado (useState) são dados que mudam ao longo do tempo dentro do componente.

Quando dois componentes precisam do mesmo dado, eleve o estado para o ancestral comum mais próximo.', 'Implemente uma lista de tarefas que permita adicionar e marcar itens como concluídos usando useState.', 2),
('a0000000-0000-4000-8000-000000000002', 'Efeitos e busca de dados', 'useEffect e sincronização com sistemas externos.', 'useEffect serve para sincronizar o componente com algo externo, como uma API. Evite usar efeitos para cálculos que podem ser feitos durante a renderização.

Sempre trate estados de carregamento e erro ao buscar dados.', 'Busque dados de uma API pública de sua escolha e exiba os resultados com estados de carregamento e erro.', 3),
('a0000000-0000-4000-8000-000000000003', 'Nativo x multiplataforma', 'Kotlin, Swift, Flutter e React Native.', 'Aplicativos nativos usam a linguagem e as ferramentas de cada plataforma (Kotlin para Android, Swift para iOS). Frameworks multiplataforma como Flutter e React Native permitem compartilhar código entre plataformas.

A escolha depende do desempenho necessário, do time e do orçamento do projeto.', 'Compare em uma tabela três vantagens e três desvantagens de desenvolver nativo e multiplataforma.', 1),
('a0000000-0000-4000-8000-000000000003', 'Ambiente de desenvolvimento', 'SDKs, emuladores e dispositivos físicos.', 'Para desenvolver para Android, você precisa do Android Studio e de um emulador ou dispositivo físico. Para Flutter e React Native, siga os guias oficiais de instalação de cada ferramenta.

Teste sempre em diferentes tamanhos de tela.', 'Instale o ambiente de uma das tecnologias e execute o aplicativo de exemplo padrão.', 2),
('a0000000-0000-4000-8000-000000000003', 'Telas e navegação', 'Layouts, listas e navegação entre telas.', 'Todo aplicativo é composto por telas conectadas por navegação. Planeje o fluxo do usuário antes de programar e mantenha a navegação previsível.

Listas longas devem ser renderizadas de forma otimizada (por exemplo, com componentes de lista virtualizada).', 'Crie um aplicativo com duas telas: uma lista de itens e uma tela de detalhes.', 3),
('a0000000-0000-4000-8000-000000000004', 'Modelos OSI e TCP/IP', 'Camadas e suas responsabilidades.', 'O modelo OSI divide a comunicação em sete camadas, do físico à aplicação. O modelo TCP/IP, usado na internet, agrupa essas funções em quatro camadas.

Entender as camadas ajuda a diagnosticar problemas: um cabo desconectado é um problema físico; um site fora do ar pode ser um problema de aplicação ou DNS.', 'Associe cada protocolo a uma camada do modelo TCP/IP: HTTP, TCP, IP, Ethernet, DNS, UDP.', 1),
('a0000000-0000-4000-8000-000000000004', 'Endereçamento IP e sub-redes', 'IPv4, máscaras e CIDR.', 'Um endereço IPv4 tem 32 bits, escritos em quatro octetos. A máscara de sub-rede indica qual parte identifica a rede e qual identifica o host. A notação CIDR (/24, por exemplo) resume a máscara.

IPv6 usa 128 bits e foi criado para lidar com o esgotamento de endereços IPv4.', 'Para a rede 192.168.10.0/26, calcule: quantidade de hosts utilizáveis, endereço de broadcast e faixa de IPs.', 2),
('a0000000-0000-4000-8000-000000000004', 'DNS e HTTP na prática', 'Resolução de nomes e requisições web.', 'O DNS traduz nomes de domínio em endereços IP. O HTTP define como clientes e servidores trocam mensagens, com métodos (GET, POST), códigos de status (200, 404, 500) e cabeçalhos.

Ferramentas como nslookup, ping e traceroute ajudam a investigar a rede.', 'Use nslookup para descobrir o IP de três sites e anote o resultado.', 3),
('a0000000-0000-4000-8000-000000000005', 'Modelagem relacional', 'Entidades, atributos e relacionamentos.', 'Um banco relacional organiza dados em tabelas. Identifique as entidades do problema (Aluno, Curso), seus atributos e como se relacionam (um aluno pode se matricular em vários cursos).

Relacionamentos muitos-para-muitos exigem uma tabela associativa.', 'Modele um sistema de biblioteca com as entidades Livro, Autor, Leitor e Empréstimo.', 1),
('a0000000-0000-4000-8000-000000000005', 'Consultas com SELECT', 'Filtros, ordenação e agregações.', 'SELECT recupera dados. Use WHERE para filtrar, ORDER BY para ordenar, GROUP BY com funções como COUNT e AVG para agregar.

Escreva consultas legíveis e teste com conjuntos de dados pequenos.', 'Escreva consultas que retornem os 5 livros mais emprestados e a média de empréstimos por leitor.', 2),
('a0000000-0000-4000-8000-000000000005', 'JOINs e normalização', 'Combinando tabelas e evitando redundância.', 'JOINs combinam linhas de tabelas relacionadas. INNER JOIN retorna apenas correspondências; LEFT JOIN mantém todas as linhas da tabela da esquerda.

A normalização reduz redundância e inconsistências, dividindo dados em tabelas bem definidas.', 'Liste todos os leitores e a quantidade de empréstimos de cada um, incluindo quem nunca pegou livros.', 3),
('a0000000-0000-4000-8000-000000000006', 'Princípios de segurança', 'Confidencialidade, integridade e disponibilidade.', 'A tríade CIA resume os objetivos da segurança: confidencialidade (só quem deve acessa), integridade (dados não são alterados indevidamente) e disponibilidade (sistemas funcionam quando necessário).

Toda medida de segurança protege um ou mais desses pilares.', 'Para cada pilar da tríade CIA, descreva um ataque que o afeta e uma medida de proteção.', 1),
('a0000000-0000-4000-8000-000000000006', 'OWASP Top 10', 'As vulnerabilidades web mais críticas.', 'O OWASP Top 10 é um documento de referência que lista os riscos de segurança mais críticos em aplicações web, como controle de acesso quebrado, falhas criptográficas e injeção.

Conhecer essa lista é um ponto de partida para desenvolvedores e analistas de segurança.', 'Escolha três itens do OWASP Top 10 e explique com suas palavras como prevenir cada um.', 2),
('a0000000-0000-4000-8000-000000000006', 'Autenticação e senhas', 'Boas práticas de identidade.', 'Senhas nunca devem ser armazenadas em texto puro: use algoritmos de hash próprios para senhas. Ofereça autenticação em dois fatores e limite tentativas de login.

Para usuários, gerenciadores de senha e senhas longas e únicas são as melhores práticas.', 'Avalie a política de senhas de um serviço que você usa e sugira duas melhorias.', 3),
('a0000000-0000-4000-8000-000000000007', 'O que é aprendizado de máquina', 'Tipos de problemas e abordagens.', 'Machine Learning é o campo em que sistemas aprendem padrões a partir de dados. No aprendizado supervisionado, há rótulos (ex.: e-mail é spam ou não). No não supervisionado, o objetivo é encontrar estruturas, como grupos.

Problemas comuns: classificação, regressão e agrupamento.', 'Classifique cinco problemas do dia a dia como classificação, regressão ou agrupamento.', 1),
('a0000000-0000-4000-8000-000000000007', 'Treinando o primeiro modelo', 'Dados de treino, teste e métricas.', 'Separe os dados em treino e teste para avaliar se o modelo generaliza. Métricas como acurácia, precisão e revocação indicam o desempenho.

Bibliotecas como scikit-learn oferecem modelos prontos e conjuntos de dados de exemplo.', 'Siga o guia "Getting Started" do scikit-learn e treine um classificador com o conjunto de dados Iris.', 2),
('a0000000-0000-4000-8000-000000000007', 'Ética e viés em IA', 'Responsabilidade no uso de dados.', 'Modelos aprendem com os dados, inclusive seus vieses. É fundamental avaliar a origem dos dados, a representatividade e os impactos das decisões automatizadas.

Transparência e supervisão humana são princípios importantes da IA responsável.', 'Descreva um caso em que um modelo de IA poderia gerar decisões injustas e como mitigar o problema.', 3),
('a0000000-0000-4000-8000-000000000008', 'Python básico', 'Variáveis, tipos, listas e funções.', 'Python é uma linguagem legível e muito usada em dados. Aprenda tipos básicos (int, float, str, bool), estruturas como listas e dicionários, e como criar funções.

Use o tutorial oficial do Python como referência constante.', 'Escreva uma função que receba uma lista de notas e retorne a média, a maior e a menor nota.', 1),
('a0000000-0000-4000-8000-000000000008', 'Manipulação de dados com pandas', 'DataFrames, leitura e limpeza.', 'pandas oferece o DataFrame, uma tabela poderosa para análise. Leia arquivos CSV com read_csv, inspecione com head e info, e trate valores ausentes.

Filtre linhas, crie colunas e agrupe dados com groupby.', 'Carregue um CSV público, remova linhas com valores ausentes e calcule estatísticas por categoria.', 2),
('a0000000-0000-4000-8000-000000000008', 'Comunicando resultados', 'Visualização e storytelling com dados.', 'Uma boa análise precisa ser comunicada. Escolha gráficos adequados (barras para comparação, linhas para tendências) e destaque a conclusão principal.

Evite poluição visual e sempre identifique eixos e fontes.', 'Crie dois gráficos a partir da sua análise e escreva um parágrafo com a principal conclusão.', 3),
('a0000000-0000-4000-8000-000000000009', 'O que é UX e UI', 'Experiência e interface do usuário.', 'UX (experiência do usuário) trata de como a pessoa se sente e consegue atingir seus objetivos ao usar um produto. UI (interface) trata dos elementos visuais e interativos.

Bons produtos combinam pesquisa com usuários, arquitetura de informação e design visual consistente.', 'Escolha um aplicativo que você usa e liste três pontos positivos e três problemas de experiência.', 1),
('a0000000-0000-4000-8000-000000000009', 'Heurísticas de usabilidade', 'As 10 heurísticas de Jakob Nielsen.', 'As 10 heurísticas de Nielsen são princípios gerais para design de interação, como visibilidade do status do sistema, controle e liberdade do usuário e prevenção de erros.

Elas são usadas em avaliações heurísticas para encontrar problemas de usabilidade.', 'Faça uma avaliação heurística de um site e relacione cada problema a uma heurística.', 2),
('a0000000-0000-4000-8000-000000000009', 'Wireframes e protótipos', 'Do rascunho ao protótipo navegável.', 'Wireframes representam a estrutura das telas sem detalhes visuais. Protótipos permitem testar o fluxo antes do desenvolvimento.

Teste com pelo menos cinco usuários para identificar a maioria dos problemas de usabilidade.', 'Crie wireframes de três telas para um app de agendamento e teste com duas pessoas.', 3),
('a0000000-0000-4000-8000-000000000010', 'Controle de versão com Git', 'Commits, branches e merge.', 'Git registra o histórico de alterações do projeto. Commits pequenos e com mensagens claras facilitam a colaboração. Branches permitem desenvolver funcionalidades isoladamente.

O livro Pro Git, gratuito e disponível em português, é a referência oficial.', 'Crie um repositório, faça três commits, crie uma branch, altere um arquivo e faça o merge.', 1),
('a0000000-0000-4000-8000-000000000010', 'Contêineres com Docker', 'Imagens, contêineres e Dockerfile.', 'Contêineres empacotam a aplicação e suas dependências, garantindo que rode igual em qualquer ambiente. Um Dockerfile descreve como construir a imagem.

Use docker build para criar imagens e docker run para executar contêineres.', 'Escreva um Dockerfile para uma aplicação simples e execute-a em um contêiner.', 2),
('a0000000-0000-4000-8000-000000000010', 'Integração e entrega contínuas', 'Pipelines automatizados.', 'CI (integração contínua) executa testes automaticamente a cada alteração. CD (entrega contínua) automatiza a publicação em ambientes.

Pipelines reduzem erros manuais e aceleram entregas.', 'Desenhe um pipeline com as etapas: instalar dependências, testar, construir e publicar.', 3),
('a0000000-0000-4000-8000-000000000011', 'Por que testar software', 'Qualidade, custos e tipos de testes.', 'Testes encontram defeitos antes que cheguem ao usuário. Quanto mais cedo um defeito é encontrado, menor o custo para corrigi-lo.

Testes podem ser manuais ou automatizados, funcionais ou não funcionais (desempenho, segurança, usabilidade).', 'Liste cinco tipos de testes e dê um exemplo de quando usar cada um.', 1),
('a0000000-0000-4000-8000-000000000011', 'Casos de teste e pirâmide de testes', 'Planejando a cobertura.', 'Um caso de teste descreve pré-condições, passos, dados e resultado esperado. A pirâmide de testes sugere muitos testes unitários, alguns de integração e poucos testes E2E.

Bons casos de teste cobrem cenários de sucesso, erro e limites.', 'Escreva cinco casos de teste para um formulário de login, incluindo cenários de erro.', 2),
('a0000000-0000-4000-8000-000000000011', 'Automação de testes', 'Testes unitários e E2E.', 'Ferramentas como Jest executam testes unitários em JavaScript; Playwright automatiza navegadores para testes de ponta a ponta.

Testes automatizados devem ser confiáveis, rápidos e independentes entre si.', 'Siga o guia de introdução do Playwright e automatize um teste que abra uma página e verifique seu título.', 3),
('a0000000-0000-4000-8000-000000000012', 'Atendimento e diagnóstico', 'Método para resolver problemas.', 'Um bom profissional de suporte escuta o usuário, reproduz o problema, isola a causa e testa soluções uma de cada vez.

Comunicação clara e empatia são tão importantes quanto o conhecimento técnico.', 'Descreva passo a passo como você diagnosticaria um computador que não conecta à internet.', 1),
('a0000000-0000-4000-8000-000000000012', 'Linha de comando Linux', 'Navegação, arquivos e permissões.', 'O terminal é uma ferramenta essencial. Comandos como ls, cd, cp, mv, rm, mkdir e chmod permitem gerenciar arquivos e permissões.

O tutorial oficial do Ubuntu para iniciantes é um ótimo ponto de partida.', 'Crie uma estrutura de pastas para um projeto, mova arquivos entre elas e altere permissões de um arquivo.', 2),
('a0000000-0000-4000-8000-000000000012', 'Documentação de chamados', 'Registro e base de conhecimento.', 'Registrar chamados com descrição do problema, passos executados e solução cria uma base de conhecimento que acelera atendimentos futuros.

Boas práticas como ITIL organizam o gerenciamento de incidentes e requisições.', 'Escreva a documentação de um chamado fictício com problema, diagnóstico, solução e prevenção.', 3);

insert into public.materials (course_id, title, type, external_url, description) values
('a0000000-0000-4000-8000-000000000001', 'MDN Web Docs — Aprendendo desenvolvimento web', 'documentation', 'https://developer.mozilla.org/pt-BR/docs/Learn', 'Guia oficial da Mozilla para iniciantes em desenvolvimento web.'),
('a0000000-0000-4000-8000-000000000001', 'MDN — Referência de HTML', 'reference', 'https://developer.mozilla.org/pt-BR/docs/Web/HTML', 'Referência completa de elementos HTML.'),
('a0000000-0000-4000-8000-000000000001', 'MDN — Flexbox', 'documentation', 'https://developer.mozilla.org/pt-BR/docs/Learn/CSS/CSS_layout/Flexbox', 'Guia sobre layouts com Flexbox.'),
('a0000000-0000-4000-8000-000000000001', 'freeCodeCamp — Responsive Web Design', 'link', 'https://www.freecodecamp.org/learn/', 'Plataforma gratuita com exercícios práticos.'),
('a0000000-0000-4000-8000-000000000002', 'React — Documentação oficial (Learn)', 'documentation', 'https://react.dev/learn', 'Tutorial oficial do React.'),
('a0000000-0000-4000-8000-000000000002', 'React — Thinking in React', 'reference', 'https://react.dev/learn/thinking-in-react', 'Como pensar em componentes.'),
('a0000000-0000-4000-8000-000000000003', 'Android Developers — Cursos', 'documentation', 'https://developer.android.com/courses', 'Cursos oficiais do Google para Android.'),
('a0000000-0000-4000-8000-000000000003', 'Flutter — Get started', 'documentation', 'https://docs.flutter.dev/get-started', 'Guia oficial de instalação e primeiros passos do Flutter.'),
('a0000000-0000-4000-8000-000000000003', 'React Native — Introdução', 'documentation', 'https://reactnative.dev/docs/getting-started', 'Documentação oficial do React Native.'),
('a0000000-0000-4000-8000-000000000004', 'Cloudflare Learning — O que é DNS?', 'reference', 'https://www.cloudflare.com/pt-br/learning/dns/what-is-dns/', 'Explicação didática sobre DNS.'),
('a0000000-0000-4000-8000-000000000004', 'MDN — Visão geral do HTTP', 'documentation', 'https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Overview', 'Como funciona o protocolo HTTP.'),
('a0000000-0000-4000-8000-000000000004', 'Cisco Networking Academy', 'link', 'https://www.netacad.com/', 'Plataforma educacional da Cisco com cursos de redes.'),
('a0000000-0000-4000-8000-000000000005', 'PostgreSQL — Tutorial oficial', 'documentation', 'https://www.postgresql.org/docs/current/tutorial.html', 'Tutorial oficial do PostgreSQL.'),
('a0000000-0000-4000-8000-000000000005', 'PostgreSQL — Comando SELECT', 'reference', 'https://www.postgresql.org/docs/current/sql-select.html', 'Referência completa do SELECT.'),
('a0000000-0000-4000-8000-000000000006', 'OWASP Top 10', 'documentation', 'https://owasp.org/www-project-top-ten/', 'Projeto oficial OWASP Top 10.'),
('a0000000-0000-4000-8000-000000000006', 'OWASP Cheat Sheet Series', 'reference', 'https://cheatsheetseries.owasp.org/', 'Guias práticos de segurança.'),
('a0000000-0000-4000-8000-000000000007', 'Google — Machine Learning Crash Course', 'link', 'https://developers.google.com/machine-learning/crash-course', 'Curso gratuito do Google sobre ML.'),
('a0000000-0000-4000-8000-000000000007', 'scikit-learn — Getting Started', 'documentation', 'https://scikit-learn.org/stable/getting_started.html', 'Primeiros passos com scikit-learn.'),
('a0000000-0000-4000-8000-000000000008', 'Python — Tutorial oficial (pt-BR)', 'documentation', 'https://docs.python.org/pt-br/3/tutorial/', 'Tutorial oficial do Python em português.'),
('a0000000-0000-4000-8000-000000000008', 'pandas — Getting started', 'documentation', 'https://pandas.pydata.org/docs/getting_started/index.html', 'Introdução oficial ao pandas.'),
('a0000000-0000-4000-8000-000000000009', 'Nielsen Norman Group — 10 Usability Heuristics', 'reference', 'https://www.nngroup.com/articles/ten-usability-heuristics/', 'Artigo original das 10 heurísticas.'),
('a0000000-0000-4000-8000-000000000009', 'Material Design 3', 'documentation', 'https://m3.material.io/', 'Sistema de design do Google.'),
('a0000000-0000-4000-8000-000000000009', 'Apple Human Interface Guidelines', 'documentation', 'https://developer.apple.com/design/human-interface-guidelines', 'Diretrizes de interface da Apple.'),
('a0000000-0000-4000-8000-000000000010', 'Pro Git (pt-BR)', 'documentation', 'https://git-scm.com/book/pt-br/v2', 'Livro oficial e gratuito do Git.'),
('a0000000-0000-4000-8000-000000000010', 'Docker — Get started', 'documentation', 'https://docs.docker.com/get-started/', 'Guia oficial do Docker.'),
('a0000000-0000-4000-8000-000000000010', 'Kubernetes — Tutoriais básicos', 'reference', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', 'Introdução oficial ao Kubernetes.'),
('a0000000-0000-4000-8000-000000000011', 'Playwright — Introdução', 'documentation', 'https://playwright.dev/docs/intro', 'Guia oficial do Playwright.'),
('a0000000-0000-4000-8000-000000000011', 'Jest — Getting Started', 'documentation', 'https://jestjs.io/docs/getting-started', 'Documentação oficial do Jest.'),
('a0000000-0000-4000-8000-000000000012', 'Ubuntu — Command line for beginners', 'documentation', 'https://ubuntu.com/tutorials/command-line-for-beginners', 'Tutorial oficial do Ubuntu sobre terminal.'),
('a0000000-0000-4000-8000-000000000012', 'Microsoft Learn — Treinamentos', 'link', 'https://learn.microsoft.com/pt-br/training/', 'Plataforma gratuita de treinamentos da Microsoft.'),
('a0000000-0000-4000-8000-000000000001', 'Exercício: página pessoal completa', 'exercise', null, 'Una os exercícios das aulas em uma única página pessoal responsiva e publique no GitHub Pages.'),
('a0000000-0000-4000-8000-000000000005', 'Exercício: banco de uma loja', 'exercise', null, 'Modele e crie as tabelas de uma loja virtual (clientes, produtos, pedidos, itens do pedido) e escreva 5 consultas úteis.');
