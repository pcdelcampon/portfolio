/**
 * Internationalization (i18n) Logic
 */

const translations = {
    es: {
        nav_home: "Inicio",
        nav_about: "Sobre mí",
        nav_projects: "Portafolio",
        nav_contact: "Contacto",
        project_back: "Volver al portafolio",
        project_repo_btn: "Ver en GitHub",
        project_prev: "Proyecto anterior",
        project_next: "Siguiente proyecto",
        project_discuss_cta: "¿Hablamos de un proyecto similar?",
        btn_view_project: "Ver proyecto",
        btn_cran_ref: "Referencia en CRAN",
        btn_paper_pdf: "Artículo (PDF)",

        hero_greeting: "HOLA, SOY PEDRO",
        hero_title_1: "Estadístico y Científico de Datos",
        hero_subtitle: "Estadístico y Científico de Datos que transforma información compleja en insights claros y accionables mediante visualización, modelado y narrativa basada en evidencia. Ayudo a entender personas, sistemas y retos reales para tomar mejores decisiones.",
        btn_case_studies: "Ver portafolio",
        btn_talk: "Contáctame",
        btn_linkedin: "<i class=\"fa-brands fa-linkedin\"></i> LinkedIn",

        about_title: "Sobre mí",
        about_p1: "Estadístico y Científico de Datos con más de 12 años de experiencia aprovechando grandes volúmenes de datos para generar insights claros y accionables que apoyan la toma de decisiones estratégicas.",
        about_p2: "Sólida experiencia en muestreo estadístico, análisis multivariado, machine learning, modelado predictivo, big data y visualización de datos, con dominio avanzado de herramientas analíticas modernas y la adaptabilidad para trabajar eficazmente en diversas industrias y entornos analíticos.",
        about_stack: "Habilidades",
        skill_cat_biz: "Negocio y Métricas",
        skill_cat_ml: "ML / Modelado",
        skill_cat_langs: "Lenguajes",
        skill_cat_ops: "Datos y Operaciones",
        skill_cat_viz: "Visualización y Geo",
        skill_cat_tools: "Herramientas",
        skill_langs: "Python, R, SQL, C, C++",
        skill_ml: "Modelado predictivo, Machine Learning, IA generativa para flujos analíticos",
        skill_multivariate: "Métodos estadísticos multivariados",
        skill_biz_interp: "Interpretación de problemas de negocio; Diseño y desarrollo de métricas",
        skill_survey_impact: "Diseño muestral y estimación para encuestas; Evaluación de impacto",
        skill_data_ops: "Flujos de trabajo y canalización de datos; Automatización de reportes",
        skill_cloud: "Azure Cloud, AWS, Docker",
        skill_spss: "SPSS, SAS y Stata",
        skill_story_viz: "Narrativa analítica; Visualización de datos",
        skill_bi: "Power BI, Google Data Studio",
        skill_geo: "QGIS, ArcGIS",
        skill_tools_ide: "VSCode, Positron, Colab, JupyterLab",
        skill_tools_office: "Microsoft Office, OpenOffice",

        projects_title: "Portafolio",
        proj_2_title: "Estadística y Viz: Anuario de Siniestralidad Vial (2017–2022)",
        proj_2_desc: "Indicadores y visualizaciones en R/ggplot2 para los anuarios 2017–2022 de Bogotá, habilitando acciones Vision Zero.",
        proj_cluster_title: "ClusterCarac: Descubre el perfil único de cada segmento",
        proj_cluster_desc: "Paquete en R que muestra qué define cada cluster o categoría; caracterización clara e interpretable.",
        proj_factoclass_title: "FactoClass: dejar que los datos revelen su propia estructura",
        proj_factoclass_desc: "Trabajo temprano en Estadística: combinación factorial + clustering (Ward/K-means) inspirado en Lebart, con guía de Campo Elías Pardo.",

        tag_road_safety: "Seguridad vial",
        tag_data_analysis: "Análisis de datos",
        tag_public_health: "Salud pública",
        tag_policy: "Política pública",
        tag_social_studies: "Estudios sociales",
        tag_market_research: "Investigación de mercado",
        tag_characterization: "Caracterización",
        tag_statistics: "Estadística",
        tag_multivariate: "Análisis Multivariado",
        tag_applied_stats: "Estadística Aplicada",

        footer_title: "¿Requieres entender mejor tus datos? Conversemos",
        footer_desc: "Estoy abierto a nuevas oportunidades en Estadística, Machine Learning, Ciencia de Datos y Visualización. Si quieres preguntar algo o simplemente saludar, estaré encantado de responder.",
        footer_cta: "¡Di hola!",
        footer_copy_email: "Copiar correo",
        footer_copied: "¡Copiado!",
        footer_copy: "© 2026 Pedro C. Del Campo · Ciencia de Datos y Estadística"
    },
    en: {
        nav_home: "Home",
        nav_about: "About Me",
        nav_projects: "Portfolio",
        nav_contact: "Contact",
        project_back: "Back to portfolio",
        project_repo_btn: "View on GitHub",
        project_prev: "Previous project",
        project_next: "Next project",
        project_discuss_cta: "Discuss a similar project",
        btn_view_project: "View Project",
        btn_cran_ref: "CRAN reference",
        btn_paper_pdf: "Paper (PDF)",

        hero_greeting: "HELLO, I'M PEDRO",
        hero_title_1: "Data Scientist & Statistician",
        hero_subtitle: "Data Scientist and Statistician who transforms complex data into clear, actionable insights through visualization, modeling, and evidence-based storytelling. I help organizations understand people, systems, and real-world challenges to make better decisions.",
        btn_case_studies: "View portfolio",
        btn_talk: "Contact me",
        btn_linkedin: "<i class=\"fa-brands fa-linkedin\"></i> LinkedIn",

        about_title: "About Me",
        about_p1: "Data Scientist and Statistician with 12+ years of experience leveraging large datasets to generate clear, actionable insights that support strategic decision-making.",
        about_p2: "Strong expertise in statistical sampling, multivariate analysis, machine learning, predictive modeling, big data, and data visualization, with advanced command of modern analytical tools and the adaptability to work effectively across industries and analytical environments.",
        about_stack: "Skills",
        skill_cat_biz: "Business & Metrics",
        skill_cat_ml: "ML / Modeling",
        skill_cat_langs: "Languages",
        skill_cat_ops: "Data & Ops",
        skill_cat_viz: "Visualization & Geo",
        skill_cat_tools: "Tools",
        skill_langs: "Python, R, SQL, C, C++",
        skill_ml: "Predictive Modeling, Machine Learning, Generative AI",
        skill_multivariate: "Multivariate Statistical Methods",
        skill_biz_interp: "Business Problem Interpretation; Metric Design & Development",
        skill_survey_impact: "Survey Sample Design & Estimation; Program Impact Evaluation",
        skill_data_ops: "Data Pipelines & Workflow; Automated Reporting Pipelines",
        skill_cloud: "Azure Cloud, AWS, Docker",
        skill_spss: "SPSS, SAS & Stata",
        skill_story_viz: "Analytical Storytelling; Data Visualization",
        skill_bi: "Power BI, Google Data Studio",
        skill_geo: "QGIS, ArcGIS",
        skill_tools_ide: "VSCode, Positron, Colab, JupyterLab",
        skill_tools_office: "Microsoft Office, OpenOffice",

        projects_title: "Portfolio",
        proj_2_title: "Data Science & Viz: Bogotá Road Casualty Yearbook (2017–2022)",
        proj_2_desc: "Designed indicators and ggplot2 visuals for Bogotá’s 2017–2022 road casualty yearbooks, enabling Vision Zero actions.",
        proj_cluster_title: "ClusterCarac: Uncover the unique profile of every data segment",
        proj_cluster_desc: "R package that surfaces what defines each cluster or category; clear, interpretable characterization workflow.",
        proj_factoclass_title: "FactoClass: letting data reveal their own structure",
        proj_factoclass_desc: "Early Statistics work: factorial + clustering pipeline (Ward/K-means) inspired by Lebart, guided by Campo Elías Pardo.",

        tag_road_safety: "Road Safety",
        tag_data_analysis: "Data Analysis",
        tag_public_health: "Public Health",
        tag_policy: "Policy",
        tag_social_studies: "Social Studies",
        tag_market_research: "Market Research",
        tag_characterization: "Characterization",
        tag_statistics: "Statistics",
        tag_multivariate: "Multivariate Analysis",
        tag_applied_stats: "Applied Statistics",

        footer_title: "Need insights from your data? Let’s talk",
        footer_desc: "I’m open to new opportunities in Statistics, Machine Learning, Data Science, and Visualization. If you’d like to ask something, or simply say hello, I’ll be happy to answer.",
        footer_cta: "Say hello!",
        footer_copy_email: "Copy email",
        footer_copied: "Copied!",
        footer_copy: "© 2026 Pedro C. Del Campo · Data Science & Statistics"
    }
};

