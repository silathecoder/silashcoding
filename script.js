const translations = {
    en: {
        educationDescription: "B.Sc. Media Informatics – Hochschule Emden/Leer",
        webDevelopment: "WEB DEVELOPMENT",
        webApplication: "WEB APPLICATION",
        restaurantTitle: "Restaurant Website",
        trackerTitle: "Job Application Tracker",
        comingSoon: "COMING SOON...",
        loading: "LOADING...",
        startupTitle: "STARTUP: 3D PRINTING",
        submenuWeb: "WebDev - Restaurant Website",
        submenuApp: "Software - Job Application Tracker",
        submenuGame: "WebApp - GameHub",
        submenuStartup: "WebDev - Startup: 3D Printing",

        navHome: "Home",
        navAbout: "About",
        navCV: "CV",
        navProjects: "Projects",
        navContact: "Contact",

        welcome: "WELCOME TO MY PORTFOLIO",
        heroTitle: "Hi, I'm Sila.",
        heroSubtitle: "Media Informatics Student",
        heroDescription: "Interested in software development, web technologies and creative digital solutions.",
        explore: "Explore Projects",
        heroVisual: "Design meets Development",

        aboutTitle: "About Me",
        aboutDescription: "I'm studying Media Informatics at Hochschule Emden/Leer. I enjoy combining technology, design and creative problem-solving.",

        cvTitle: "My CV",
        education: "Education",
        skills: "Skills",

        projectsTitle: "Project Archive",
        restaurantDescription: "A website featuring a digital menu and content management.",
        trackerDescription: "A Python-based application management tool.",
        gamehubDescription: "A gaming platform with multiplayer lobbies and interactive features.",

        contactTitle: "Contact",
        contactDescription: "Interested in working together? Let's connect.",

        legal_notice: "Legal Notice",
        privacy_policy: "Privacy Policy",
        terms_of_use: "Terms of Use",
        disclaimer: "Disclaimer",
        website_credits: "Website Credits",
        footer_copyright: "© 2026 Silash Coding. All rights reserved."
    },

    de: {
        educationDescription: "B.Sc. Medieninformatik – Hochschule Emden/Leer",
        webDevelopment: "WEBENTWICKLUNG",
        webApplication: "WEBANWENDUNG",
        restaurantTitle: "Restaurant-Webseite",
        trackerTitle: "Bewerbungsverwaltung",
        comingSoon: "DEMNÄCHST...",
        loading: "IN ENTWICKLUNG...",
        startupTitle: "STARTUP: 3D-DRUCK",
        submenuWeb: "Webentwicklung - Restaurant-Webseite",
        submenuApp: "Software - Bewerbungsverwaltung",
        submenuGame: "Webanwendung - GameHub",
        submenuStartup: "Webentwicklung - Startup: 3D-Druck",

        navHome: "Startseite",
        navAbout: "Über mich",
        navCV: "Lebenslauf",
        navProjects: "Projekte",
        navContact: "Kontakt",

        welcome: "WILLKOMMEN IN MEINEM PORTFOLIO",
        heroTitle: "Hi, ich bin Sila.",
        heroSubtitle: "Medieninformatik-Studentin",
        heroDescription: "Ich interessiere mich für Softwareentwicklung, Webtechnologien und kreative digitale Lösungen.",
        explore: "Projekte entdecken",
        heroVisual: "Design trifft Entwicklung",

        aboutTitle: "Über mich",
        aboutDescription: "Ich studiere Medieninformatik an der Hochschule Emden/Leer und verbinde gerne Technologie, Design und kreatives Problemlösen.",

        cvTitle: "Mein Lebenslauf",
        education: "Ausbildung",
        skills: "Kenntnisse",

        projectsTitle: "Projektarchiv",
        restaurantDescription: "Eine Webseite mit digitaler Speisekarte und Content-Management-System.",
        trackerDescription: "Ein Python-basiertes Tool zur Verwaltung von Bewerbungen.",
        gamehubDescription: "Eine Gaming-Plattform mit Multiplayer-Lobbys und interaktiven Funktionen.",

        contactTitle: "Kontakt",
        contactDescription: "Interesse an einer Zusammenarbeit? Lass uns vernetzen.",

        legal_notice: "Impressum",
        privacy_policy: "Datenschutz",
        terms_of_use: "Nutzungsbedingungen",
        disclaimer: "Haftungsausschluss",
        website_credits: "Website-Credits",
        footer_copyright: "© 2026 Silash Coding. Alle Rechte vorbehalten."
    }
};

function setLanguage(lang) {
    if (!translations[lang]) return;

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        const translation = translations[lang][key];

        if (translation !== undefined) {
            element.textContent = translation;
        }
    });

    document.querySelectorAll(".lang-btn").forEach(button => {
        const selected = button.dataset.lang === lang;

        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    localStorage.setItem("preferredLanguage", lang);
}

document.querySelectorAll(".lang-btn").forEach(button => {
    button.addEventListener("click", () => {
        setLanguage(button.dataset.lang);
    });
});

const savedLanguage = localStorage.getItem("preferredLanguage");
setLanguage(translations[savedLanguage] ? savedLanguage : "en");

const themeSwitch = document.getElementById("theme-toggle");

const systemDark = window.matchMedia(
  "(prefers-color-scheme: dark)"
).matches;

const savedTheme = localStorage.getItem("theme");

const initialTheme = savedTheme
  ?? (systemDark ? "dark" : "light");

document.documentElement.dataset.theme = initialTheme;
themeSwitch.checked = initialTheme === "dark";

themeSwitch.addEventListener("change", () => {
  const theme = themeSwitch.checked ? "dark" : "light";

  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
});
