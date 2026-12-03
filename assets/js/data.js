window.PORTFOLIO_DATA = {
  skills: [
    { icon: "</>", title: { pt: "Linguagens", en: "Languages" }, items: ["TypeScript", "JavaScript", "PHP", "Python", "Java", "C", "C++", "Delphi / Pascal", "SQL"] },
    { icon: "UI", title: { pt: "Front-end", en: "Front-end" }, items: ["HTML", "CSS", "React", "Vue", "Nuxt 3", "Pinia", "Tailwind CSS"] },
    { icon: "API", title: { pt: "Back-end", en: "Back-end" }, items: ["Node.js", "Cloudflare Workers", "Nitro", "Hono", "APIs web", "Zod"], itemsEn: ["Node.js", "Cloudflare Workers", "Nitro", "Hono", "Web APIs", "Zod"] },
    { icon: "DB", title: { pt: "Bancos e armazenamento", en: "Databases & storage" }, items: ["MySQL", "PostgreSQL", "SQLite", "Cloudflare D1", "R2", "Supabase"] },
    { icon: "SEC", title: { pt: "Segurança", en: "Security" }, items: ["Autenticação JWT", "Hash PBKDF2"], itemsEn: ["JWT authentication", "PBKDF2 hashing"] },
    { icon: "DEV", title: { pt: "Ferramentas e fundamentos", en: "Tools & fundamentals" }, items: ["Git / GitHub", "Vitest", "Wrangler", "AWS", "Vercel", "Puppeteer", "Render", "POO", "UML", "Modelagem e normalização", "Scrum", "Testes de software"], itemsEn: ["Git / GitHub", "Vitest", "Wrangler", "AWS", "Vercel", "Puppeteer", "Render", "OOP", "UML", "Data modeling & normalization", "Scrum", "Software testing"] }
  ],
  experience: [
    {
      period: { pt: "01/2025 — atual", en: "01/2025 — present" },
      role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
      company: { pt: "Chiptronic · Piraju, SP", en: "Chiptronic · Piraju, São Paulo" },
      description: {
        pt: "Desenvolvimento de soluções para tecnologia automotiva, otimização de processos internos, suporte técnico e treinamentos internos da área automotiva.",
        en: "Developing automotive technology solutions, optimizing internal processes, providing technical support, and delivering internal automotive training."
      }
    },
    {
      period: { pt: "01/2019 — 01/2024", en: "01/2019 — 01/2024" },
      role: { pt: "Vendedor e atendimento ao cliente", en: "Sales & customer service" },
      company: { pt: "Celeiro Agropet · Sarutaiá, SP", en: "Celeiro Agropet · Sarutaiá, São Paulo" },
      description: {
        pt: "Vendas, negociação, gestão de estoque e relacionamento com clientes e fornecedores.",
        en: "Sales, negotiation, inventory management, and customer and supplier relationships."
      }
    }
  ],
  projects: [
    {
      title: "Test",
      status: { pt: "Sistema interno", en: "Internal system" },
      description: {
        pt: "Sistema para cadastro de códigos veiculares e acompanhamento de testes de bancada e campo, além do registro de ocorrências. Inclui acesso liberado por administrador, importação de documentos Word, visão por carga, abas de bancada/campo com cards recolhíveis e testes automatizados. Interface com tema Âmbar industrial e identidade visual própria.",
        en: "System for registering vehicle codes and tracking bench and field tests, as well as recording incidents. Includes administrator-approved access, Word document import, load overview, bench/field tabs with collapsible test cards, and automated tests. Industrial Amber theme with its own visual identity."
      },
      tags: ["Nuxt 3", "Vue", "TypeScript", "Cloudflare Workers", "D1"]
    },
    {
      title: "TravelOps",
      status: { pt: "Sistema interno", en: "Internal system" },
      description: {
        pt: "Controle de viagens e tarefas de trabalho, com demandas atribuídas por veículo, agenda por usuário, equipamentos por viagem, painel de insights e relatórios. PWA com modo offline e sincronização em background.",
        en: "Travel and work-task management with vehicle-based assignments, user schedules, trip equipment, insights dashboard, and reports. PWA with offline mode and background synchronization."
      },
      tags: ["HTML", "CSS", "JavaScript", "Hono", "Cloudflare Workers", "D1", "R2"]
    },
    {
      title: "DecodeVIN",
      status: { pt: "Sistema interno", en: "Internal system" },
      description: {
        pt: "Decodificação de chassi e placa com base FIPE e gestão de frotas. Consulta em camadas com cache, API principal e scraper de contingência com Puppeteer.",
        en: "VIN and license plate decoding using FIPE data and fleet management. Layered lookups using cache, a primary API, and a Puppeteer-based fallback scraper."
      },
      tags: ["JavaScript", "Cloudflare Workers", "D1"]
    },
    {
      title: { pt: "Controle de logs veiculares", en: "Vehicle log management" },
      status: { pt: "Sistema interno", en: "Internal system" },
      description: {
        pt: "Importação de planilhas e organização de banco de dados de logs veiculares.",
        en: "Spreadsheet import and database organization for vehicle logs."
      },
      tags: ["Cloudflare Workers", "D1"]
    },
    {
      title: "QRchef",
      status: { pt: "Projeto", en: "Project" },
      description: {
        pt: "Plataforma de cardápio digital para restaurantes, com endereço público próprio para cada estabelecimento.",
        en: "Digital menu platform for restaurants, with a dedicated public address for each establishment."
      },
      tags: ["Cloudflare Workers", "D1", "Vercel"]
    },
    {
      title: { pt: "Ferramentas FIPE / Excel", en: "FIPE / Excel tools" },
      status: { pt: "Automação", en: "Automation" },
      description: {
        pt: "Automação em planilhas de dados FIPE, incluindo exportação filtrada de montadoras e consulta por ano-modelo ou ano de fabricação.",
        en: "FIPE data spreadsheet automation, including filtered manufacturer exports and lookups by model year or manufacturing year."
      },
      tags: ["Python", "Excel", "VBA"]
    },
    {
      title: { pt: "Projeto Integrador", en: "Integrative project" },
      status: { pt: "Acadêmico · em desenvolvimento", en: "Academic · in development" },
      description: {
        pt: "Projeto acadêmico em grupo: sistema web com CRUD para comparar moedas e investimentos e indicar em qual moeda investir e o melhor momento.",
        en: "Academic group project: a web system with CRUD to compare currencies and investments and suggest which currency to invest in and when."
      },
      tags: []
    }
  ],
  education: [
    {
      period: { pt: "01/2025 — cursando", en: "01/2025 — in progress" },
      title: { pt: "Engenharia de Software", en: "Software Engineering" },
      institution: { pt: "Universidade Unifio · Ourinhos, SP", en: "Unifio University · Ourinhos, São Paulo" }
    },
    {
      period: { pt: "Concluído", en: "Completed" },
      title: { pt: "Técnico em Desenvolvimento de Sistemas", en: "Systems Development Technician" },
      institution: { pt: "Etec Waldir Duron Junior · Piraju, SP", en: "Etec Waldir Duron Junior · Piraju, São Paulo" }
    },
    {
      period: { pt: "Certificações e treinamentos", en: "Certificates & training" },
      title: { pt: "Desenvolvimento Web e Banco de Dados", en: "Web Development & Databases" },
      institution: { pt: "Etec Waldir Duron Junior · treinamentos internos em tecnologia automotiva na Chiptronic", en: "Etec Waldir Duron Junior · internal automotive technology training at Chiptronic" }
    }
  ]
};
