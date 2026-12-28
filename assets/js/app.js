(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  const translations = {
    pt: {
      skip: "Pular para o conteúdo", navAria: "Navegação principal", navToggleOpen: "Abrir menu", navToggleClose: "Fechar menu", brandAria: "Luis Miguel — início", factsAria: "Resumo profissional", photoAlt: "Foto de Luis Miguel Gomes Oliveira, desenvolvedor Full Stack", whatsappAria: "WhatsApp: +55 14 99836-4178",
      navAbout: "Início", navProjects: "Sistemas", navServices: "Como posso ajudar", navSkills: "Competências", navExperience: "Experiência", navEducation: "Formação", navContact: "Contato", headerCta: "Falar comigo", floatingContact: "Falar comigo",
      heroEyebrow: "DESENVOLVIMENTO DE SOFTWARE · PIRAJU, SP", heroTitle: "Sistemas web que fazem o seu negócio andar.", heroSummary: "Desenvolvedor Full Stack · Piraju-SP.", heroLine1: "Aplicações web com TypeScript, Vue/Nuxt, React, Node.js e Cloudflare Workers/D1.", heroLine2: "Automação com Python.", heroLine3: "Estudo SAP ABAP/RAP e agentes de IA.", photoFullStack: "Full Stack", viewSystems: "Ver sistemas", talkToMe: "Falar comigo", downloadResumePt: "Currículo (PT)", downloadResumeEn: "Currículo (EN)",
      factExperience: "4 anos de experiência Full Stack · desde 2022", factSystems: "7 sistemas em destaque", factEducation: "Engenharia de Software na Unifio", factSap: "Formação SAP: Joule Studio e ABAP Cloud",
      systemsEyebrow: "SOLUÇÕES QUE TIRAM IDEIAS DO PAPEL", systemsTitle: "Sistemas", systemsIntro: "Cada sistema parte de uma necessidade prática e transforma etapas manuais em fluxos mais claros.", filterAria: "Filtrar sistemas por tecnologia", filterAll: "Todas", filterEmpty: "Nenhum sistema encontrado com essa tecnologia.", problemLabel: "Problema", solutionLabel: "O que o sistema faz", technologiesLabel: "Tecnologias", openProject: "Ver código", galleryLabel: "Galeria",
      helpEyebrow: "TECNOLOGIA A SERVIÇO DO SEU DIA A DIA", helpTitle: "Como posso ajudar", helpIntro: "Soluções pensadas para simplificar operações, conectar ferramentas e apoiar decisões.",
      services: [
        { icon: "↗", title: "Sistemas web sob medida", description: "Aplicações alinhadas aos processos e às necessidades do seu negócio." },
        { icon: "⇄", title: "Integrações e APIs", description: "Conexões entre serviços para facilitar a troca de informações." },
        { icon: "⟳", title: "Automação de processos", description: "Rotinas repetitivas transformadas em fluxos mais simples." },
        { icon: "▦", title: "Painéis e cardápio digital", description: "Informações e conteúdo apresentados de forma clara e acessível." }
      ],
      processEyebrow: "DO PRIMEIRO PAPO À EVOLUÇÃO", processTitle: "Como eu trabalho",
      processSteps: [
        { title: "Entender", description: "Alinhamos o problema, as pessoas envolvidas e o resultado esperado." },
        { title: "Prototipar", description: "Desenhamos uma solução e validamos o fluxo antes de construir." },
        { title: "Entregar em etapas", description: "Desenvolvemos, testamos e apresentamos melhorias aos poucos." },
        { title: "Acompanhar", description: "Ajustamos e evoluímos o sistema conforme o uso e o retorno." }
      ],
      skillsEyebrow: "FERRAMENTAS E TECNOLOGIAS", skillsTitle: "Competências", marqueeAria: "Tecnologias utilizadas",
      experienceEyebrow: "TRAJETÓRIA PROFISSIONAL", experienceTitle: "Experiência", educationEyebrow: "ESTUDOS E APRENDIZADO", educationTitle: "Formação e cursos",
      languagesTitle: "Idiomas", languagesText: "Português (nativo) · Espanhol (básico/intermediário)",
      supportEyebrow: "JÁ USA ALGUM DOS MEUS SISTEMAS?", supportTitle: "Encontrou algum problema ou quer uma melhoria?", supportText: "Fale direto comigo e conte qual sistema precisa de atenção.", supportCta: "Pedir suporte por e-mail", supportSubject: "Suporte: [nome do sistema]",
      testimonialsEyebrow: "DEPOIMENTOS", testimonialsTitle: "O que dizem sobre o trabalho",
      contactEyebrow: "VAMOS CONVERSAR?", contactTitle: "Conte o que você precisa colocar em movimento.", contactText: "Seja uma ideia nova ou uma melhoria, podemos conversar sobre o próximo passo.", sendEmail: "Enviar e-mail",
      footerText: "Tecnologia com propósito, feita para pessoas.", backTop: "Voltar ao início ↑", pageDescription: "Luis Miguel Gomes Oliveira — Desenvolvedor Full Stack desde 2022. Sistemas web, automação e tecnologia para negócios.",
      statusTranslations: { "Sistema interno": "Sistema interno", "Projeto interno": "Projeto interno", "Projeto": "Projeto", "Em fase final": "Em fase final" }
    },
    en: {
      skip: "Skip to content", navAria: "Main navigation", navToggleOpen: "Open menu", navToggleClose: "Close menu", brandAria: "Luis Miguel — home", factsAria: "Professional summary", photoAlt: "Photo of Luis Miguel Gomes Oliveira, Full Stack Developer", whatsappAria: "WhatsApp: +55 14 99836-4178",
      navAbout: "Home", navProjects: "Systems", navServices: "How I can help", navSkills: "Skills", navExperience: "Experience", navEducation: "Education", navContact: "Contact", headerCta: "Contact me", floatingContact: "Contact me",
      heroEyebrow: "SOFTWARE DEVELOPMENT · PIRAJU, BRAZIL", heroTitle: "Web systems that keep your business moving.", heroSummary: "Full Stack Developer · Piraju, Brazil.", heroLine1: "Web apps with TypeScript, Vue/Nuxt, React, Node.js, and Cloudflare Workers/D1.", heroLine2: "Automation with Python.", heroLine3: "Studying SAP ABAP/RAP and AI agents.", photoFullStack: "Full Stack", viewSystems: "See systems", talkToMe: "Contact me", downloadResumePt: "Resume (PT)", downloadResumeEn: "Resume (EN)",
      factExperience: "4 years of Full Stack experience · since 2022", factSystems: "7 featured systems", factEducation: "Software Engineering at Unifio", factSap: "SAP training: Joule Studio and ABAP Cloud",
      systemsEyebrow: "SOLUTIONS THAT TURN IDEAS INTO REALITY", systemsTitle: "Systems", systemsIntro: "Each system starts with a practical need and turns manual steps into clearer workflows.", filterAria: "Filter systems by technology", filterAll: "All", filterEmpty: "No systems found for this technology.", problemLabel: "Problem", solutionLabel: "What the system does", technologiesLabel: "Technologies", openProject: "View code", galleryLabel: "Gallery",
      helpEyebrow: "TECHNOLOGY FOR YOUR DAY-TO-DAY", helpTitle: "How I can help", helpIntro: "Solutions designed to simplify operations, connect tools, and support decisions.",
      services: [
        { icon: "↗", title: "Custom web systems", description: "Applications aligned with your business processes and needs." },
        { icon: "⇄", title: "Integrations and APIs", description: "Connections between services to make information flow easier." },
        { icon: "⟳", title: "Process automation", description: "Repeated routines turned into simpler workflows." },
        { icon: "▦", title: "Dashboards and digital menus", description: "Information and content presented clearly and accessibly." }
      ],
      processEyebrow: "FROM THE FIRST CONVERSATION TO WHAT'S NEXT", processTitle: "How I work",
      processSteps: [
        { title: "Understand", description: "We align on the problem, the people involved, and the expected outcome." },
        { title: "Prototype", description: "We sketch a solution and validate the flow before building." },
        { title: "Deliver in stages", description: "We build, test, and share improvements step by step." },
        { title: "Support and improve", description: "We refine and evolve the system based on use and feedback." }
      ],
      skillsEyebrow: "TOOLS AND TECHNOLOGIES", skillsTitle: "Skills", marqueeAria: "Technologies used",
      experienceEyebrow: "CAREER JOURNEY", experienceTitle: "Experience", educationEyebrow: "STUDY AND LEARNING", educationTitle: "Education and courses",
      languagesTitle: "Languages", languagesText: "Portuguese (native) · Spanish (basic/intermediate)",
      supportEyebrow: "USING ONE OF MY SYSTEMS?", supportTitle: "Found an issue or have an improvement in mind?", supportText: "Get in touch and tell me which system needs attention.", supportCta: "Request support by email", supportSubject: "Support: [system name]",
      testimonialsEyebrow: "TESTIMONIALS", testimonialsTitle: "What people say about the work",
      contactEyebrow: "LET'S TALK", contactTitle: "Tell me what you need to get moving.", contactText: "Whether it is a new idea or an improvement, we can talk about the next step.", sendEmail: "Send an email",
      footerText: "Purposeful technology, made for people.", backTop: "Back to top ↑", pageDescription: "Luis Miguel Gomes Oliveira — Full Stack Developer since 2022. Web systems, automation, and technology for businesses.",
      statusTranslations: { "Sistema interno": "Internal system", "Projeto interno": "Internal project", "Projeto": "Project", "Em fase final": "Final development stage" }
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
  const nav = document.getElementById("mainNav");
  const navToggle = document.querySelector(".nav-toggle");
  let language = localStorage.getItem("portfolio-language") === "en" ? "en" : "pt";
  let activeFilter = "";
  let revealObserver = null;

  function text(value) {
    return typeof value === "string" ? value : value[language];
  }

  function renderSkills() {
    document.getElementById("skillsGrid").innerHTML = data.skills.map(function (skill) {
      const items = language === "en" && skill.itemsEn ? skill.itemsEn : skill.items;
      return '<article class="skill-card reveal-target"><div class="skill-card-head"><span class="skill-icon" aria-hidden="true">' + icons[skill.icon] + '</span><h3>' + text(skill.title) + '</h3></div><div class="skill-list">' + items.map(function (item) { return "<span>" + item + "</span>"; }).join("") + "</div></article>";
    }).join("");
  }

  function renderExperience() {
    document.getElementById("experienceList").innerHTML = data.experience.map(function (item) {
      return '<article class="timeline-item reveal-target"><div class="timeline-period">' + text(item.period) + '</div><div><p class="timeline-company">' + text(item.company) + '</p><h3 class="timeline-role">' + text(item.role) + '</h3><p class="timeline-description">' + text(item.description) + "</p></div></article>";
    }).join("");
  }

  function renderProjects() {
    const labels = translations[language];
    const projects = data.projects.filter(function (project) { return !activeFilter || project.tags.includes(activeFilter); });
    document.getElementById("projectsGrid").innerHTML = projects.map(function (project) {
      const link = project.link ? '<a class="project-link" href="' + project.link + '" target="_blank" rel="noreferrer">' + labels.openProject + ' <span aria-hidden="true">↗</span></a>' : "";
      const gallery = project.galleryFolder ? '<div class="project-gallery" data-gallery-folder="' + project.galleryFolder + '" data-gallery-label="' + labels.galleryLabel + '"></div>' : "";
      return '<article class="project-card reveal-target"><div class="project-topline"><span class="project-status">' + (labels.statusTranslations[text(project.status)] || text(project.status)) + '</span></div><h3>' + text(project.title) + '</h3><div class="project-details"><p class="project-detail"><strong>' + labels.problemLabel + '</strong><span>' + text(project.challenge) + '</span></p><p class="project-detail"><strong>' + labels.solutionLabel + '</strong><span>' + text(project.description) + '</span></p><p class="project-detail"><strong>' + labels.technologiesLabel + '</strong><span>' + project.tags.join(", ") + '</span></p></div><div class="project-tags">' + project.tags.map(function (tag) { return '<span class="project-tag">' + tag + '</span>'; }).join("") + "</div>" + link + gallery + "</article>";
    }).join("");
    document.getElementById("filterEmpty").hidden = projects.length > 0;
    renderProjectGalleries();
  }

  function renderProjectGalleries() {
    document.querySelectorAll(".project-gallery").forEach(function (gallery) {
      const folder = gallery.dataset.galleryFolder;
      fetch(folder + "/manifest.json")
        .then(function (response) { return response.ok ? response.json() : []; })
        .then(function (images) {
          if (!Array.isArray(images) || images.length === 0) {
            gallery.remove();
            return;
          }
          gallery.innerHTML = '<p class="project-gallery-title">' + gallery.dataset.galleryLabel + '</p><div class="project-gallery-grid">' +
            images.map(function (image) {
              const src = folder + "/" + encodeURIComponent(image.file);
              const alt = typeof image.alt === "object" ? text(image.alt) : (typeof image.alt === "string" ? image.alt : (language === "pt" ? "Imagem do projeto PetLembra" : "PetLembra project image"));
              return '<figure class="project-gallery-item"><img src="' + src + '" alt="' + alt.replace(/"/g, "&quot;") + '" loading="lazy"></figure>';
            }).join("") +
            "</div>";
        })
        .catch(function () {
          gallery.remove();
        });
    });
  }

  function renderFilters() {
    const labels = translations[language];
    const tags = Array.from(new Set(data.projects.reduce(function (all, project) { return all.concat(project.tags); }, [])));
    const options = [{ label: labels.filterAll, filter: "" }].concat(tags.map(function (tag) { return { label: tag, filter: tag }; }));
    const container = document.getElementById("projectFilters");
    container.setAttribute("aria-label", labels.filterAria);
    container.innerHTML = options.map(function (option) {
      const selected = option.filter === activeFilter;
      return '<button class="filter-button" type="button" data-filter="' + option.filter + '" aria-pressed="' + selected + '">' + option.label + "</button>";
    }).join("");
    container.querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.dataset.filter;
        renderFilters();
        renderProjects();
        observeRevealElements();
      });
    });
  }

  function renderEducation() {
    document.getElementById("educationList").innerHTML = data.education.map(function (item) {
      return '<article class="education-card reveal-target"><div class="education-period">' + text(item.period) + '</div><h3>' + text(item.title) + '</h3><p>' + text(item.institution) + "</p></article>";
    }).join("");
  }

  function renderServices() {
    document.getElementById("servicesGrid").innerHTML = translations[language].services.map(function (service) {
      return '<article class="service-card reveal-target"><span class="service-icon" aria-hidden="true">' + service.icon + '</span><h3>' + service.title + "</h3><p>" + service.description + "</p></article>";
    }).join("");
  }

  function renderProcess() {
    document.getElementById("processGrid").innerHTML = translations[language].processSteps.map(function (step, index) {
      return '<article class="process-card reveal-target"><span class="process-step">' + String(index + 1).padStart(2, "0") + '</span><h4>' + step.title + '</h4><p>' + step.description + "</p></article>";
    }).join("");
  }

  function renderMarquee() {
    const technologies = Array.from(new Set(data.skills.reduce(function (all, skill) { return all.concat(skill.items); }, [])));
    const group = '<div class="marquee-group">' + technologies.map(function (technology) { return '<span class="marquee-item">' + technology + "</span>"; }).join("") + "</div>";
    document.querySelector(".tech-marquee").setAttribute("aria-label", translations[language].marqueeAria);
    document.getElementById("techMarquee").innerHTML = group + group;
  }

  function renderResumeLinks() {
    document.querySelectorAll(".resume-link").forEach(function (link) {
      fetch(link.href, { method: "HEAD" }).then(function (response) {
        link.hidden = !response.ok;
      }).catch(function () {
        link.hidden = true;
      });
    });
  }

  function observeRevealElements() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    if (!revealObserver) {
      root.classList.add("reveal-enabled");
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    document.querySelectorAll(".reveal-target:not(.is-visible)").forEach(function (element) {
      revealObserver.observe(element);
    });
  }

  function updateThemeLabel() {
    const isDark = root.dataset.theme === "dark";
    const label = language === "pt" ? (isDark ? "Ativar tema claro" : "Ativar tema escuro") : (isDark ? "Switch to light theme" : "Switch to dark theme");
    document.querySelector(".theme-toggle").setAttribute("aria-label", label);
    document.querySelector(".theme-toggle").setAttribute("aria-pressed", String(isDark));
  }

  function render() {
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const value = translations[language][element.dataset.i18n];
      if (value) element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
      element.setAttribute("aria-label", translations[language][element.dataset.i18nAriaLabel]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
      element.alt = translations[language][element.dataset.i18nAlt];
    });
    root.lang = language === "pt" ? "pt-BR" : "en";
    document.querySelector(".main-nav").setAttribute("aria-label", translations[language].navAria);
    navToggle.setAttribute("aria-label", nav.classList.contains("is-open") ? translations[language].navToggleClose : translations[language].navToggleOpen);
    document.querySelector(".language-toggle").textContent = language === "pt" ? "EN" : "PT";
    document.querySelector(".language-toggle").setAttribute("aria-label", language === "pt" ? "Mudar idioma para inglês" : "Change language to Portuguese");
    document.querySelector('meta[name="description"]').content = translations[language].pageDescription;
    document.title = language === "pt" ? "Luis Miguel Gomes Oliveira | Desenvolvedor Full Stack" : "Luis Miguel Gomes Oliveira | Full Stack Developer";
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = translations[language].pageDescription;
    document.querySelector('meta[property="og:locale"]').content = language === "pt" ? "pt_BR" : "en_US";
    document.querySelector('meta[property="og:image:alt"]').content = translations[language].photoAlt;
    document.querySelector('meta[name="twitter:image:alt"]').content = translations[language].photoAlt;
    document.getElementById("supportLink").href = "mailto:luismiguel.enginner@gmail.com?subject=" + encodeURIComponent(translations[language].supportSubject);
    updateThemeLabel();
    renderSkills();
    renderExperience();
    renderFilters();
    renderProjects();
    renderEducation();
    renderServices();
    renderProcess();
    renderMarquee();
    observeRevealElements();
  }

  document.querySelector(".language-toggle").addEventListener("click", function () {
    language = language === "pt" ? "en" : "pt";
    localStorage.setItem("portfolio-language", language);
    render();
  });
  document.querySelector(".theme-toggle").addEventListener("click", function () {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("portfolio-theme", root.dataset.theme);
    updateThemeLabel();
  });
  navToggle.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? translations[language].navToggleClose : translations[language].navToggleOpen);
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", translations[language].navToggleOpen);
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", translations[language].navToggleOpen);
      navToggle.focus();
    }
  });

  root.dataset.theme = localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light";
  render();
  renderResumeLinks();
}());
