
const LANGS = {
  en: {
    home: "Home",
    calculators: "Calculators",
    finance: "Finance",
    generators: "Generators",
    fun: "Fun",
    texttools: "Text Tools",
    developers: "Developers",
    search_placeholder: "Search 50+ tools...",
    footer_text: "© 2024 Tools Hub. All rights reserved."
  },
  es: {
    home: "Inicio",
    calculators: "Calculadoras",
    finance: "Finanzas",
    generators: "Generadores",
    fun: "Diversión",
    texttools: "Herramientas de Texto",
    developers: "Desarrolladores",
    search_placeholder: "Buscar 50+ herramientas...",
    footer_text: "© 2024 Hub de Herramientas. Todos los derechos reservados."
  }
};

let currentLang = localStorage.getItem("lang") || "en";

function translatePage() {
  const dict = LANGS[currentLang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerText = dict[key];
  });
  
  const search = document.getElementById("search");
  if (search) search.placeholder = dict.search_placeholder;
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  translatePage();
}

document.addEventListener("DOMContentLoaded", translatePage);
