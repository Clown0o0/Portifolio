document.addEventListener('DOMContentLoaded', () => {

    const root = document.documentElement;
    const skillsContainer = document.getElementById("skills-container");
    const addBtn = document.getElementById("add-skill-btn");
    const langToggle = document.getElementById("lang-toggle");

    // ───────────────────────────────────────────────
    //  URL base da API  (ajuste se o servidor mudar de porta)
    // ───────────────────────────────────────────────
    const API = 'http://localhost:3000/api';

    // ───────────────────────────────────────────────
    //  Traduções
    // ───────────────────────────────────────────────
    const translations = {
        pt: {
            title_main:               "Rodolfo — Portfólio",
            meta_description:         "Portfólio profissional de desenvolvedor — projetos, competências e contato.",
            nav_menu:                 "Rodolfo F. Venâncio",
            nav_sobre:                "Sobre",
            nav_formacao:             "Formação",
            nav_cursos:               "Cursos",
            nav_competencias:         "Competências",
            nav_projetos:             "Projetos",
            nav_docs:                 "Contato",
            hero_greeting:            "Olá — eu sou",
            hero_lead:                "Desenvolvedor Full-Stack",
            hero_lead_2:              "Java · Spring Boot · Node.js · React",
            hero_lead_3:              "Estudante na FATEC São José dos Campos, com experiência em projetos ágeis com parceiros reais.",
            hero_cta:                 "Ver Projetos",
            hero_cv:                  "Baixar Currículo",
            profile_role:             "Desenvolvedor de Software",
            profile_location:         "São José dos Campos, SP — Brasil",
            profile_whatsapp:         "📱 WhatsApp disponível",
            social_email:             "E-mail",
            social_github:            "GitHub",
            social_linkedin:          "LinkedIn",
            social_whatsapp:          "💬 WhatsApp",
            section_about:            "Sobre",
            about_text:               "Sou um desenvolvedor focado em entregar soluções práticas, eficientes e de alto desempenho. Domino tecnologias modernas e valorizo boas práticas, arquitetura limpa e experiência do usuário. Estou cursando Desenvolvimento de Sistemas na FATEC de São José dos Campos, onde aprimoro continuamente minhas habilidades técnicas e interpessoais.",
            section_formacao:         "Formação Acadêmica",
            formacao_curso_title:     "Desenvolvimento de Sistemas",
            formacao_tipo:            "Tecnólogo",
            formacao_tecnico_title:   "Curso Técnico em Informática",
            formacao_tecnico_tipo:    "Curso Técnico",
            formacao_tecnico_inst:    "Universidade do Vale do Paraíba — São José dos Campos",
            formacao_inst:            "FATEC — Faculdade de Tecnologia de São José dos Campos",
            formacao_periodo:         "2025 – em andamento",
            formacao_ensino_title:    "Ensino Médio",
            formacao_ensino_tipo:     "Concluído",
            formacao_ensino_inst:     "Brasil",
            formacao_ensino_periodo:  "Concluído em 2024",
            section_cursos:           "Cursos Complementares e Certificações",
            cursos_subtitle:          "Formações adicionais relevantes para a área.",
            curso_scrum_title:        "SCRUM — Metodologia Ágil",
            curso_scrum_inst:         "Escola de Inovadores INOVA CPS",
            curso_ingles_title:       "Inglês Avançado — C1",
            curso_ingles_inst:        "Certificado pelo Duolingo English Test.",
            curso_ingles_exp:         "Vivência internacional nos Estados Unidos, com comunicação fluente com falantes nativos.",
            curso_alemao_title:       "Alemão",
            curso_alemao_inst:        "Curso iniciado, não concluído.",
            section_skills:           "Competências",
            skills_tech_title:        "Técnicas",
            skills_soft_title:        "Interpessoais",
            soft_trabalho_equipe:     "Trabalho em Equipe e Scrum",
            soft_trabalho_equipe_desc:"Atuei como Scrum Master e Product Owner em projetos acadêmicos, conduzindo rituais, backlog, sprints e o padrão de commits da equipe.",
            soft_comunicacao:         "Comunicação",
            soft_comunicacao_desc:    "Português nativo e inglês C1; documento o que desenvolvo e apresento os resultados das entregas.",
            soft_aprendizado:         "Aprendizado Autônomo",
            soft_aprendizado_desc:    "Estudo por conta própria segurança da informação, arquitetura e apps mobile, e pratico em projetos próprios, como um site de lógica com Python e um app de estoque para a doceria da família.",
            soft_resolucao:           "Resolução de Problemas",
            soft_resolucao_desc:      "Faço diagnóstico técnico e depuração até achar a causa, e pratico algoritmos como programação dinâmica e consultas SQL.",
            soft_organizacao:         "Organização e Responsabilidade",
            soft_organizacao_desc:    "Concilio a faculdade pela manhã com estágio na área de tecnologia à tarde.",
            soft_analitica:           "Visão Analítica",
            soft_analitica_desc:      "Valido dados e cálculos por conta própria antes de tirar uma conclusão.",
            section_projects:         "Projetos em destaque",
            filter_all:               "Todos",
            section_links:            "Contato e Currículo",
            links_subtitle:           "Onde me encontrar e meu currículo completo.",
            link_github_desc:         "Repositórios e projetos open source.",
            link_linkedin_desc:       "Perfil profissional e experiências.",
            link_email_desc:          "Entre em contato diretamente.",
            link_whatsapp_desc:       "Envie uma mensagem pelo WhatsApp.",
            section_docs:             "Currículo e Documentos",
            docs_subtitle:            "Acesse meus documentos profissionais.",
            doc_cv_title:             "Currículo (PDF)",
            doc_cv_desc:              "Experiência e formação completa.",
            doc_cv_cta:               "Baixar / Visualizar",
            doc_cert_title:           "Certificado SCRUM",
            doc_cert_desc:            "Certificação pela Escola de Inovadores INOVA CPS. (40h)",
            proj_title_page:          "Projetos — Rodolfo",
            proj_title:               "Projetos detalhados",
            proj_banana_h3:           "Site da Banana — Demo hospedada no Vercel",
            proj_banana_desc_detail:  "Site institucional / demonstração hospedada em Vercel. Acesse o site completo clicando no botão abaixo.",
            proj_banana_cta:          "Abrir Demo",
            footer_copy:              "©",
            footer_text:              "RodolfoFerreira",
            proj_footer:              "Projetos",
            back_home:                "Voltar",
        },
        en: {
            title_main:               "Rodolfo — Portfolio",
            meta_description:         "Professional developer portfolio — projects, skills & contact.",
            nav_menu:                 "Rodolfo F. Venâncio",
            nav_sobre:                "About",
            nav_formacao:             "Education",
            nav_cursos:               "Courses",
            nav_competencias:         "Skills",
            nav_projetos:             "Projects",
            nav_docs:                 "Contact",
            hero_greeting:            "Hi — I'm",
            hero_lead:                "Full-Stack Developer",
            hero_lead_2:              "Java · Spring Boot · Node.js · React",
            hero_lead_3:              "Student at FATEC São José dos Campos, with experience in agile projects with real partners.",
            hero_cta:                 "View Projects",
            hero_cv:                  "Download Resume",
            profile_role:             "Software Developer",
            profile_location:         "São José dos Campos, SP — Brazil",
            profile_whatsapp:         "📱 WhatsApp available",
            social_email:             "Email",
            social_github:            "GitHub",
            social_linkedin:          "LinkedIn",
            social_whatsapp:          "💬 WhatsApp",
            section_about:            "About",
            about_text:               "I'm a developer focused on delivering practical, efficient, high-performance solutions. I master modern technologies and value clean code, good practices, and great user experience. I'm currently studying Systems Development at FATEC São José dos Campos.",
            section_formacao:         "Academic Background",
            formacao_curso_title:     "Systems Development",
            formacao_tipo:            "Technologist Degree",
            formacao_tecnico_title:   "IT Technical Course",
            formacao_tecnico_tipo:    "Technical Course",
            formacao_tecnico_inst:    "Universidade do Vale do Paraíba — São José dos Campos",
            formacao_inst:            "FATEC — Faculty of Technology of São José dos Campos",
            formacao_periodo:         "2025 – ongoing",
            formacao_ensino_title:    "High School",
            formacao_ensino_tipo:     "Completed",
            formacao_ensino_inst:     "Brazil",
            formacao_ensino_periodo:  "Completed in 2024",
            section_cursos:           "Complementary Courses & Certifications",
            cursos_subtitle:          "Additional training relevant to the field.",
            curso_scrum_title:        "SCRUM — Agile Methodology",
            curso_scrum_inst:         "Escola de Inovadores INOVA CPS",
            curso_ingles_title:       "Advanced English — C1",
            curso_ingles_inst:        "Certified by the Duolingo English Test.",
            curso_ingles_exp:         "International experience in the United States, communicating fluently with native speakers.",
            curso_alemao_title:       "German",
            curso_alemao_inst:        "Course started, not completed.",
            section_skills:           "Skills",
            skills_tech_title:        "Technical",
            skills_soft_title:        "Interpersonal",
            soft_trabalho_equipe:     "Teamwork and Scrum",
            soft_trabalho_equipe_desc:"Served as Scrum Master and Product Owner in academic projects, running ceremonies, backlog, sprints and the team's commit conventions.",
            soft_comunicacao:         "Communication",
            soft_comunicacao_desc:    "Native Portuguese and C1 English; I document what I build and present delivery results.",
            soft_aprendizado:         "Self-directed Learning",
            soft_aprendizado_desc:    "I study information security, architecture and mobile apps on my own, and practice through personal projects such as a Python logic website and an inventory app for my family's sweets shop.",
            soft_resolucao:           "Problem Solving",
            soft_resolucao_desc:      "I diagnose and debug down to the root cause, and practice algorithms such as dynamic programming and SQL queries.",
            soft_organizacao:         "Organization and Responsibility",
            soft_organizacao_desc:    "I balance college in the morning with a tech internship in the afternoon.",
            soft_analitica:           "Analytical Mindset",
            soft_analitica_desc:      "I validate data and calculations myself before drawing conclusions.",
            section_projects:         "Featured Projects",
            filter_all:               "All",
            section_links:            "Contact & Resume",
            links_subtitle:           "Where to find me, plus my full resume.",
            link_github_desc:         "Repositories and open source projects.",
            link_linkedin_desc:       "Professional profile and experience.",
            link_email_desc:          "Get in touch directly.",
            link_whatsapp_desc:       "Send me a message on WhatsApp.",
            section_docs:             "Resume & Certificates",
            docs_subtitle:            "Access my professional documents.",
            doc_cv_title:             "Resume (PDF)",
            doc_cv_desc:              "Full experience and education.",
            doc_cv_cta:               "Download / View",
            doc_cert_title:           "SCRUM Certificate",
            doc_cert_desc:            "Certification by Escola de Inovadores INOVA CPS. (40h)",
            proj_title_page:          "Projects — Rodolfo",
            proj_title:               "Detailed Projects",
            proj_banana_h3:           "Banana Website — Hosted Demo on Vercel",
            proj_banana_desc_detail:  "Institutional/demo website hosted on Vercel. Click the button below to open it.",
            proj_banana_cta:          "Open Demo",
            footer_copy:              "©",
            footer_text:              "RodolfoFerreira",
            proj_footer:              "Projects",
            back_home:                "Back",
        }
    };

    function setLanguage(lang) {
        document.documentElement.setAttribute("data-lang", lang);
        document.body.setAttribute("data-lang", lang);
        localStorage.setItem("preferredLang", lang);
        document.querySelectorAll("[data-translate-key]").forEach(el => {
            const key = el.getAttribute("data-translate-key");
            if (translations[lang] && translations[lang][key]) {
                if (el.tagName === "TITLE") {
                    document.title = translations[lang][key];
                } else if (el.tagName === "META") {
                    el.setAttribute("content", translations[lang][key]);
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });
    }

    const savedLang = localStorage.getItem("preferredLang") || "pt";
    setLanguage(savedLang);

    if (langToggle) {
        langToggle.addEventListener("click", () => {
            const current = document.body.getAttribute("data-lang") || "pt";
            setLanguage(current === "pt" ? "en" : "pt");
        });
    }

    const langToggle2 = document.getElementById("lang-toggle-2");
    if (langToggle2) {
        langToggle2.addEventListener("click", () => {
            const current = document.body.getAttribute("data-lang") || "pt";
            setLanguage(current === "pt" ? "en" : "pt");
        });
    }

    // ═══════════════════════════════════════════════════════════
    //  COMPETÊNCIAS TÉCNICAS — dados locais (sem servidor)
    // ═══════════════════════════════════════════════════════════

    let skillsData = [
        { id: 1, title: "Back-end",                  items: "Java · Spring Boot · Maven · JDBC · Node.js · Express · Fastify · TypeScript · Python · Flask · REST APIs" },
        { id: 2, title: "Front-end",                 items: "HTML · CSS · JavaScript · TypeScript · React · Next.js · SvelteKit" },
        { id: 3, title: "Bancos de Dados",           items: "PostgreSQL · MySQL · SQLite · Supabase · SQL · Modelagem relacional e não relacional · TypeORM · Prisma" },
        { id: 4, title: "Arquitetura e Qualidade",   items: "Microsserviços · Padrões de projeto (Strategy, Template Method, Observer, Visitor) · Testes unitários e de integração · Clean Code" },
        { id: 5, title: "Ferramentas e DevOps",      items: "Git · GitHub · Docker · Postman · Figma · Jira · Vercel · VS Code · Capacitor (apps Android)" },
        { id: 6, title: "Segurança da Informação",   items: "Tríade CIA · LGPD · Defesa contra malware · Em aprofundamento" },
        { id: 7, title: "Metodologias",              items: "Scrum · Agile · Scrum Master e Product Owner em projetos acadêmicos" },
        { id: 8, title: "Idiomas",                   items: "Português (nativo) · Inglês avançado (C1) · Alemão (curso iniciado)" }
    ];
    let nextSkillId = 9;

    function fetchAndRenderSkills() {
        renderSkills(skillsData);
    }

    function renderSkills(skills) {
        if (!skillsContainer) return;
        skillsContainer.innerHTML = "";

        skills.forEach(skill => {
            const card = document.createElement("div");
            card.className = "skill";

            const title = document.createElement("h4");
            title.textContent = skill.title;

            const text = document.createElement("div");
            text.className = "chip-row";
            skill.items.split(" · ").forEach(item => {
                const chip = document.createElement("span");
                chip.className = "chip";
                chip.textContent = item;
                text.appendChild(chip);
            });

            card.appendChild(title);
            card.appendChild(text);
            skillsContainer.appendChild(card);
        });
    }

    /**
     * Botão "+ Adicionar Competência" — funciona sem servidor
     */
    if (addBtn) {
        addBtn.onclick = () => {
            const title = prompt("Nome da competência (ex: DevOps)");
            if (!title) return;
            const items = prompt("Tecnologias / descrição (ex: Docker, Kubernetes, CI/CD)");
            if (!items) return;
            skillsData.push({ id: nextSkillId++, title, items });
            fetchAndRenderSkills();
        };
    }

    // ═══════════════════════════════════════════════════════════
    //  PROJETOS (dados hardcoded — podem ser migrados igual às skills)
    // ═══════════════════════════════════════════════════════════
    const projectsData = [
        {
            title: "Banana Website",
            description: "Site institucional / demonstração hospedado no Vercel. Criado para praticar HTML e CSS com deploy automatizado e integração contínua.",
            category: "web",
            tech: "HTML · CSS · Vercel",
            image: "assets/site_da_banana_placeholder.png.png",
            links: [
                { text: "Abrir Site", href: "https://site-da-banana-qk1g.vercel.app", className: "btn small" }
            ]
        },
        {
            title: "API de Processamento — Censo SJC",
            description: "Pipeline ETL que coleta, processa e expõe dados do censo de São José dos Campos por meio de uma API desenvolvida em Flask. Projeto do 1º semestre da FATEC.",
            category: "api",
            tech: "Python · Flask · ETL",
            image: "assets/sjc_ponto_turistico.png",
            links: [
                { text: "Abrir Projeto", href: "https://github.com/FATCK06/ProjectAPI_FirstSemester", className: "btn small" }
            ]
        },
        {
            title: "API — 2º Semestre FATEC",
            description: "Projeto integrador do 2º semestre da FATEC, desenvolvido em equipe aplicando metodologia ágil (SCRUM). Solução completa com foco em boas práticas de desenvolvimento e entrega contínua. Atuei como SCRUM MASTER, e parte/desenvolvedor, no projeto de 'Gerenciamento de arquivos' para a empresa Akaer",
            category: "api",
            tech: "GitHub · SCRUM · Trabalho em Equipe",
            image: "assets/API2.png",
            links: [
                { text: "Ver no GitHub", href: "https://github.com/FATCK06/ProjectAPI_SecondSemester", className: "btn small" }
            ]
        },
        {
            title: "API — 3º Semestre FATEC 'Controle Simplificado dos Motoristas Agregados'",
            description: "Projeto integrador da equipe RubyFox com o parceiro acadêmico Newelog: sistema para acompanhar viagens, disponibilidade e rentabilidade de motoristas agregados. Back-end em serviços Spring Boot com API Gateway e front em React + TypeScript, em Scrum com 3 sprints (set–nov/2026). Desenvolvi o endpoint de importação de planilhas de manifestos e os indicadores de meses anteriores para a comparação mensal do motorista.",
            category: "api",
            tech: "Java · Spring Boot · Maven · PostgreSQL · Supabase · React · TypeScript · Git/GitHub · Figma · Jira",
            image: "assets/thirdsemester-home.png",
            alt: "Tela de login do sistema Controle Simplificado dos Motoristas Agregados, com ilustração de caminhão Newe",
            links: [
                { text: "Ver no GitHub", href: "https://github.com/FATCK06/ProjectAPI_ThirdSemester", className: "btn small" }
            ]
        },
        {
            title: "AV3 — 2º Semestre FATEC 'Projeto Aerocode'",
            description: "Sistema AeroCode para gestão de aeronaves, peças, etapas de produção, testes e funcionários, com geração de relatórios. Front-end em Next.js/React consumindo uma API REST em Express + TypeScript com Prisma e MySQL. Projeto da disciplina de Técnicas de Programação.",
            category: "web",
            tech: "Next.js · React · JavaScript · Node.js · Express · TypeScript · Prisma · MySQL",
            image: "assets/av3-home.png",
            alt: "Tela inicial de login do sistema AeroCode, com logotipo de avião",
            links: [
                { text: "Ver no GitHub", href: "https://github.com/Clown0o0/AV3", className: "btn small" }
            ]
        }
    ];

    function renderProjects(filter = "all") {
        const container = document.getElementById("projects-container");
        if (!container) return;
        container.innerHTML = "";

        projectsData.forEach(project => {
            if (filter !== "all" && project.category !== filter) return;

            const article = document.createElement("article");
            article.className = "project-card";

            const img = document.createElement("img");
            img.src = project.image;
            img.alt = project.alt || project.title;
            img.loading = "lazy";

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.className = "project-desc";
            description.textContent = project.description;

            const tech = document.createElement("div");
            tech.className = "chip-row";
            project.tech.split(" · ").forEach(item => {
                const chip = document.createElement("span");
                chip.className = "chip";
                chip.textContent = item;
                tech.appendChild(chip);
            });

            const actions = document.createElement("div");
            actions.className = "project-actions";

            project.links.forEach(link => {
                const a = document.createElement("a");
                a.className = link.className;
                a.href = link.href;
                a.target = "_blank";
                a.rel = "noopener";
                a.textContent = link.text;
                actions.appendChild(a);
            });

            article.appendChild(img);
            article.appendChild(title);
            article.appendChild(description);
            article.appendChild(tech);
            article.appendChild(actions);
            container.appendChild(article);
        });
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.getAttribute('data-filter'));
        });
    });

    // ───────────────────────────────────────────────
    //  Footer — ano
    // ───────────────────────────────────────────────
    document.querySelectorAll('#year, #year-2').forEach(el => {
        el.textContent = new Date().getFullYear();
    });

    // ───────────────────────────────────────────────
    //  Menu mobile
    // ───────────────────────────────────────────────
    document.getElementById('nav-toggle')?.addEventListener('click', () => {
        document.getElementById('main-nav')?.classList.toggle('open');
    });
    document.getElementById('nav-toggle-2')?.addEventListener('click', () => {
        document.getElementById('main-nav-2')?.classList.toggle('open');
    });

    // ───────────────────────────────────────────────
    //  Tema claro / escuro
    // ───────────────────────────────────────────────
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) root.setAttribute('data-theme', savedTheme);

    document.querySelectorAll('.theme-toggle').forEach(toggle => {
        toggle.textContent = root.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
        toggle.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            document.querySelectorAll('.theme-toggle').forEach(t => {
                t.textContent = next === 'dark' ? '☀️' : '🌙';
            });
        });
    });

    // ───────────────────────────────────────────────
    //  Inicializa
    // ───────────────────────────────────────────────
    fetchAndRenderSkills();
    renderProjects("all");

});