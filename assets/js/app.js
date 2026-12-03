(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  const translations = {
    pt: {
      skip: "Pular para o conteúdo", navAria: "Navegação principal", filterAria: "Filtrar projetos por tecnologia", pageDescription: "Luis Miguel Gomes Oliveira — Desenvolvedor Full Stack em Sarutaiá/Piraju, SP. Conheça projetos, competências e experiência em tecnologia automotiva e aplicações web.", navAbout: "Sobre", navSkills: "Competências", navExperience: "Experiência", navProjects: "Projetos", navEducation: "Formação", navContact: "Contato", headerCta: "Vamos conversar",
      heroEyebrow: "DESENVOLVEDOR FULL STACK · SARUTAIÁ / PIRAJU, SP", heroTitle: 'Construindo soluções digitais <span>que movem ideias.</span>', heroSummary: "Desenvolvedor Full Stack na Chiptronic, criando aplicações web e ferramentas para tecnologia automotiva. Gosto de transformar processos complexos em experiências simples e úteis.", viewProjects: "Ver projetos", downloadResume: "Baixar currículo",
      aboutEyebrow: "UM POUCO SOBRE MIM", aboutTitle: "Tecnologia com propósito.", aboutLead: "Desenvolvo software para resolver problemas reais — do primeiro esboço até a aplicação em uso.", aboutParagraph1: "Desde janeiro de 2025, trabalho como Desenvolvedor Full Stack na Chiptronic, atuando com tecnologia automotiva, aplicações web e otimização de processos internos. No dia a dia, uso TypeScript, JavaScript, Vue/Nuxt, SQL e Cloudflare Workers/D1.", aboutParagraph2: "Também curso Engenharia de Software na Unifio e sou Técnico em Desenvolvimento de Sistemas pela Etec Waldir Duron Junior. Minha experiência anterior com atendimento e vendas fortaleceu minha comunicação e meu foco nas necessidades de quem usa cada solução.", factBuild: "Construção de aplicações web", factAutomotive: "Tecnologia automotiva", factLearning: "Aprendizado contínuo",
      skillsEyebrow: "FERRAMENTAS DO DIA A DIA", skillsTitle: "Competências", experienceEyebrow: "TRAJETÓRIA PROFISSIONAL", experienceTitle: "Experiência", projectsEyebrow: "TRABALHO SELECIONADO", projectsTitle: "Projetos", projectsIntro: "Projetos públicos e internos descritos sem dados operacionais ou informações sensíveis.", filterAll: "Todas", filterEmpty: "Nenhum projeto encontrado com essa tecnologia.", tagTranslations: {},
      educationEyebrow: "ESTUDOS E APRENDIZADO", educationTitle: "Formação e cursos", languagesTitle: "Idiomas", languagesText: "Português (nativo) · Inglês (básico) · Espanhol (básico/intermediário)", contactEyebrow: "TEM UM PROJETO EM MENTE?", contactTitle: "Vamos construir algo útil.", contactText: "Entre em contato para conversar sobre projetos, oportunidades ou tecnologia.", sendEmail: "Enviar e-mail", footerText: "Feito com cuidado, café e curiosidade.", backTop: "Voltar ao topo ↑"
    },
    en: {
      skip: "Skip to content", navAria: "Main navigation", filterAria: "Filter projects by technology", pageDescription: "Luis Miguel Gomes Oliveira — Full Stack Developer in Sarutaiá/Piraju, Brazil. Explore projects, skills, and experience in automotive technology and web applications.", navAbout: "About", navSkills: "Skills", navExperience: "Experience", navProjects: "Projects", navEducation: "Education", navContact: "Contact", headerCta: "Let's talk",
      heroEyebrow: "FULL STACK DEVELOPER · SARUTAIÁ / PIRAJU, BRAZIL", heroTitle: 'Building digital solutions <span>that move ideas.</span>', heroSummary: "Full Stack Developer at Chiptronic, building web applications and tools for automotive technology. I enjoy turning complex processes into simple, useful experiences.", viewProjects: "View projects", downloadResume: "Download resume",
      aboutEyebrow: "A LITTLE ABOUT ME", aboutTitle: "Technology with purpose.", aboutLead: "I build software to solve real problems — from the first sketch to a working application.", aboutParagraph1: "Since January 2025, I have worked as a Full Stack Developer at Chiptronic, focusing on automotive technology, web applications, and internal process optimization. I work with TypeScript, JavaScript, Vue/Nuxt, SQL, and Cloudflare Workers/D1.", aboutParagraph2: "I am also studying Software Engineering at Unifio and hold a Systems Development Technician qualification from Etec Waldir Duron Junior. My previous experience in customer service and sales strengthened my communication and focus on user needs.", factBuild: "Web application development", factAutomotive: "Automotive technology", factLearning: "Continuous learning",
      skillsEyebrow: "TOOLS I WORK WITH", skillsTitle: "Skills", experienceEyebrow: "CAREER JOURNEY", experienceTitle: "Experience", projectsEyebrow: "SELECTED WORK", projectsTitle: "Projects", projectsIntro: "Public and internal projects, described without operational or sensitive information.", filterAll: "All", filterEmpty: "No projects found for this technology.", tagTranslations: { "Sistema web": "Web system", "Em desenvolvimento": "In development" },
      educationEyebrow: "STUDY & LEARNING", educationTitle: "Education & courses", languagesTitle: "Languages", languagesText: "Portuguese (native) · English (basic) · Spanish (basic/intermediate)", contactEyebrow: "HAVE A PROJECT IN MIND?", contactTitle: "Let's build something useful.", contactText: "Get in touch to talk about projects, opportunities, or technology.", sendEmail: "Send an email", footerText: "Made with care, coffee, and curiosity.", backTop: "Back to top ↑"
    }
  };
  const icons = {
    "</>": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/></svg>',
    UI: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-12 5h8m-8 3h5"/></svg>',
    API: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h6m4 0h6M4 17h6m4 0h6M8 7v10m8-10v10"/><circle cx="8" cy="7" r="2"/><circle cx="16" cy="17" r="2"/></svg>',
    DB: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5m-16 7c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
    SEC: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>',
    DEV: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.2 2.2m8.4 8.4 2.2 2.2m0-12.8-2.2 2.2m-8.4 8.4-2.2 2.2"/><circle cx="12" cy="12" r="4"/></svg>'
  };
  const root = document.documentElement;
  let language = localStorage.getItem("portfolio-language") === "en" ? "en" : "pt";
  let activeFilter = "";

  function text(value) {
    return typeof value === "string" ? value : value[language];
  }

  function renderSkills() {
    document.getElementById("skillsGrid").innerHTML = data.skills.map(function (skill) {
      const items = language === "en" && skill.itemsEn ? skill.itemsEn : skill.items;
      return '<article class="skill-card"><div class="skill-card-head"><span class="skill-icon">' + icons[skill.icon] + '</span><h3>' + text(skill.title) + '</h3></div><div class="skill-list">' + items.map(function (item) { return "<span>" + item + "</span>"; }).join("") + "</div></article>";
    }).join("");
  }

  function renderExperience() {
    document.getElementById("experienceList").innerHTML = data.experience.map(function (item) {
      return '<article class="timeline-item"><div class="timeline-period">' + text(item.period) + '</div><div><p class="timeline-company">' + text(item.company) + '</p><h3 class="timeline-role">' + text(item.role) + '</h3><p class="timeline-description">' + text(item.description) + "</p></div></article>";
    }).join("");
  }

  function renderProjects() {
    const projects = data.projects.filter(function (project) { return !activeFilter || project.tags.includes(activeFilter); });
    document.getElementById("projectsGrid").innerHTML = projects.map(function (project, index) {
      const title = text(project.title);
      return '<article class="project-card"><div class="project-topline"><span class="project-index">0' + (data.projects.indexOf(project) + 1) + '</span><span class="project-status">' + text(project.status) + '</span></div><h3>' + title + '</h3><p>' + text(project.description) + '</p><div class="project-tags">' + project.tags.map(function (tag) { return '<span class="project-tag">' + (translations[language].tagTranslations[tag] || tag) + '</span>'; }).join("") + "</div></article>";
    }).join("");
    document.getElementById("filterEmpty").hidden = projects.length > 0;
  }

  function renderFilters() {
    const tags = Array.from(new Set(data.projects.reduce(function (all, project) { return all.concat(project.tags); }, [])));
    const options = [translations[language].filterAll].concat(tags);
    document.getElementById("projectFilters").innerHTML = options.map(function (label, index) {
      const filter = index === 0 ? "" : label;
      const selected = filter === activeFilter;
      const visibleLabel = translations[language].tagTranslations[filter] || label;
      return '<button class="filter-button" type="button" data-filter="' + filter + '" aria-pressed="' + selected + '">' + visibleLabel + "</button>";
    }).join("");
    document.getElementById("projectFilters").querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderEducation() {
    document.getElementById("educationList").innerHTML = data.education.map(function (item) {
      return '<article class="education-card"><div class="education-period">' + text(item.period) + '</div><h3>' + text(item.title) + '</h3><p>' + text(item.institution) + "</p></article>";
    }).join("");
  }

  function render() {
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const value = translations[language][element.dataset.i18n];
      if (value) element.innerHTML = value;
    });
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.querySelector(".main-nav").setAttribute("aria-label", translations[language].navAria);
    document.getElementById("projectFilters").setAttribute("aria-label", translations[language].filterAria);
    document.querySelector('meta[name="description"]').content = translations[language].pageDescription;
    document.querySelector(".language-toggle").textContent = language === "pt" ? "EN" : "PT";
    document.querySelector(".language-toggle").setAttribute("aria-label", language === "pt" ? "Change language to English" : "Mudar idioma para português");
    document.querySelector(".theme-toggle").setAttribute("aria-label", language === "pt" ? (root.dataset.theme === "light" ? "Ativar tema escuro" : "Ativar tema claro") : (root.dataset.theme === "light" ? "Switch to dark theme" : "Switch to light theme"));
    const resume = document.querySelector(".resume-link");
    resume.href = language === "pt" ? "./assets/Curriculo_Luis_Miguel_PT.pdf" : "./assets/Resume_Luis_Miguel_EN.pdf";
    resume.setAttribute("download", language === "pt" ? "Curriculo_Luis_Miguel_PT.pdf" : "Resume_Luis_Miguel_EN.pdf");
    document.title = language === "pt" ? "Luis Miguel Gomes Oliveira | Desenvolvedor Full Stack" : "Luis Miguel Gomes Oliveira | Full Stack Developer";
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = translations[language].pageDescription;
    document.querySelector('meta[property="og:locale"]').content = language === "pt" ? "pt_BR" : "en_US";
    renderSkills();
    renderExperience();
    renderFilters();
    renderProjects();
    renderEducation();
  }

  document.querySelector(".language-toggle").addEventListener("click", function () {
    language = language === "pt" ? "en" : "pt";
    localStorage.setItem("portfolio-language", language);
    render();
  });
  document.querySelector(".theme-toggle").addEventListener("click", function () {
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
    document.querySelector(".theme-toggle").setAttribute("aria-label", language === "pt" ? (theme === "light" ? "Ativar tema escuro" : "Ativar tema claro") : (theme === "light" ? "Switch to dark theme" : "Switch to light theme"));
  });
  root.dataset.theme = localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
  render();
}());
