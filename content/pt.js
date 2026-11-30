window.CONTENT = window.CONTENT || {};

window.CONTENT.pt = {
  meta: {
    title: "Vinícius Silva Lopes | Desenvolvedor Full-Stack",
    description: "Portfólio de Vinícius Silva Lopes, estudante de Desenvolvimento de Software Multiplataforma na FATEC São José dos Campos."
  },

  nav: {
    resume: "Currículo",
    projects: "Projetos",
    skills: "Habilidades",
    documents: "Trabalhos",
    certificates: "Certificados",
    events: "Eventos",
    contact: "Contato",
    skip: "Pular para o conteúdo",
    menu: "Abrir menu",
    close: "Fechar menu"
  },

  intro: {
    kicker: "Desenvolvedor Full-Stack",
    lead: "Sou desenvolvedor full-stack e estudante de Desenvolvimento de Software Multiplataforma. Gosto de construir a aplicação inteira, da modelagem do banco de dados à interface, e hoje trabalho principalmente com Java, TypeScript e Python. Estou em busca de um estágio em desenvolvimento de software.",
    facts: [
      { label: "Cursando", value: "Desenvolvimento de Software Multiplataforma, FATEC São José dos Campos" },
      { label: "Local", value: "São José dos Campos, SP" }
    ],
    interestsTitle: "Áreas de interesse",
    interests: ["Desenvolvimento web full-stack", "APIs REST e microsserviços", "Bancos relacionais e NoSQL", "IA aplicada com LLMs"],
    ctaProjects: "Ver projetos",
    photoAlt: "Foto de Vinícius Silva Lopes"
  },

  resume: {
    title: "Currículo",
    subtitle: "Formação, experiência e cursos, do mais recente ao mais antigo.",
    download: "Baixar currículo",
    downloadPt: "Português (PDF)",
    downloadEn: "Inglês (PDF)",
    educationTitle: "Formação acadêmica",
    education: [
      { period: "2025 a 2028", title: "Tecnólogo em Desenvolvimento de Software Multiplataforma", place: "FATEC Prof. Jessen Vidal, São José dos Campos", status: "Cursando", note: "Aprendizagem por Projetos Integrados (API): um projeto com parceiro real a cada semestre." },
      { period: "2022 a 2024", title: "Ensino Médio Técnico em Informática", place: "Colégio UNIVAP, Unidade Centro", status: "Concluído", note: "TCC, Feira Técnica anual e projetos bimestrais em equipe." }
    ],
    experienceTitle: "Experiência",
    experience: [
      { period: "mar. a ago. 2024", title: "Estagiário técnico em suporte de TI", place: "Technolife Informática, São José dos Campos", items: ["Manutenção preventiva e corretiva de computadores e notebooks.", "Formatação, instalação e configuração de sistemas operacionais e softwares seguindo o padrão da empresa."] }
    ],
    coursesTitle: "Cursos complementares",
    courses: [
      { name: "Introdução ao Scrum", place: "FGV Online", detail: "6 h", year: "2025" },
      { name: "Escola de Inovadores (empreendedorismo)", place: "INOVA CPS", detail: "40 h", year: "2025" },
      { name: "Introdução à Lógica de Programação", place: "UNIVAP", detail: "20 h", year: "2022" }
    ],
    languagesTitle: "Idiomas",
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "Avançado" }
    ]
  },

  projects: {
    title: "Projetos",
    subtitle: "Os três primeiros foram feitos para parceiros reais da FATEC. Clique em um projeto para ver problema, solução, desafios, resultados e a minha contribuição.",
    filtersLabel: "Filtrar projetos",
    filters: { all: "Todos", partner: "Parceiros reais", academic: "Disciplinas" },
    groupLabel: { partner: "Parceiro", academic: "Disciplina" },
    details: "Ver detalhes",
    labels: {
      role: "Meu papel",
      problem: "Problema identificado",
      solution: "Solução desenvolvida",
      stack: "Tecnologias utilizadas",
      method: "Metodologia",
      challenges: "Desafios técnicos",
      results: "Resultados obtidos",
      repo: "Repositório",
      video: "Vídeo da entrega final",
      hardSkills: "Hard skills aplicadas",
      timeline: "Linha do tempo do semestre",
      timelineDid: "O que eu fiz",
      timelineHappened: "O que aconteceu",
      timelineResult: "Resultado",
      contribution: "Minha contribuição",
      softSkills: "Soft skills desenvolvidas",
      close: "Fechar",
      prev: "Imagem anterior",
      next: "Próxima imagem"
    },
    items: {
      newelog: {
        name: "Controle de Motoristas Agregados",
        summary: "Sistema para a Newelog acompanhar viagens, disponibilidade e ranking mensal dos motoristas agregados.",
        role: "Scrum Master em um time de 7 pessoas.",
        problem: "O acompanhamento dos motoristas agregados dependia das planilhas de manifestos exportadas pela operação, sem uma visão consolidada de viagens, disponibilidade e desempenho de cada motorista.",
        solution: "Plataforma web que importa a planilha de manifestos, trata e padroniza os dados e entrega dashboard mensal, ranking dos motoristas, ficha individual com comparação entre meses e exportação do resultado em planilha, com acesso por perfil.",
        method: "Scrum em 3 sprints de 3 semanas. Como Scrum Master, conduzi as cerimônias, acompanhei o backlog no Jira e removi impedimentos do time. Cada história tinha DoR e DoD, e todo Pull Request precisava da aprovação de dois membros.",
        challenges: [
          "Importação tolerante a erros: linhas inválidas são separadas e registradas com o motivo, sem interromper a importação, e o mesmo motorista escrito de formas diferentes é reconhecido como um só.",
          "Arquitetura em microsserviços (usuários, frota e operações) atrás de um API Gateway com autenticação JWT, documentada com modelo C4 e registros de decisão."
        ],
        results: [
          "9 user stories entregues nas 3 sprints.",
          "Documentação de arquitetura, manual do usuário e rotas da API publicados no repositório."
        ],
        hardSkills: [
          { name: "Gestão ágil com Scrum e Jira", detail: "Planejamento de 3 sprints de 3 semanas, backlog no Jira e DoR e DoD para cada história." },
          { name: "Arquitetura de microsserviços", detail: "Serviços separados por domínio (usuários, frota e operações) atrás de um API Gateway com JWT, documentados em C4 e ADRs." },
          { name: "Java, Spring Boot, React e TypeScript", detail: "Acompanhamento técnico das entregas do back-end e do front-end ao longo das sprints." },
          { name: "Git e GitHub", detail: "Fluxo de Pull Requests em que cada mudança precisava da aprovação de dois membros antes de entrar." }
        ],
        contribution: "Foi a minha primeira vez como Scrum Master, e a liderança veio na prática. Logo no começo, mantive uma comunicação clara no backlog sobre o que o cliente não queria, como premiar motoristas ou mostrar custos, e o time não perdeu tempo com isso. Com organização nas cerimônias e nos impedimentos, as 9 histórias saíram dentro das 3 sprints.",
        softSkills: [
          { name: "Liderança", why: "Era a minha primeira vez como Scrum Master, em um time de 7 pessoas com 5 desenvolvedores. Precisei aprender a conduzir as cerimônias e a tirar os impedimentos do caminho para o time seguir no ritmo das sprints." },
          { name: "Comunicação", why: "O cliente tinha limites claros: o ranking não podia virar premiação, e custos e pagamentos não podiam aparecer. Passei isso de forma direta para o time e deixei escrito no backlog, para ninguém construir algo fora do combinado." },
          { name: "Organização", why: "Eram 9 histórias divididas em 3 sprints de 3 semanas, então qualquer atraso afetava a entrega final. Manter o backlog e os critérios de cada história em dia no Jira fez o time saber sempre o que vinha a seguir." },
          { name: "Proatividade", why: "Durante as sprints 2 e 3, parte do papel de produto ficou descoberta. Em vez de esperar, assumi essa parte: mantive o backlog atualizado, relembrei o time do que cada história pedia e busquei respostas com o professor quando o cliente não retornava." }
        ],
        timeline: [
          { sprint: "Sprint 1", period: "07/09 a 27/09", did: "Distribuí as tasks das primeiras histórias, organizei as cerimônias do time e, junto com o PO, ajudei na comunicação com o cliente.", happened: "Algumas entregas começaram a atrasar. Passei a acompanhar mais de perto e a relembrar o time do que estava combinado para a sprint.", result: "Importação da planilha, tratamento dos dados e resumo visual entregues. 3 histórias concluídas." },
          { sprint: "Sprint 2", period: "05/10 a 25/10", did: "Segui com a distribuição das tasks e com as dailys para levantar impedimentos. Nessa fase, também passei a cuidar de parte das responsabilidades de produto.", happened: "Alguns padrões de código e de processo deixaram de ser seguidos, o que abriu brechas e gerou atrasos. Reforcei o que precisava ser entregue na sprint para estabilizar o ritmo e propus uma redistribuição de responsabilidades no time.", result: "Lista de motoristas, disponibilidade, ranking mensal e níveis de acesso entregues. 4 histórias concluídas." },
          { sprint: "Sprint 3", period: "02/11 a 22/11", did: "Mantive o backlog como referência do que o sistema devia ser e acompanhei o que cada dev tinha pela frente. Como muitas perguntas ao cliente ficaram sem resposta, levei as dúvidas ao professor responsável pelo projeto.", happened: "Com faltas no time por causa das outras disciplinas, usei as dailys para trazer todos de volta ao projeto e manter as entregas andando.", result: "Exportação em planilha e comparação entre meses entregues, fechando as 9 histórias do projeto." }
        ]
      },
      akaer: {
        name: "Plataforma de Normas Aeronáuticas",
        summary: "Plataforma web para a AKAER centralizar, versionar e correlacionar normas técnicas aeronáuticas.",
        role: "Desenvolvedor em um time de 5 pessoas.",
        problem: "As normas técnicas usadas pela empresa ficavam dispersas, o que dificultava a busca, o controle de versões e a rastreabilidade nos processos de conformidade regulatória.",
        solution: "Sistema que centraliza as normas com o arquivo original anexado, histórico de versões e normas correlacionadas, filtros por órgão, categoria e palavra-chave, sugestão de novas normas e níveis de acesso para consultor, supervisor e administrador.",
        method: "Scrum em 3 sprints com backlog priorizado, DoR e DoD definidos e protótipo no Figma validado antes do desenvolvimento.",
        challenges: [
          "Restringir a captura e a cópia do conteúdo das normas, que possuem direitos de uso pagos.",
          "Modelar no banco as versões de cada norma e as correlações entre elas, mantendo o documento original sempre rastreável."
        ],
        results: [
          "11 user stories (67 pontos) entregues nas 3 sprints.",
          "Backlog, cenários, DoR, DoD e modelo de dados documentados no repositório."
        ],
        hardSkills: [
          { name: "Next.js, React e TypeScript", detail: "Construção das telas e do fluxo de solicitação de normas." },
          { name: "Supabase e PostgreSQL", detail: "Persistência dos dados e controle de acesso por perfil: consultor, supervisor e administrador." },
          { name: "Modelagem relacional", detail: "Diagrama ER, views, procedures e triggers para versões e correlações entre normas." },
          { name: "Prototipação no Figma", detail: "Telas desenhadas e validadas antes de começar o desenvolvimento." }
        ],
        contribution: "Fiquei com o fluxo de solicitação de normas. O envio das normas e a confidencialidade que o sistema precisava ter eram novidade para o time, e a resolução de problemas começou por uma boa comunicação com o cliente, entendendo o que ele esperava antes de programar. No trabalho em equipe, alinhei a minha parte com a dos colegas a cada sprint para tudo funcionar junto.",
        softSkills: [
          { name: "Comunicação", why: "O envio de normas aeronáuticas era um assunto novo para todo o time. Antes de programar, precisei entender com o cliente como as normas chegam ao sistema e quem pode ver cada uma." },
          { name: "Resolução de problemas", why: "As normas são documentos confidenciais, com direitos de uso pagos, então o conteúdo não podia ser copiado nem capturado. É um requisito pouco comum em projeto acadêmico, e por isso o controle de acesso precisou ser pensado já no fluxo de solicitação." },
          { name: "Trabalho em equipe", why: "Éramos 5 pessoas no mesmo código em Next.js, e o meu fluxo dependia das telas e do banco feitos pelos colegas. A cada sprint, alinhei com eles o que cada um estava fazendo para as partes se encaixarem na entrega." }
        ]
      },
      censo: {
        name: "Análise do Censo de São José dos Campos",
        summary: "Painéis interativos com os dados do IBGE de 2010 e 2022 para apoiar o planejamento urbano da cidade.",
        role: "Desenvolvedor em um time de 7 pessoas.",
        problem: "A Secretaria Municipal de Planejamento Urbano precisava transformar os dados brutos do Censo em respostas rápidas para população, vereadores e imprensa sobre crescimento populacional, creches, trânsito e envelhecimento.",
        solution: "Site com painéis temáticos sobre os censos de 2010 e 2022, com filtros por região e faixa etária, gráficos e mapa das zonas da cidade.",
        method: "Scrum em 3 sprints, com backlog de produto e de sprint, DoR, DoD e vídeo de incremento a cada entrega.",
        challenges: [
          "Tratar e cruzar bases do IBGE de anos diferentes, com formatos distintos, para comparar os mesmos indicadores por região.",
          "Delimitar as zonas da cidade em GeoJSON para exibir os dados no mapa."
        ],
        results: [
          "Painéis de população por sexo, densidade demográfica, população residente, faixa etária, trânsito, serviços, alfabetização e envelhecimento.",
          "Manual do usuário publicado junto com o projeto."
        ],
        hardSkills: [
          { name: "Python e Pandas", detail: "Limpeza e cruzamento das bases do IBGE de 2010 e 2022, que tinham formatos diferentes." },
          { name: "Visualização de dados", detail: "Gráficos com Plotly e Streamlit e mapas com Folium, GeoPandas e GeoJSON." },
          { name: "Desenvolvimento web", detail: "Site em HTML e CSS, com Flask, MySQL e AWS." }
        ],
        contribution: "Foi o meu primeiro projeto na FATEC e o meu primeiro contato com Scrum, o que pediu adaptabilidade. Fui pegando o ritmo das sprints no trabalho em equipe e ajudei na comunicação dos dados do IBGE, deixando tudo fácil de entender para quem não é da área.",
        softSkills: [
          { name: "Adaptabilidade", why: "Era o meu primeiro semestre na FATEC, e Scrum, sprints e entregas para um desafio real eram novidade. Precisei me acostumar rápido com esse ritmo logo no começo do curso." },
          { name: "Trabalho em equipe", why: "Em um time de 7 pessoas, o tratamento dos dados, os painéis e o site eram feitos por pessoas diferentes. Aprendi a acompanhar o que os colegas estavam fazendo para tudo se juntar no fim de cada sprint." },
          { name: "Comunicação", why: "O site seria usado por moradores, vereadores e imprensa, que não são da área de dados. Por isso, a preocupação era mostrar os números de um jeito simples, com gráficos e mapas fáceis de ler." }
        ]
      },
      text2sql: {
        name: "Assistente de Estoque (Text-to-SQL)",
        summary: "Bot de Telegram que responde perguntas sobre estoque em português, por texto ou áudio, gerando SQL com IA.",
        role: "Desenvolvedor do bot, do agente e da API.",
        problem: "Consultar um banco de dados exige saber SQL. A proposta era permitir perguntas em linguagem natural, inclusive por mensagem de voz.",
        solution: "O Whisper transcreve o áudio, um agente DSPy rodando em um LLM local transforma a pergunta em SQL e uma API FastAPI separada executa a consulta e devolve o resultado para o bot.",
        method: "Desenvolvimento incremental em 6 etapas: API, validação, restrição a SELECT, otimização, encapsulamento e avaliação.",
        challenges: [
          "Garantir que a IA nunca altere dados: o validador aceita só uma instrução SELECT, bloqueia palavras-chave perigosas e testa a query em um SQLite em memória antes de executar.",
          "Manter bot e banco como serviços separados que conversam por HTTP."
        ],
        results: [
          "Prompts do agente otimizados com o GEPA e salvos para reuso.",
          "Comando de avaliação que compara o resultado do SQL gerado com o gabarito, mesmo quando a query é escrita de outra forma."
        ],
        hardSkills: [
          { name: "LLMs com DSPy", detail: "Agente com Chain of Thought que gera SQL e prompts otimizados com o GEPA." },
          { name: "APIs com FastAPI", detail: "Serviço separado que executa as consultas, com comunicação por HTTP com o bot." },
          { name: "Segurança em SQL", detail: "Validação que aceita só SELECT e testa cada consulta em um SQLite em memória antes de executar." },
          { name: "Voz e mensageria", detail: "Transcrição com Whisper e bot de Telegram com pyTelegramBotAPI." }
        ],
        contribution: "Com organização, construí o projeto em etapas, testando cada parte antes de juntar tudo. Quando vi que o modelo às vezes errava as consultas, entrou a resolução de problemas: criei uma validação que barra o erro antes de chegar ao banco. Foi um aprendizado contínuo: DSPy, GEPA e Whisper eu aprendi no caminho.",
        softSkills: [
          { name: "Organização", why: "O projeto tinha 6 etapas que dependiam umas das outras: API, validação, restrição a SELECT, otimização, encapsulamento e avaliação. Fazer uma de cada vez, com cada módulo separado, deixou mais fácil achar e corrigir os erros." },
          { name: "Resolução de problemas", why: "Usei um modelo local pequeno, o Gemma 3 4B, que às vezes errava nomes de colunas ou a sintaxe do SQL. Para isso não chegar ao banco, criei uma validação que testa cada consulta em um banco em memória antes de executar." },
          { name: "Aprendizado contínuo", why: "DSPy, GEPA e Whisper eram ferramentas que eu ainda não conhecia. Aprendi cada uma quando a etapa pedia, aplicando direto no projeto." }
        ]
      },
      autobots: {
        name: "AutoBots: API de Gestão de Clientes",
        summary: "API REST em Spring Boot para um sistema de manutenção veicular, evoluída até o nível 3 de maturidade com HATEOAS.",
        role: "Desenvolvimento individual.",
        problem: "Simular o back-end de um sistema de gestão para lojas de manutenção veicular e venda de autopeças.",
        solution: "API REST com CRUD de clientes, documentos, endereços e telefones, que responde com links de navegação em cada recurso.",
        method: "Duas entregas da disciplina de Desenvolvimento Web III, partindo de um código-base e seguindo o padrão Repositório, Selecionador e Controle.",
        challenges: [
          "Atender os quatro níveis do Richardson Maturity Model: HTTP, URI única por recurso, métodos com status coerentes e HATEOAS."
        ],
        results: [
          "4 recursos com CRUD completo, testados no Insomnia.",
          "Respostas navegáveis por links próprios e de coleção."
        ],
        hardSkills: [
          { name: "Java e Spring Boot", detail: "Controladores REST e persistência com JPA em banco H2." },
          { name: "REST e HATEOAS", detail: "Os quatro níveis do Richardson Maturity Model, com links gerados pelo Spring HATEOAS." },
          { name: "Testes de API", detail: "Cada endpoint testado manualmente no Insomnia, com build pelo Maven." }
        ],
        contribution: "Antes de mexer no código do professor, tive a adaptabilidade de entender o padrão que ele seguia e manter a mesma estrutura. Com uma tomada de decisão simples em alguns pontos, os quatro recursos ficaram consistentes e fáceis de testar.",
        softSkills: [
          { name: "Adaptabilidade", why: "O projeto começou de um código-base do professor, com um padrão próprio de Repositório, Selecionador e Controle. Em vez de escrever do meu jeito, entendi esse padrão e segui a mesma estrutura nos novos recursos." },
          { name: "Tomada de decisão", why: "Ao estender o código, surgiram escolhas, como tratar o endereço junto do cliente ou com endpoints próprios. Optei pelos endpoints próprios e simplifiquei os selecionadores com a busca por id do JPA, deixando os quatro recursos iguais entre si." }
        ]
      },
      bdnr: {
        name: "Mercado Livre em quatro bancos NoSQL",
        summary: "O mesmo domínio de marketplace implementado em MongoDB, Redis, Cassandra e Neo4j.",
        role: "Desenvolvimento individual.",
        problem: "Entender na prática quando usar cada modelo de banco não relacional, aplicando todos ao mesmo domínio: usuários, vendedores, produtos, compras e favoritos.",
        solution: "Aplicação de terminal em Python, com um módulo por entidade e um menu central, reimplementada em cada banco.",
        method: "Uma entrega por exercício da disciplina de Banco de Dados Não Relacional, reaproveitando o domínio e trocando a camada de persistência.",
        challenges: [
          "Remodelar os dados para cada paradigma: documentos no MongoDB, chave-valor com sessão de login que expira no Redis, tabelas orientadas a consulta no Cassandra e relacionamentos no Neo4j."
        ],
        results: [
          "4 repositórios, um por banco, que permitem comparar como o mesmo domínio fica em cada modelo."
        ],
        hardSkills: [
          { name: "Modelagem NoSQL", detail: "Documentos, chave-valor, colunar e grafos aplicados ao mesmo domínio." },
          { name: "Python com drivers de banco", detail: "pymongo, redis, cassandra-driver e neo4j, um para cada exercício." },
          { name: "Bancos em nuvem", detail: "MongoDB Atlas, DataStax Astra e Neo4j AuraDB." }
        ],
        contribution: "Por organização, mantive o mesmo sistema nos quatro exercícios e troquei só o banco. Assim ficou fácil comparar os modelos, e o aprendizado contínuo de cada banco novo foi mais rápido.",
        softSkills: [
          { name: "Organização", why: "Foram quatro exercícios ao longo do semestre, um para cada banco. Manter o mesmo domínio e a mesma estrutura de módulos em todos fez com que só a camada de banco mudasse de um para o outro." },
          { name: "Aprendizado contínuo", why: "Cada exercício trazia um banco com outro paradigma, outro serviço de nuvem e outro driver em Python. Precisei aprender um atrás do outro, aproveitando o que já tinha feito no anterior." }
        ]
      }
    }
  },

  skills: {
    title: "Habilidades",
    subtitle: "Visão geral das minhas habilidades. Em Projetos, cada um detalha as hard skills aplicadas e a minha contribuição para o resultado.",
    hardTitle: "Técnicas",
    softTitle: "Comportamentais",
    groups: { languages: "Linguagens", frameworks: "Frameworks e bibliotecas", databases: "Bancos de dados", tools: "Ferramentas e plataformas" },
    soft: [
      { name: "Trabalho em equipe", evidence: "Desenvolvo em times de 5 a 7 pessoas, com revisão de código e Pull Requests aprovados pelo próprio time." },
      { name: "Liderança e facilitação", evidence: "Como Scrum Master do projeto da Newelog, conduzi as cerimônias e tirei os impedimentos do caminho do time." },
      { name: "Organização", evidence: "Divido o trabalho em sprints, com backlog priorizado e critérios de pronto definidos antes de começar." },
      { name: "Resolução de problemas", evidence: "Na Maratona de Programação da FATEC, resolvi 2 questões em trio dentro do tempo da prova." },
      { name: "Comunicação", evidence: "Apresento as entregas de sprint para os parceiros e, no ensino técnico, apresentei projetos ao público na Feira Técnica." },
      { name: "Aprendizado contínuo", evidence: "Estudo além da grade com projetos próprios, como uma engine 3D em Java com OpenGL." }
    ]
  },

  documents: {
    title: "Trabalhos acadêmicos",
    subtitle: "TCC, relatórios técnicos e documentação produzidos nos projetos.",
    open: "Abrir no GitHub",
    items: {
      tcc: { type: "TCC", year: "2024", title: "Aplicativo de rastreamento de doações", place: "Colégio UNIVAP", text: "Aplicativo mobile que conecta doadores e instituições e permite acompanhar cada doação. Contribuí no desenvolvimento web e mobile com React Native (Expo), JavaScript, TypeScript e Node.js." },
      arquitetura: { type: "Relatório técnico", year: "nov. 2026", title: "Arquitetura do sistema de motoristas agregados", place: "FATEC, parceiro Newelog", text: "Documento de arquitetura com modelo C4 e registros de decisão: microsserviços por domínio, API Gateway com autenticação e importação em etapas." },
      akaerDocs: { type: "Documentação de projeto", year: "mai. 2026", title: "Plataforma de normas aeronáuticas", place: "FATEC, parceiro AKAER", text: "Backlog do produto e das sprints, cenários de uso, DoR, DoD e modelo de dados da plataforma." },
      manualCenso: { type: "Manual do usuário", year: "nov. 2025", title: "Análise do Censo de São José dos Campos", place: "FATEC, 1º semestre", text: "Guia de uso dos painéis e filtros do site de análise do censo." }
    }
  },

  certificates: {
    title: "Certificados",
    subtitle: "Clique no certificado para abrir o PDF.",
    open: "Abrir PDF",
    noFile: "Documento disponível sob solicitação",
    items: {
      scrum: { name: "Introdução ao Scrum" },
      inova: { name: "Escola de Inovadores, 20ª edição" }
    }
  },

  events: {
    title: "Eventos e atividades extracurriculares",
    subtitle: "Competições e atividades fora da sala de aula.",
    items: [
      { type: "Competição", date: "1º semestre de 2026", title: "Maratona de Programação da FATEC", text: "Competição entre os alunos da FATEC São José dos Campos em que cada questão resolvida vale um balão. Competi em trio e resolvemos 2 questões, conquistando 2 balões. Todas as soluções foram escritas em Python 3.13." },
      { type: "Programa de inovação", date: "2025", title: "Escola de Inovadores, INOVA CPS", text: "Programa de 40 horas sobre empreendedorismo e inovação, passando por mapeamento de problemas, ideação, prototipação e testes." },
      { type: "Feira tecnológica", date: "2022 a 2024", title: "Feira Técnica do Colégio UNIVAP", text: "Projeto extracurricular anual do ensino médio técnico, em que apresentávamos ao público um projeto desenvolvido em equipe. Foi onde comecei a desenvolver comunicação, apresentação e trabalho em equipe." }
    ]
  },

  contact: {
    title: "Contato",
    subtitle: "Aberto a oportunidades de estágio e a conversar sobre projetos.",
    email: "E-mail",
    phone: "Telefone",
    linkedin: "LinkedIn",
    github: "GitHub"
  },

  footer: {
    rights: "Feito com HTML, CSS e JavaScript.",
    top: "Voltar ao topo"
  }
};
