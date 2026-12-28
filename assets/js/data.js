window.PORTFOLIO_DATA = {
  skills: [
    { icon: "</>", title: { pt: "Linguagens", en: "Languages" }, items: ["TypeScript", "JavaScript", "Python", "PHP", "Java", "C", "C++", "Delphi / Pascal", "ABAP", "SQL"] },
    { icon: "UI", title: { pt: "Front-end", en: "Front-end" }, items: ["HTML", "CSS", "React", "Vue", "Nuxt 3", "Pinia", "Tailwind CSS"] },
    { icon: "API", title: { pt: "Back-end", en: "Back-end" }, items: ["Node.js", "Cloudflare Workers", "Nitro", "Hono", "APIs REST", "Zod"] },
    { icon: "DB", title: { pt: "Bancos", en: "Databases" }, items: ["MySQL", "PostgreSQL", "SQLite", "Cloudflare D1", "Cloudflare R2", "Supabase"] },
    { icon: "SEC", title: { pt: "SAP e IA", en: "SAP & AI" }, items: ["ABAP Cloud", "RAP", "CDS", "OData", "Joule Studio", "n8n", "MCP"] },
    { icon: "DEV", title: { pt: "Ferramentas", en: "Tools" }, items: ["Git / GitHub", "Vitest", "Wrangler", "AWS", "Vercel", "Puppeteer"] }
  ],
  experience: [
    {
      period: { pt: "2024 — atual · 2 anos", en: "2024 — present · 2 years" },
      role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
      company: { pt: "Chiptronic · Piraju, SP", en: "Chiptronic · Piraju, São Paulo" },
      description: {
        pt: "Desenvolvimento de soluções em tecnologia automotiva e aplicações web.",
        en: "Developing automotive technology solutions and web applications."
      }
    },
    {
      period: { pt: "01/2019 — 01/2024 · 5 anos", en: "01/2019 — 01/2024 · 5 years" },
      role: { pt: "Vendas e atendimento", en: "Sales & customer service" },
      company: { pt: "Celeiro Agropet", en: "Celeiro Agropet" },
      description: {
        pt: "Atuação em vendas e atendimento ao cliente.",
        en: "Sales and customer service."
      }
    }
  ],
  projects: [
    {
      title: "PetLembra",
      status: { pt: "Em fase final", en: "Final development stage" },
      challenge: {
        pt: "Recompra e vacinações eram controladas manualmente ou pela memória.",
        en: "Repeat purchases and vaccinations were managed manually or from memory."
      },
      description: {
        pt: "Sistema por assinatura para pet shops e agropecuárias. Organiza uma fila do dia, calendário e mensagens de WhatsApp para avisar cada cliente quando chamar de volta.",
        en: "Subscription system for pet shops and agricultural stores. It organizes a daily queue, calendar, and WhatsApp messages to remind each customer when to come back."
      },
      tags: ["Nuxt", "Vue", "TypeScript", "Tailwind", "Hono", "Cloudflare Workers", "D1", "R2"],
      link: "https://github.com/LuisMiguel-Enginner/PetLembra",
      galleryFolder: "./assets/img/linkedin"
    },
    {
      title: "Test",
      status: { pt: "Sistema interno", en: "Internal system" },
      challenge: {
        pt: "Acompanhar códigos, testes e ocorrências em um só fluxo.",
        en: "Track vehicle codes, tests, and incidents in one workflow."
      },
      description: {
        pt: "Organiza o acompanhamento dos testes, controla o acesso por aprovação administrativa, importa documentos Word e inclui testes automatizados.",
        en: "Organizes test tracking, controls access through administrator approval, imports Word documents, and includes automated tests."
      },
      tags: ["Nuxt 3", "Vue", "TypeScript", "Cloudflare Workers", "D1"]
    },
    {
      title: "TravelOps",
      status: { pt: "Sistema interno", en: "Internal system" },
      challenge: {
        pt: "Reunir viagens, tarefas e relatórios da equipe.",
        en: "Bring team travel, tasks, and reports together."
      },
      description: {
        pt: "Centraliza o controle de viagens e tarefas e facilita a geração de relatórios em PDF.",
        en: "Centralizes travel and task management and makes PDF report generation easier."
      },
      tags: ["JavaScript", "Hono", "Cloudflare Workers", "D1", "R2"]
    },
    {
      title: "DecodeVIN",
      status: { pt: "Sistema interno", en: "Internal system" },
      challenge: {
        pt: "Consultar informações de veículos para apoiar a gestão de frotas.",
        en: "Look up vehicle information to support fleet management."
      },
      description: {
        pt: "Decodifica chassi, consulta placas com base FIPE e apoia a gestão de frotas.",
        en: "Decodes chassis, looks up license plates using FIPE data, and supports fleet management."
      },
      tags: ["JavaScript", "Cloudflare Workers", "D1", "Puppeteer"]
    },
    {
      title: { pt: "Controle de logs veiculares", en: "Vehicle log management" },
      status: { pt: "Sistema interno", en: "Internal system" },
      challenge: {
        pt: "Organizar planilhas e logs veiculares em um banco de dados.",
        en: "Organize spreadsheets and vehicle logs in a database."
      },
      description: {
        pt: "Importa planilhas e mantém os registros de logs organizados em banco de dados.",
        en: "Imports spreadsheets and keeps log records organized in a database."
      },
      tags: ["Cloudflare Workers", "D1"]
    },
    {
      title: { pt: "Robô de testes de diagnóstico", en: "Diagnostic test robot" },
      status: { pt: "Projeto interno", en: "Internal project" },
      challenge: {
        pt: "Executar testes de diagnóstico em um simulador de protocolos.",
        en: "Run diagnostic tests in a protocol simulator."
      },
      description: {
        pt: "Automatiza em Python a execução de testes no simulador de protocolos.",
        en: "Uses Python to automate test execution in the protocol simulator."
      },
      tags: ["Python"]
    },
    {
      title: "QRchef",
      status: { pt: "Projeto", en: "Project" },
      challenge: {
        pt: "Disponibilizar cardápios digitais de forma simples para restaurantes.",
        en: "Make digital menus easy for restaurants to offer."
      },
      description: {
        pt: "Oferece cardápios digitais para restaurantes em uma plataforma SaaS.",
        en: "Provides restaurants with digital menus through a SaaS platform."
      },
      tags: ["Cloudflare Workers", "D1", "Vercel"]
    }
  ],
  education: [
    {
      period: { pt: "Cursando", en: "In progress" },
      title: { pt: "Engenharia de Software", en: "Software Engineering" },
      institution: { pt: "Unifio", en: "Unifio" }
    },
    {
      period: { pt: "Concluído", en: "Completed" },
      title: { pt: "Técnico em Desenvolvimento de Sistemas", en: "Systems Development Technician" },
      institution: { pt: "Etec Waldir Duron Junior", en: "Etec Waldir Duron Junior" }
    },
    {
      period: { pt: "Certificação", en: "Certificate" },
      title: { pt: "SAP Introducing Joule Studio (iniciante)", en: "SAP Introducing Joule Studio (beginner)" },
      institution: { pt: "SAP", en: "SAP" }
    },
    {
      period: { pt: "Curso", en: "Course" },
      title: { pt: "ABAP e ABAP Cloud", en: "ABAP and ABAP Cloud" },
      institution: { pt: "SAP", en: "SAP" }
    },
    {
      period: { pt: "Certificação", en: "Certificate" },
      title: { pt: "Desenvolvimento Web", en: "Web Development" },
      institution: { pt: "Etec Waldir Duron Junior", en: "Etec Waldir Duron Junior" }
    },
    {
      period: { pt: "Curso", en: "Course" },
      title: { pt: "Banco de Dados", en: "Databases" },
      institution: { pt: "Etec Waldir Duron Junior", en: "Etec Waldir Duron Junior" }
    }
  ]
};
