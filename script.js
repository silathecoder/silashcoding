
const translations = {
    en: {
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
        contactDescription: "Interested in working together? Let's connect."
    },

    de: {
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
        contactDescription: "Interesse an einer Zusammenarbeit? Lass uns vernetzen."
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
