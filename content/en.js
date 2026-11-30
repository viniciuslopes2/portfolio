window.CONTENT = window.CONTENT || {};

window.CONTENT.en = {
  meta: {
    title: "Vinícius Silva Lopes | Full-Stack Developer",
    description: "Portfolio of Vinícius Silva Lopes, Multiplatform Software Development student at FATEC São José dos Campos, Brazil."
  },

  nav: {
    resume: "Resume",
    projects: "Projects",
    skills: "Skills",
    documents: "Academic work",
    certificates: "Certificates",
    events: "Events",
    contact: "Contact",
    skip: "Skip to content",
    menu: "Open menu",
    close: "Close menu"
  },

  intro: {
    kicker: "Full-Stack Developer",
    lead: "I am a full-stack developer and a Multiplatform Software Development student. I like building the whole application, from database modeling to the interface, and today I work mostly with Java, TypeScript and Python. I am looking for a software development internship.",
    facts: [
      { label: "Studying", value: "Multiplatform Software Development, FATEC São José dos Campos" },
      { label: "Location", value: "São José dos Campos, SP, Brazil" }
    ],
    interestsTitle: "Areas of interest",
    interests: ["Full-stack web development", "REST APIs and microservices", "Relational and NoSQL databases", "Applied AI with LLMs"],
    ctaProjects: "See projects",
    photoAlt: "Photo of Vinícius Silva Lopes"
  },

  resume: {
    title: "Resume",
    subtitle: "Education, experience and courses, from most recent to oldest.",
    download: "Download resume",
    downloadPt: "Portuguese (PDF)",
    downloadEn: "English (PDF)",
    educationTitle: "Education",
    education: [
      { period: "2025 to 2028", title: "Technology Degree in Multiplatform Software Development", place: "FATEC Prof. Jessen Vidal, São José dos Campos", status: "In progress", note: "Integrated project-based learning: one project with a real industry partner every semester." },
      { period: "2022 to 2024", title: "IT Technician and High School Diploma", place: "Colégio UNIVAP, Centro campus", status: "Completed", note: "Final project, yearly Technical Fair and team projects every two months." }
    ],
    experienceTitle: "Experience",
    experience: [
      { period: "Mar to Aug 2024", title: "IT Support Technician Intern", place: "Technolife Informática, São José dos Campos", items: ["Performed preventive and corrective maintenance on desktops and notebooks.", "Formatted, installed and configured operating systems and software following company standards."] }
    ],
    coursesTitle: "Additional courses",
    courses: [
      { name: "Introduction to Scrum", place: "FGV Online", detail: "6 h", year: "2025" },
      { name: "Innovators School (entrepreneurship)", place: "INOVA CPS", detail: "40 h", year: "2025" },
      { name: "Introduction to Programming Logic", place: "UNIVAP", detail: "20 h", year: "2022" }
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Advanced" }
    ]
  },

  projects: {
    title: "Projects",
    subtitle: "The first three were built for real FATEC partners. Click a project to see the problem, solution, challenges, results and my contribution.",
    filtersLabel: "Filter projects",
    filters: { all: "All", partner: "Real partners", academic: "Coursework" },
    groupLabel: { partner: "Partner", academic: "Course" },
    details: "See details",
    labels: {
      role: "My role",
      problem: "Problem",
      solution: "Solution",
      stack: "Tech stack",
      method: "Methodology",
      challenges: "Technical challenges",
      results: "Results",
      repo: "Repository",
      video: "Final delivery video",
      hardSkills: "Hard skills applied",
      contribution: "My contribution",
      cardSoft: "Soft skills",
      close: "Close",
      prev: "Previous image",
      next: "Next image"
    },
    items: {
      newelog: {
        name: "Contracted Driver Management",
        summary: "System for Newelog to track trips, availability and the monthly ranking of its contracted drivers.",
        role: "Scrum Master in a 7-person team.",
        problem: "Tracking contracted drivers relied on the manifest spreadsheets exported by operations, with no consolidated view of each driver's trips, availability and performance.",
        solution: "Web platform that imports the manifest spreadsheet, cleans and standardizes the data, and delivers a monthly dashboard, a driver ranking, an individual driver page comparing months and spreadsheet export, with role-based access.",
        method: "Scrum in 3 three-week sprints. As Scrum Master, I ran the ceremonies, tracked the backlog in Jira and removed blockers for the team. Every story had a DoR and DoD, and every pull request needed approval from two members.",
        challenges: [
          "Error-tolerant import: invalid rows are set aside and logged with the reason without stopping the import, and the same driver written in different ways is recognized as one.",
          "Microservice architecture (users, fleet and operations) behind an API gateway with JWT authentication, documented with the C4 model and decision records."
        ],
        results: [
          "9 user stories delivered across 3 sprints.",
          "Architecture documentation, user manual and API routes published in the repository."
        ],
        hardSkills: [
          { name: "Agile management with Scrum and Jira", detail: "Planning 3 three-week sprints, the Jira backlog, and a DoR and DoD for every story." },
          { name: "Microservice architecture", detail: "Domain services (users, fleet and operations) behind an API gateway with JWT, documented with C4 and ADRs." },
          { name: "Java, Spring Boot, React and TypeScript", detail: "Technical follow-up of back-end and front-end deliveries across the sprints." },
          { name: "Git and GitHub", detail: "Pull request flow where every change needed approval from two members before merging." }
        ],
        contribution: "It was my first time as Scrum Master, and leadership came through practice. Early on, I kept clear communication in the backlog about what the client did not want, like rewarding drivers or showing costs, so the team did not waste time on it. With organization around the ceremonies and blockers, the 9 stories shipped within the 3 sprints.",
        softTags: ["Leadership", "Communication", "Organization"]
      },
      akaer: {
        name: "Aeronautical Standards Platform",
        summary: "Web platform for AKAER to centralize, version and correlate aeronautical technical standards.",
        role: "Developer in a 5-person team.",
        problem: "The technical standards used by the company were scattered, which made searching, version control and traceability hard in regulatory compliance work.",
        solution: "System that centralizes standards with the original file attached, version history and related standards, filters by agency, category and keyword, suggestions for new standards, and access levels for consultants, supervisors and admins.",
        method: "Scrum in 3 sprints with a prioritized backlog, defined DoR and DoD, and a Figma prototype validated before development.",
        challenges: [
          "Restricting capture and copying of standards content, since those documents carry paid usage rights.",
          "Modeling each standard's versions and the relationships between standards, keeping the original document always traceable."
        ],
        results: [
          "11 user stories (67 story points) delivered across 3 sprints.",
          "Backlog, scenarios, DoR, DoD and data model documented in the repository."
        ],
        hardSkills: [
          { name: "Next.js, React and TypeScript", detail: "Building the screens and the standards request flow." },
          { name: "Supabase and PostgreSQL", detail: "Data persistence and role-based access for consultants, supervisors and admins." },
          { name: "Relational modeling", detail: "ER diagram, views, procedures and triggers for standard versions and relationships." },
          { name: "Prototyping in Figma", detail: "Screens designed and validated before development started." }
        ],
        contribution: "I owned the standards request flow. Submitting standards and the confidentiality the system needed were new to the team, and problem solving here started with good communication with the client, understanding what they expected before coding. Through teamwork, I lined up my part with my teammates' every sprint so everything worked together.",
        softTags: ["Communication", "Problem solving", "Teamwork"]
      },
      censo: {
        name: "São José dos Campos Census Analysis",
        summary: "Interactive dashboards with 2010 and 2022 IBGE census data to support the city's urban planning.",
        role: "Developer in a 7-person team.",
        problem: "The Municipal Urban Planning office needed to turn raw census data into quick answers for residents, city council members and the press about population growth, daycare demand, traffic and aging.",
        solution: "Website with topic dashboards on the 2010 and 2022 censuses, with filters by region and age group, charts and a map of the city's zones.",
        method: "Scrum in 3 sprints, with product and sprint backlogs, DoR, DoD and an increment video at every delivery.",
        challenges: [
          "Cleaning and joining IBGE datasets from different years and formats to compare the same indicators by region.",
          "Drawing the city's zones in GeoJSON to show the data on a map."
        ],
        results: [
          "Dashboards on population by sex, density, resident population, age groups, traffic, services, literacy and aging.",
          "User manual published with the project."
        ],
        hardSkills: [
          { name: "Python and Pandas", detail: "Cleaning and joining IBGE datasets from 2010 and 2022, which had different formats." },
          { name: "Data visualization", detail: "Charts with Plotly and Streamlit, and maps with Folium, GeoPandas and GeoJSON." },
          { name: "Web development", detail: "Website in HTML and CSS, with Flask, MySQL and AWS." }
        ],
        contribution: "It was my first project at FATEC and my first contact with Scrum, which called for adaptability. I picked up the sprint pace through teamwork and helped with the communication of the IBGE data, making it easy to understand for non-technical people.",
        softTags: ["Adaptability", "Teamwork", "Communication"]
      },
      text2sql: {
        name: "Inventory Assistant (Text-to-SQL)",
        summary: "Telegram bot that answers inventory questions in Portuguese, by text or voice, generating SQL with AI.",
        role: "Built the bot, the agent and the API.",
        problem: "Querying a database requires knowing SQL. The goal was to allow questions in natural language, including voice messages.",
        solution: "Whisper transcribes the audio, a DSPy agent running on a local LLM turns the question into SQL, and a separate FastAPI service runs the query and returns the result to the bot.",
        method: "Incremental development in 6 steps: API, validation, SELECT-only restriction, optimization, packaging and evaluation.",
        challenges: [
          "Making sure the AI never changes data: the validator accepts a single SELECT statement, blocks dangerous keywords and tests the query against an in-memory SQLite database before running it.",
          "Keeping the bot and the database as separate services talking over HTTP."
        ],
        results: [
          "Agent prompts optimized with GEPA and saved for reuse.",
          "Evaluation command that compares the generated query's result with the expected one, even when the SQL is written differently."
        ],
        hardSkills: [
          { name: "LLMs with DSPy", detail: "Chain of Thought agent that writes SQL, with prompts optimized by GEPA." },
          { name: "APIs with FastAPI", detail: "Separate service that runs the queries and talks to the bot over HTTP." },
          { name: "SQL safety", detail: "Validation that only accepts SELECT and tests each query on an in-memory SQLite database before running it." },
          { name: "Voice and messaging", detail: "Transcription with Whisper and a Telegram bot with pyTelegramBotAPI." }
        ],
        contribution: "With organization, I built the project in steps, testing each part before putting it all together. When I saw the model sometimes got queries wrong, my problem solving led to a validation that stops the error before it reaches the database. It was continuous learning: I picked up DSPy, GEPA and Whisper along the way.",
        softTags: ["Organization", "Problem solving", "Continuous learning"]
      },
      autobots: {
        name: "AutoBots: Customer Management API",
        summary: "Spring Boot REST API for a vehicle maintenance system, upgraded to maturity level 3 with HATEOAS.",
        role: "Individual project.",
        problem: "Simulate the back-end of a management system for vehicle maintenance and auto parts stores.",
        solution: "REST API with CRUD for customers, documents, addresses and phones, returning navigation links on every resource.",
        method: "Two deliveries for the Web Development III course, starting from a base codebase and following the Repository, Selector and Controller pattern.",
        challenges: [
          "Meeting all four levels of the Richardson Maturity Model: HTTP, one URI per resource, methods with proper status codes, and HATEOAS."
        ],
        results: [
          "4 resources with full CRUD, tested in Insomnia.",
          "Responses navigable through self and collection links."
        ],
        hardSkills: [
          { name: "Java and Spring Boot", detail: "REST controllers and persistence with JPA on an H2 database." },
          { name: "REST and HATEOAS", detail: "All four levels of the Richardson Maturity Model, with links generated by Spring HATEOAS." },
          { name: "API testing", detail: "Every endpoint tested manually in Insomnia, built with Maven." }
        ],
        contribution: "Before touching the professor's code, I showed adaptability by learning the pattern it followed and keeping the same structure. A bit of simple decision making in a few spots made the four resources consistent and easy to test.",
        softTags: ["Adaptability", "Decision making"]
      },
      bdnr: {
        name: "Marketplace on four NoSQL databases",
        summary: "The same marketplace domain built on MongoDB, Redis, Cassandra and Neo4j.",
        role: "Individual project.",
        problem: "Learn in practice when to use each NoSQL model by applying all of them to the same domain: users, sellers, products, purchases and favorites.",
        solution: "Python terminal application, with one module per entity and a central menu, rebuilt on each database.",
        method: "One delivery per exercise of the NoSQL Databases course, keeping the domain and swapping the persistence layer.",
        challenges: [
          "Remodeling the data for each paradigm: documents in MongoDB, key-value with an expiring login session in Redis, query-oriented tables in Cassandra and relationships in Neo4j."
        ],
        results: [
          "4 repositories, one per database, making it easy to compare how the same domain looks in each model."
        ],
        hardSkills: [
          { name: "NoSQL modeling", detail: "Documents, key-value, wide-column and graphs applied to the same domain." },
          { name: "Python with database drivers", detail: "pymongo, redis, cassandra-driver and neo4j, one per exercise." },
          { name: "Cloud databases", detail: "MongoDB Atlas, DataStax Astra and Neo4j AuraDB." }
        ],
        contribution: "For organization, I kept the same system across the four exercises and only swapped the database. That made it easy to compare the models, and the continuous learning of each new database went faster.",
        softTags: ["Organization", "Continuous learning"]
      }
    }
  },

  skills: {
    title: "Skills",
    subtitle: "An overview of my skills. In Projects, each one details the hard skills applied and my contribution to the outcome.",
    hardTitle: "Technical",
    softTitle: "Soft skills",
    groups: { languages: "Languages", frameworks: "Frameworks and libraries", databases: "Databases", tools: "Tools and platforms" },
    soft: [
      { name: "Teamwork", evidence: "I work in teams of 5 to 7 people, with code review and pull requests approved by the team." },
      { name: "Leadership and facilitation", evidence: "As Scrum Master on the Newelog project, I ran the ceremonies and cleared blockers out of the team's way." },
      { name: "Organization", evidence: "I break work into sprints, with a prioritized backlog and done criteria agreed before starting." },
      { name: "Problem solving", evidence: "At the FATEC Programming Marathon, I solved 2 problems as a trio within the contest time." },
      { name: "Communication", evidence: "I present sprint deliveries to partners, and in technical school I presented projects to the public at the Technical Fair." },
      { name: "Continuous learning", evidence: "I study beyond the curriculum with my own projects, such as a 3D engine in Java with OpenGL." }
    ]
  },

  documents: {
    title: "Academic work",
    subtitle: "Final project, technical reports and documentation produced in my projects.",
    open: "Open on GitHub",
    items: {
      tcc: { type: "Final project", year: "2024", title: "Donation tracking app", place: "Colégio UNIVAP", text: "Mobile app that connects donors and institutions and lets them follow each donation. I worked on web and mobile development with React Native (Expo), JavaScript, TypeScript and Node.js." },
      arquitetura: { type: "Technical report", year: "Nov 2026", title: "Contracted driver system architecture", place: "FATEC, Newelog partnership", text: "Architecture document with the C4 model and decision records: domain microservices, API gateway with authentication and staged data import." },
      akaerDocs: { type: "Project documentation", year: "May 2026", title: "Aeronautical standards platform", place: "FATEC, AKAER partnership", text: "Product and sprint backlogs, usage scenarios, DoR, DoD and the platform's data model." },
      manualCenso: { type: "User manual", year: "Nov 2025", title: "São José dos Campos Census Analysis", place: "FATEC, 1st semester", text: "Guide to the dashboards and filters of the census analysis website." }
    }
  },

  certificates: {
    title: "Certificates",
    subtitle: "Click a certificate to open the PDF.",
    open: "Open PDF",
    noFile: "Available on request",
    items: {
      scrum: { name: "Introduction to Scrum" },
      inova: { name: "Innovators School, 20th edition" }
    }
  },

  events: {
    title: "Events and extracurricular activities",
    subtitle: "Competitions and activities outside the classroom.",
    items: [
      { type: "Competition", date: "First half of 2026", title: "FATEC Programming Marathon", text: "Competition among FATEC São José dos Campos students where every solved problem earns a balloon. I competed as a trio and we solved 2 problems, earning 2 balloons. All solutions were written in Python 3.13." },
      { type: "Innovation program", date: "2025", title: "Innovators School, INOVA CPS", text: "40-hour program on entrepreneurship and innovation, covering problem mapping, ideation, prototyping and testing." },
      { type: "Technology fair", date: "2022 to 2024", title: "Colégio UNIVAP Technical Fair", text: "Yearly extracurricular project in technical high school where we presented a team-built project to the public. It is where I started developing communication, presentation and teamwork skills." }
    ]
  },

  contact: {
    title: "Contact",
    subtitle: "Open to internship opportunities and happy to talk about projects.",
    email: "Email",
    phone: "Phone",
    linkedin: "LinkedIn",
    github: "GitHub"
  },

  footer: {
    rights: "Built with HTML, CSS and JavaScript.",
    top: "Back to top"
  }
};