let currentLang = 'en';

function getTranslation(key) {
    return (translations[currentLang] && translations[currentLang][key]) || '';
}
window.getTranslation = getTranslation;

function setLanguage(lang) {
    currentLang = translations[lang] ? lang : 'en';
    document.documentElement.lang = currentLang;

    // Update page <title> dynamically when localized titles are provided
    const titleEl = document.querySelector('title');
    if (titleEl) {
        const localizedTitle = titleEl.getAttribute(`data-title-${currentLang}`);
        if (localizedTitle) {
            document.title = localizedTitle;
        }
    }

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) {
            if (translations[currentLang][key].includes('<')) {
                element.innerHTML = translations[currentLang][key];
            } else {
                element.textContent = translations[currentLang][key];
            }
        }
    });

    // Update single-element localized images on demand (avoids downloading hidden language assets)
    document.querySelectorAll('img[data-src-en][data-src-es]').forEach(img => {
        const nextSrc = img.getAttribute(`data-src-${currentLang}`);
        const nextAlt = img.getAttribute(`data-alt-${currentLang}`);
        if (nextSrc && img.getAttribute('src') !== nextSrc) {
            img.setAttribute('src', nextSrc);
        }
        if (nextAlt) {
            img.setAttribute('alt', nextAlt);
        }
    });

    // Update Toggle Buttons visual state without stripping base button classes
    const btnEs = document.getElementById('btn-es');
    const btnEn = document.getElementById('btn-en');

    const applyLangBtnState = (btn, isActive) => {
        if (!btn) return;
        btn.classList.toggle('is-active', isActive);
        btn.classList.toggle('opacity-40', !isActive);
        btn.classList.toggle('hover:opacity-100', !isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    };

    applyLangBtnState(btnEs, currentLang === 'es');
    applyLangBtnState(btnEn, currentLang === 'en');

    // Toggle content blocks that are language-specific
    document.querySelectorAll('[data-lang]').forEach(element => {
        const targetLang = element.getAttribute('data-lang');
        if (targetLang === currentLang) {
            element.classList.remove('hidden');
        } else {
            element.classList.add('hidden');
        }
    });

    // Save preference
    localStorage.setItem('preferred_language', currentLang);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = window.__PREFERRED_LANG || localStorage.getItem('preferred_language');
    setLanguage(savedLang || 'en');

    const btnEs = document.getElementById('btn-es');
    const btnEn = document.getElementById('btn-en');

    if (btnEs) btnEs.addEventListener('click', () => setLanguage('es'));
    if (btnEn) btnEn.addEventListener('click', () => setLanguage('en'));
});
