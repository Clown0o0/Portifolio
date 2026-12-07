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
            formacao_inst:            "FATEC — Faculdade de Tecnologia de São José dos Campos",
            formacao_periodo:         "2025 – em andamento",
            formacao_ensino_title:    "Ensino Médio integrado ao Técnico em Informática",
            formacao_ensino_tipo:     "Concluído",
            formacao_ensino_inst:     "Universidade do Vale do Paraíba — São José dos Campos",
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
            proj_block_context:       "Contexto",
            proj_block_hard:          "Hard skills",
            proj_block_soft:          "Soft skills",
            section_links:            "Contato e Currículo",
            links_subtitle:           "Onde me encontrar e meu currículo completo.",
            link_github_desc:         "Repositórios e projetos open source.",
            link_github_cta:          "Acessar GitHub",
            link_linkedin_cta:        "Acessar LinkedIn",
            link_email_title:         "E-mail",
            link_email_cta:           "Enviar E-mail",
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
            hero_lead_3:              "Student at FATEC São José dos Campos, experienced in agile projects with industry partners.",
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
            about_text:               "I'm a developer focused on delivering practical, efficient solutions. I work with modern technologies and value good practices, clean architecture and user experience. I'm currently pursuing a technologist degree in Systems Development at FATEC São José dos Campos, where I keep improving my technical and interpersonal skills.",
            section_formacao:         "Education",
            formacao_curso_title:     "Systems Development",
            formacao_tipo:            "Technologist Degree",
            formacao_inst:            "FATEC São José dos Campos (Faculdade de Tecnologia)",
            formacao_periodo:         "2025 – ongoing",
            formacao_ensino_title:    "High School with Integrated IT Technical Course",
            formacao_ensino_tipo:     "Completed",
            formacao_ensino_inst:     "Universidade do Vale do Paraíba — São José dos Campos",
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
            skills_tech_title:        "Technical Skills",
            skills_soft_title:        "Soft Skills",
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
            proj_block_context:       "Context",
            proj_block_hard:          "Hard skills",
            proj_block_soft:          "Soft skills",
            section_links:            "Contact & Resume",
            links_subtitle:           "Where to find me, plus my full resume.",
            link_github_desc:         "Repositories and open source projects.",
            link_github_cta:          "Visit GitHub",
            link_linkedin_cta:        "Visit LinkedIn",
            link_email_title:         "Email",
            link_email_cta:           "Send Email",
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

    const tr = v => (v && typeof v === "object") ? (v[document.body.getAttribute("data-lang") || "pt"] || v.pt) : v;

    function setLanguage(lang) {
        document.documentElement.setAttribute("data-lang", lang);
        document.body.setAttribute("data-lang", lang);
        localStorage.setItem("preferredLang", lang);
        document.documentElement.setAttribute("lang", lang === "en" ? "en" : "pt-BR");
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
        document.dispatchEvent(new Event("langchange"));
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
        { id: 1, title: { pt: "Back-end", en: "Back-end" }, items: { pt: "Java · Spring Boot · Maven · JDBC · Node.js · Express · Fastify · TypeScript · Python · Flask · REST APIs", en: "Java · Spring Boot · Maven · JDBC · Node.js · Express · Fastify · TypeScript · Python · Flask · REST APIs" } },
        { id: 2, title: { pt: "Front-end", en: "Front-end" }, items: { pt: "HTML · CSS · JavaScript · TypeScript · React · Next.js · SvelteKit", en: "HTML · CSS · JavaScript · TypeScript · React · Next.js · SvelteKit" } },
        { id: 3, title: { pt: "Bancos de Dados", en: "Databases" }, items: { pt: "PostgreSQL · MySQL · SQLite · Supabase · SQL · Modelagem relacional e não relacional · TypeORM · Prisma", en: "PostgreSQL · MySQL · SQLite · Supabase · SQL · Relational and non-relational modeling · TypeORM · Prisma" } },
        { id: 4, title: { pt: "Arquitetura e Qualidade", en: "Architecture & Quality" }, items: { pt: "Microsserviços · Padrões de projeto (Strategy, Template Method, Observer, Visitor) · Testes unitários e de integração · Clean Code", en: "Microservices · Design patterns (Strategy, Template Method, Observer, Visitor) · Unit and integration testing · Clean Code" } },
        { id: 5, title: { pt: "Ferramentas e DevOps", en: "Tools & DevOps" }, items: { pt: "Git · GitHub · Docker · Postman · Figma · Jira · Vercel · VS Code · Capacitor (apps Android)", en: "Git · GitHub · Docker · Postman · Figma · Jira · Vercel · VS Code · Capacitor (Android apps)" } },
        { id: 6, title: { pt: "Segurança da Informação", en: "Information Security" }, items: { pt: "Tríade CIA · LGPD · Defesa contra malware · Em aprofundamento", en: "CIA triad · LGPD (Brazilian data protection law) · Malware defense · Ongoing study" } },
        { id: 7, title: { pt: "Metodologias", en: "Methodologies" }, items: { pt: "Scrum · Agile · Scrum Master e Product Owner em projetos acadêmicos", en: "Scrum · Agile · Scrum Master and Product Owner in academic projects" } },
        { id: 8, title: { pt: "Idiomas", en: "Languages" }, items: { pt: "Português (nativo) · Inglês avançado (C1) · Alemão (curso iniciado)", en: "Portuguese (native) · Advanced English (C1) · German (course started)" } }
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
            title.textContent = tr(skill.title);

            const text = document.createElement("div");
            text.className = "chip-row";
            tr(skill.items).split(" · ").forEach(item => {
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
            title: { pt: "Banana Website", en: "Banana Website" },
            description: { pt: "Site institucional / demonstração hospedado no Vercel. Criado para praticar HTML e CSS com deploy automatizado e integração contínua.", en: "Institutional/demo website hosted on Vercel, built to practice HTML and CSS with automated deployment and continuous integration." },
            context: { pt: "Projeto pessoal de estudo feito sozinho, fora da faculdade, para praticar a construção de um site do zero até a publicação.", en: "Personal study project built on my own, outside college, to practice building a website from scratch to publication." },
            hardSkills: { pt: "Estruturação de páginas em HTML, estilização e layout com CSS e publicação com deploy automático no Vercel a partir do GitHub.", en: "Structuring pages in HTML, styling and layout with CSS, and publishing with automatic deployment on Vercel from GitHub." },
            softSkills: { pt: "Aprendizado autônomo: pesquisei e resolvi sozinho cada etapa, da estrutura ao deploy.", en: "Self-directed learning: I researched and solved each step on my own, from structure to deployment." },
            category: "web",
            tech: "HTML · CSS · Vercel",
            image: "assets/site_da_banana_placeholder.png.png",
            links: [
                { text: { pt: "Abrir Site", en: "Open Site" }, href: "https://site-da-banana-qk1g.vercel.app", className: "btn small" }
            ]
        },
        {
            title: { pt: "API de Processamento — Censo SJC", en: "Data Processing API — SJC Census" },
            description: { pt: "Pipeline ETL que coleta, processa e expõe dados do censo de São José dos Campos por meio de uma API desenvolvida em Flask. Projeto do 1º semestre da FATEC.", en: "ETL pipeline that collects, processes and exposes census data for São José dos Campos through a Flask API. FATEC 1st-semester project." },
            context: { pt: "Projeto integrador do 1º semestre (ago–nov/2025), em equipe de 7 pessoas (RubyFox), com a Secretaria Municipal de Planejamento Urbano de São José dos Campos como cliente. A Secretaria recebia dados brutos do Censo 2022 em relatórios de papel e precisava de painéis online com filtros por região e faixa etária para responder população, vereadores e imprensa. Atuei como Product Owner durante as 3 sprints.", en: "1st-semester integrated project (Aug–Nov 2025), in a 7-person team (RubyFox), with the São José dos Campos Municipal Urban Planning Department as the client. The department received raw 2022 Census data in paper reports and needed online dashboards filtered by region and age group to answer citizens, council members and the press. I was the Product Owner throughout the 3 sprints." },
            hardSkills: { pt: "Escrita e priorização do backlog do produto e das sprints, definição de DoR e DoD, documentação técnica das sprints e manual do usuário, versionamento no Git/GitHub com commits ligados às tarefas (PAF-xx) e contato com tratamento de dados em Python (Pandas, Flask, Streamlit) e MySQL.", en: "Writing and prioritizing the product and sprint backlogs, defining DoR and DoD, sprint technical documentation and user manual, Git/GitHub versioning with commits linked to tasks (PAF-xx), and hands-on exposure to data processing in Python (Pandas, Flask, Streamlit) and MySQL." },
            softSkills: { pt: "Comunicação ao traduzir a necessidade da Secretaria em histórias de usuário claras para a equipe; priorização das entregas mais urgentes; liderança e organização no meu primeiro semestre de faculdade.", en: "Communication by turning the department's needs into clear user stories for the team; prioritizing the most urgent deliveries; leadership and organization in my first semester of college." },
            category: "api",
            tech: "Python · Flask · ETL",
            image: "assets/sjc_ponto_turistico.png",
            links: [
                { text: { pt: "Abrir Projeto", en: "Open Project" }, href: "https://github.com/FATCK06/ProjectAPI_FirstSemester", className: "btn small" }
            ]
        },
        {
            title: { pt: "API — 2º Semestre FATEC", en: "API — FATEC 2nd Semester" },
            description: { pt: "Projeto integrador do 2º semestre da FATEC, desenvolvido em equipe aplicando metodologia ágil (SCRUM). Solução completa com foco em boas práticas de desenvolvimento e entrega contínua. Atuei como SCRUM MASTER, e parte/desenvolvedor, no projeto de 'Gerenciamento de arquivos' para a empresa Akaer", en: "FATEC 2nd-semester integrated project, developed as a team using agile methodology (Scrum), focused on good development practices and continuous delivery. I served as Scrum Master and developer on the 'File Management' project for Akaer." },
            context: { pt: "Projeto integrador do 2º semestre (mar–mai/2026), desenvolvido em equipe para a empresa Akaer: uma plataforma web para centralizar, versionar e correlacionar normas aeronáuticas, com níveis de acesso e proteção contra cópia de documentos com direitos pagos. Atuei como Scrum Master nas 3 sprints.", en: "2nd-semester integrated project (Mar–May 2026), built as a team for the company Akaer: a web platform to centralize, version and correlate aeronautical standards, with access levels and copy protection for paid-license documents. I was the Scrum Master across the 3 sprints." },
            hardSkills: { pt: "Definição do fluxo de branches (GitFlow) e do padrão de commits da equipe, DoR e DoD, acompanhamento do backlog com estimativas por sprint e contato com a stack Next.js, React, Supabase e Tailwind.", en: "Defining the team's branch flow (GitFlow) and commit conventions, DoR and DoD, tracking the backlog with per-sprint estimates, and hands-on exposure to the Next.js, React, Supabase and Tailwind stack." },
            softSkills: { pt: "Facilitação das cerimônias Scrum, acompanhamento de prazos e remoção de impedimentos, e mediação da comunicação entre Product Owner e desenvolvedores.", en: "Facilitating Scrum ceremonies, tracking deadlines and removing blockers, and mediating communication between the Product Owner and developers." },
            category: "api",
            tech: { pt: "GitHub · SCRUM · Trabalho em Equipe", en: "GitHub · SCRUM · Teamwork" },
            image: "assets/API2.png",
            links: [
                { text: { pt: "Ver no GitHub", en: "View on GitHub" }, href: "https://github.com/FATCK06/ProjectAPI_SecondSemester", className: "btn small" }
            ]
        },
        {
            title: { pt: "API — 3º Semestre FATEC 'Controle Simplificado dos Motoristas Agregados'", en: "API — FATEC 3rd Semester: Owner-Operator Driver Management" },
            description: { pt: "Projeto integrador da equipe RubyFox com o parceiro acadêmico Newelog: sistema para acompanhar viagens, disponibilidade e rentabilidade de motoristas agregados. Back-end em serviços Spring Boot com API Gateway e front em React + TypeScript, em Scrum com 3 sprints (set–nov/2026). Desenvolvi o endpoint de importação de planilhas de manifestos e os indicadores de meses anteriores para a comparação mensal do motorista.", en: "Integrated project by team RubyFox with academic partner Newelog: a system to track trips, availability and profitability of owner-operator drivers. Back-end built as Spring Boot services behind an API Gateway, with a React + TypeScript front-end, developed in Scrum over 3 sprints (Sep–Nov 2026). I built the endpoint for importing manifest spreadsheets and the previous-month indicators used in each driver's monthly comparison." },
            context: { pt: "Projeto integrador do 3º semestre (set–nov/2026), equipe RubyFox com o parceiro Newelog. A empresa controlava viagens, disponibilidade e rentabilidade dos motoristas agregados por planilhas de manifestos. Atuei no time de desenvolvimento (front e back) ao mesmo tempo em que fazia estágio na área de tecnologia, conciliando faculdade de manhã e estágio à tarde.", en: "3rd-semester integrated project (Sep–Nov 2026), team RubyFox with partner Newelog. The company tracked owner-operator drivers' trips, availability and profitability through manifest spreadsheets. I worked on the development team (front and back) while doing a tech internship, balancing college in the morning and the internship in the afternoon." },
            hardSkills: { pt: "Back-end em Java/Spring Boot: endpoints de resumo da importação, série mensal e variação em relação ao mês anterior; limpeza e padronização dos dados da planilha, cálculo de indicadores e correção do erro 500 ao importar arquivos sem cabeçalho ou vazios; cálculo da situação e disponibilidade dos motoristas reaproveitando a tabela que já existia no Supabase (PostgreSQL), sem alterar o banco. Front-end em React + TypeScript: dashboard com ranking, filtro por utilização, seletor de período, gráfico de evolução, cards de variação mensal e tour guiado de primeiro acesso. Git com branches por tarefa, Pull Requests revisados e commits no padrão feat(#tarefa).", en: "Java/Spring Boot back-end: endpoints for the import summary, monthly series and month-over-month variation; cleaning and standardizing spreadsheet data, computing indicators and fixing the HTTP 500 error when importing files with no header or no data; computing driver status and availability by reusing the table that already existed in Supabase (PostgreSQL), without changing the database. React + TypeScript front-end: ranking dashboard, utilization filter, period selector, evolution chart, month-over-month cards and a first-access guided tour. Git with per-task branches, reviewed Pull Requests and feat(#task) commit conventions." },
            softSkills: { pt: "Gestão de tempo ao conciliar faculdade, estágio e projeto; adaptação às restrições do projeto (trabalhar sobre o banco existente sem alterá-lo); colaboração com revisão de código, já que cada Pull Request precisava da aprovação de dois colegas.", en: "Time management while balancing college, internship and the project; adapting to project constraints (building on the existing database without changing it); collaboration through code review, since each Pull Request needed approval from two teammates." },
            category: "api",
            tech: "Java · Spring Boot · Maven · PostgreSQL · Supabase · React · TypeScript · Git/GitHub · Figma · Jira",
            image: "assets/thirdsemester-home.png",
            alt: "Tela de login do sistema Controle Simplificado dos Motoristas Agregados, com ilustração de caminhão Newe",
            links: [
                { text: { pt: "Ver no GitHub", en: "View on GitHub" }, href: "https://github.com/FATCK06/ProjectAPI_ThirdSemester", className: "btn small" }
            ]
        },
        {
            title: { pt: "AV3 — 2º Semestre FATEC 'Projeto Aerocode'", en: "AV3 — FATEC 2nd Semester: Aerocode Project" },
            description: { pt: "Sistema AeroCode para gestão de aeronaves, peças, etapas de produção, testes e funcionários, com geração de relatórios. Front-end em Next.js/React consumindo uma API REST em Express + TypeScript com Prisma e MySQL. Projeto da disciplina de Técnicas de Programação.", en: "AeroCode system for managing aircraft, parts, production stages, tests and employees, with report generation. Next.js/React front-end consuming a REST API built with Express + TypeScript, Prisma and MySQL. Developed for the Programming Techniques course." },
            context: { pt: "Avaliação AV3 da disciplina de Técnicas de Programação (jun/2026), desenvolvida individualmente: um sistema completo de gestão de produção de aeronaves, entregue dentro do prazo da avaliação.", en: "AV3 assessment for the Programming Techniques course (Jun 2026), built individually: a complete aircraft production management system, delivered within the assessment deadline." },
            hardSkills: { pt: "Front-end em Next.js/React consumindo uma API REST em Express + TypeScript; modelagem e migrations com Prisma sobre MySQL, com seed de dados iniciais; autenticação de login validada no back-end; geração de relatórios.", en: "Next.js/React front-end consuming an Express + TypeScript REST API; modeling and migrations with Prisma on MySQL, with initial data seeding; login authentication validated on the back-end; report generation." },
            softSkills: { pt: "Autonomia para planejar e entregar sozinho um sistema full-stack, e comunicação técnica ao documentar no README o passo a passo de instalação, banco e execução.", en: "Autonomy to plan and deliver a full-stack system on my own, and technical communication by documenting installation, database setup and execution step by step in the README." },
            category: "web",
            tech: "Next.js · React · JavaScript · Node.js · Express · TypeScript · Prisma · MySQL",
            image: "assets/av3-home.png",
            alt: "Tela inicial de login do sistema AeroCode, com logotipo de avião",
            links: [
                { text: { pt: "Ver no GitHub", en: "View on GitHub" }, href: "https://github.com/Clown0o0/AV3", className: "btn small" }
            ]
        }
    ];

    let currentFilter = "all";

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
            img.alt = project.alt || tr(project.title);
            img.loading = "lazy";

            const title = document.createElement("h3");
            title.textContent = tr(project.title);

            const description = document.createElement("p");
            description.className = "project-desc";
            description.textContent = tr(project.description);

            const tech = document.createElement("div");
            tech.className = "chip-row";
            tr(project.tech).split(" · ").forEach(item => {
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
                a.textContent = tr(link.text);
                actions.appendChild(a);
            });

            article.appendChild(img);
            article.appendChild(title);
            article.appendChild(description);
            const lang = document.body.getAttribute("data-lang") || "pt";
            const labels = translations[lang] || translations.pt;
            [
                ["proj_block_context", project.context],
                ["proj_block_hard", project.hardSkills],
                ["proj_block_soft", project.softSkills]
            ].forEach(([key, value]) => {
                if (!value) return;
                const block = document.createElement("div");
                block.className = "project-block";
                const heading = document.createElement("h4");
                heading.textContent = labels[key] || translations.pt[key];
                const text = document.createElement("p");
                text.textContent = tr(value);
                block.appendChild(heading);
                block.appendChild(text);
                article.appendChild(block);
            });
            article.appendChild(tech);
            article.appendChild(actions);
            container.appendChild(article);
        });
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            renderProjects(currentFilter);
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
    renderProjects(currentFilter);
    document.addEventListener("langchange", () => {
        fetchAndRenderSkills();
        renderProjects(currentFilter);
    });

});