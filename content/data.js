window.SITE = {
  name: "Vinícius Silva Lopes",
  photo: "assets/img/foto-perfil.webp",
  email: "silvalopesvinicius478@gmail.com",
  phone: "+55 (67) 99829-0108",
  phoneHref: "tel:+5567998290108",
  links: {
    linkedin: "https://www.linkedin.com/in/vin%C3%ADcius-silva-lopes-976217296/",
    linkedinLabel: "in/vinícius-silva-lopes-976217296",
    github: "https://github.com/viniciuslopes2",
    githubLabel: "viniciuslopes2"
  },
  resumes: {
    pt: "assets/cv/curriculo-vinicius-silva-lopes.pdf",
    en: "assets/cv/resume-vinicius-silva-lopes.pdf"
  },

  projects: [
    {
      id: "newelog",
      group: "partner",
      partner: "Newelog",
      period: { pt: "set. a nov. 2026", en: "Sep to Nov 2026" },
      team: 7,
      stack: ["Java", "Spring Boot", "Spring Security", "JPA", "React", "TypeScript", "Vite", "Chart.js", "CSS3", "PostgreSQL", "Supabase", "Docker", "Jira", "Figma"],
      repo: "https://github.com/FATCK06/ProjectAPI_ThirdSemester",
      video: "https://youtu.be/irGgT2lX5-Y",
      images: [
        { src: "assets/img/projects/newelog-login.webp", alt: { pt: "Tela de login do sistema de controle de motoristas agregados", en: "Login screen of the contracted driver management system" } }
      ]
    },
    {
      id: "akaer",
      group: "partner",
      partner: "AKAER",
      period: { pt: "mar. a mai. 2026", en: "Mar to May 2026" },
      team: 5,
      stack: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "Supabase", "PostgreSQL", "Jira", "Figma"],
      repo: "https://github.com/FATCK06/ProjectAPI_SecondSemester",
      video: "https://youtu.be/Ylr-959Tl1k",
      images: [
        { src: "assets/img/projects/akaer-login.webp", alt: { pt: "Tela de login da plataforma de normas aeronáuticas", en: "Login screen of the aeronautical standards platform" } },
        { src: "assets/img/projects/akaer-modelo-dados.webp", alt: { pt: "Modelo de dados da plataforma", en: "Platform data model" } }
      ]
    },
    {
      id: "censo",
      group: "partner",
      partner: { pt: "Planejamento Urbano de SJC", en: "SJC Urban Planning" },
      period: { pt: "ago. a nov. 2025", en: "Aug to Nov 2025" },
      team: 7,
      stack: ["Python", "Pandas", "Plotly", "Folium", "GeoPandas", "Flask", "Streamlit", "MySQL", "AWS", "Docker", "Google Colab", "HTML5", "CSS3", "Figma"],
      repo: "https://github.com/FATCK06/ProjectAPI_FirstSemester",
      video: "https://www.youtube.com/watch?v=Q94hcJWcIXA",
      images: [
        { src: "assets/img/projects/censo-home.webp", alt: { pt: "Página inicial do site de análise do censo", en: "Home page of the census analysis website" } },
        { src: "assets/img/projects/censo-paineis.webp", alt: { pt: "Painéis temáticos do censo", en: "Census topic panels" } }
      ]
    },
    {
      id: "text2sql",
      group: "academic",
      period: { pt: "2026", en: "2026" },
      stack: ["Python", "DSPy", "FastAPI", "SQLite", "Whisper", "pyTelegramBotAPI", "LM Studio"],
      repo: "https://github.com/viniciuslopes2/IHC-RubyFox",
      code: {
        file: "bot.py",
        lang: "python",
        body: "def check_select_only(self, sql_query: str) -> None:\n    statements = [s.strip() for s in sql_query.split(\";\") if s.strip()]\n    if len(statements) != 1:\n        raise InvalidSQLError(sql_query, \"multiplas instrucoes\")\n\n    statement = statements[0]\n    if not statement.upper().startswith(\"SELECT\"):\n        raise InvalidSQLError(sql_query, f\"apenas SELECT e permitido, encontrado {statement.split()[0].upper()}\")\n\n    for keyword in FORBIDDEN_KEYWORDS:\n        if re.search(rf\"\\b{keyword}\\b\", statement, re.IGNORECASE):\n            raise InvalidSQLError(sql_query, f\"apenas SELECT e permitido, encontrado {keyword}\")"
      }
    },
    {
      id: "autobots",
      group: "academic",
      period: { pt: "2026", en: "2026" },
      stack: ["Java 17", "Spring Boot", "Spring HATEOAS", "JPA", "H2", "Maven", "Insomnia"],
      repo: "https://github.com/viniciuslopes2/AV2-WEB3-3dsm",
      code: {
        file: "AdicionadorLinkCliente.java",
        lang: "java",
        body: "@Override\npublic void adicionarLink(List<Cliente> lista) {\n    for (Cliente cliente : lista) {\n        long id = cliente.getId();\n        Link linkProprio = WebMvcLinkBuilder\n                .linkTo(WebMvcLinkBuilder\n                        .methodOn(ClienteControle.class)\n                        .obterCliente(id))\n                .withSelfRel();\n        cliente.add(linkProprio);\n    }\n}"
      }
    },
    {
      id: "bdnr",
      group: "academic",
      period: { pt: "2026", en: "2026" },
      stack: ["Python", "MongoDB Atlas", "Redis", "Cassandra", "DataStax Astra", "Neo4j AuraDB"],
      repos: [
        { label: "MongoDB", url: "https://github.com/viniciuslopes2/EX2_BDNR-codigoMongoDB" },
        { label: "Redis", url: "https://github.com/viniciuslopes2/EX3_BDNR-codigoRedis" },
        { label: "Cassandra", url: "https://github.com/viniciuslopes2/EX4_BDNR-codigoCassandra" },
        { label: "Neo4j", url: "https://github.com/viniciuslopes2/EX5_BDNR-codigoNeo4j" }
      ],
      code: {
        file: "mercado-livre",
        lang: "text",
        body: "mercado-livre/\n  EX2  MongoDB     documentos\n  EX3  Redis       chave-valor + sessão\n  EX4  Cassandra   colunar\n  EX5  Neo4j       grafos\n\nusuario.py  vendedor.py  produto.py\ncompra.py   favorito.py  menu.py"
      }
    }
  ],

  icons: {
    "Java": "java", "Java 17": "java", "TypeScript": "typescript", "JavaScript": "javascript", "Python": "python",
    "HTML5": "html5", "CSS3": "css3", "Spring Boot": "spring", "Spring Security": "spring", "Spring HATEOAS": "spring",
    "JPA": "hibernate", "React": "react", "Next.js": "nextjs", "Node.js": "nodejs", "Fastify": "fastify",
    "FastAPI": "fastapi", "Flask": "flask", "Streamlit": "streamlit", "Bootstrap": "bootstrap", "Tailwind CSS": "tailwindcss",
    "PostgreSQL": "postgresql", "Supabase": "supabase", "MySQL": "mysql", "SQLite": "sqlite", "MongoDB": "mongodb",
    "MongoDB Atlas": "mongodb", "Redis": "redis", "Cassandra": "cassandra", "DataStax Astra": "cassandra", "Neo4j": "neo4j",
    "Neo4j AuraDB": "neo4j", "Git": "git", "GitHub": "github", "Docker": "docker", "AWS": "amazonwebservices",
    "Jira": "jira", "Figma": "figma", "Insomnia": "insomnia", "Google Colab": "googlecolab", "Pandas": "pandas",
    "Plotly": "plotly", "Vite": "vitejs", "Chart.js": "chartjs", "Maven": "maven"
  },

  skills: {
    languages: ["Java", "TypeScript", "JavaScript", "Python", "SQL", "HTML5", "CSS3"],
    frameworks: ["Spring Boot", "React", "Next.js", "Node.js", "Fastify", "FastAPI", "Flask", "Streamlit", "Pandas", "Tailwind CSS", "Bootstrap"],
    databases: ["PostgreSQL", "Supabase", "MySQL", "SQLite", "MongoDB", "Redis", "Cassandra", "Neo4j"],
    tools: ["Git", "GitHub", "Docker", "AWS", "Jira", "Figma", "Insomnia", "Maven", "Vite", "Google Colab", "DSPy", "Whisper"]
  },

  documents: [
    { id: "arquitetura", date: "2026-11", url: "https://github.com/FATCK06/ProjectAPI_ThirdSemester/tree/main/docs/arquitetura" },
    { id: "akaerDocs", date: "2026-05", url: "https://github.com/FATCK06/ProjectAPI_SecondSemester/tree/main/docs" },
    { id: "manualCenso", date: "2025-11", url: "https://github.com/FATCK06/ProjectAPI_FirstSemester/blob/main/.misc/manual_usuario/manual_de_usuario.pdf" },
    { id: "tcc", date: "2024", url: "https://github.com/rafaelafsinfo/tcc-app" }
  ],

  certificates: [
    { id: "scrum", issuer: "FGV Online", year: "2025", image: "assets/img/certificates/fgv-scrum.webp", file: "assets/docs/certificado-fgv-scrum.pdf" },
    { id: "inova", issuer: "INOVA CPS", year: "2025", image: "assets/img/certificates/inova-cps.webp", file: "assets/docs/certificado-escola-de-inovadores.pdf" }
  ]
};
