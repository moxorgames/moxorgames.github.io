const translations = {
  en: {
    pageTitle: "Moxor Games — Channel Shift",
    skip: "Skip to content",
    homeLabel: "Moxor Games home",
    navLabel: "Primary navigation",
    mobileNavLabel: "Mobile navigation",
    footerNavLabel: "Footer navigation",
    languageLabel: "Language",
    socialLabel: "Social media",
    catalogueLabel: "Moxor Games catalogue",
    channelsLabel: "Game channels",
    channels: "Channels",
    navGames: "Games",
    navAbout: "About",
    navPress: "Press",
    navSupport: "Support",
    menuOpen: "Menu",
    menuClose: "Close",
    liveNow: "Live now",
    availableNow: "Available now",
    incoming: "Incoming transmission",
    archiveSignal: "Archive signal",
    flyTagline: "Master the cosmic currents.",
    flyDownloadLabel: "Download Fly-A-Wave",
    getItOn: "Get it on",
    downloadOn: "Download on the",
    gameDetails: "Game details",
    scrollToTune: "Scroll to change channel",
    superCopy: "Choose a fighter. Every win moves them up the community ranking.",
    superDownloadLabel: "Super Brainrot Z downloads",
    ranking: "Community ranking",
    deadCopy: "Run, dodge the horde and collect the loot.",
    comingSoon: "Coming soon",
    logicAlt: "Two investigators studying a safe in Logic Solving",
    logicCopy: "Crack the code and open the safe.",
    archived: "Archived",
    viewArchive: "View archive",
    aboutTitle: "A solo indie studio behind every signal.",
    avatarLabel: "Creator illustration placeholder",
    avatarPending: "Creator illustration, 1600 × 1600",
    aboutLead: "Moxor Games is my solo indie studio, based in Tigre, Buenos Aires, Argentina.",
    aboutBody: "I create approachable games with a clear hook, expressive worlds and enough personality to stay with you after a short session.",
    pressTitle: "Press & media",
    pressCopy: "Verified facts, logos, screenshots and videos for every game.",
    pressPending: "Press kit in progress",
    contactTitle: "Contact",
    contactCopy: "For support, press and studio enquiries.",
    privacy: "Privacy",
    prototypeLabel: "Channel Shift concept · review build"
  },
  es: {
    pageTitle: "Moxor Games — Channel Shift",
    skip: "Saltar al contenido",
    homeLabel: "Inicio de Moxor Games",
    navLabel: "Navegación principal",
    mobileNavLabel: "Navegación móvil",
    footerNavLabel: "Navegación del pie",
    languageLabel: "Idioma",
    socialLabel: "Redes sociales",
    catalogueLabel: "Catálogo de Moxor Games",
    channelsLabel: "Canales de juegos",
    channels: "Canales",
    navGames: "Juegos",
    navAbout: "Acerca de",
    navPress: "Prensa",
    navSupport: "Soporte",
    menuOpen: "Menú",
    menuClose: "Cerrar",
    liveNow: "En vivo",
    availableNow: "Disponible ahora",
    incoming: "Transmisión entrante",
    archiveSignal: "Señal de archivo",
    flyTagline: "Domina las corrientes cósmicas.",
    flyDownloadLabel: "Descargar Fly-A-Wave",
    getItOn: "Disponible en",
    downloadOn: "Descargar en",
    gameDetails: "Detalles del juego",
    scrollToTune: "Desliza para cambiar de canal",
    superCopy: "Elige un luchador. Cada victoria lo hace subir en el ranking de la comunidad.",
    superDownloadLabel: "Descargas de Super Brainrot Z",
    ranking: "Ranking de la comunidad",
    deadCopy: "Corre, esquiva la horda y recoge el botín.",
    comingSoon: "Próximamente",
    logicAlt: "Dos investigadores estudian una caja fuerte en Logic Solving",
    logicCopy: "Descubre el código y abre la caja fuerte.",
    archived: "Archivado",
    viewArchive: "Ver archivo",
    aboutTitle: "Un estudio indie detrás de cada señal.",
    avatarLabel: "Placeholder de la ilustración del creador",
    avatarPending: "Ilustración del creador, 1600 × 1600",
    aboutLead: "Moxor Games es mi estudio indie, con base en Tigre, Buenos Aires, Argentina.",
    aboutBody: "Creo juegos accesibles con una idea clara, mundos expresivos y suficiente personalidad para acompañarte después de una partida corta.",
    pressTitle: "Prensa y medios",
    pressCopy: "Datos verificados, logos, capturas y videos de cada juego.",
    pressPending: "Kit de prensa en desarrollo",
    contactTitle: "Contacto",
    contactCopy: "Para soporte, prensa y consultas sobre el estudio.",
    privacy: "Privacidad",
    prototypeLabel: "Concepto Channel Shift · versión para revisión"
  }
};

const languageButtons = [...document.querySelectorAll("[data-language]")];
const menuButton = document.querySelector("[data-menu-button]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const channelScenes = [...document.querySelectorAll("[data-channel]")];
const channelLinks = [...document.querySelectorAll("[data-channel-link]")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeLanguage = "en";
let activeChannel = "fly";
let lastFocusedElement = null;
let tuningTimer = null;

function getStoredLanguage() {
  try {
    return localStorage.getItem("moxor-channel-language");
  } catch {
    return null;
  }
}

function storeLanguage(language) {
  try {
    localStorage.setItem("moxor-channel-language", language);
  } catch {
    // The prototype still works when storage is unavailable.
  }
}

function browserLanguage() {
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

function setLanguage(language, persist = true) {
  activeLanguage = translations[language] ? language : "en";
  const dictionary = translations[activeLanguage];

  document.documentElement.lang = activeLanguage;
  document.title = dictionary.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (dictionary[key]) element.setAttribute("aria-label", dictionary[key]);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const key = element.dataset.i18nAlt;
    if (dictionary[key]) element.setAttribute("alt", dictionary[key]);
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === activeLanguage));
  });

  if (menuButton) {
    const key = menuButton.getAttribute("aria-expanded") === "true" ? "menuClose" : "menuOpen";
    menuButton.querySelector("span").textContent = dictionary[key];
  }

  if (persist) storeLanguage(activeLanguage);
}

function setMenu(open) {
  if (!menuButton || !mobileNav) return;

  menuButton.setAttribute("aria-expanded", String(open));
  mobileNav.hidden = !open;
  document.body.classList.toggle("menu-open", open);
  menuButton.querySelector("span").textContent = translations[activeLanguage][open ? "menuClose" : "menuOpen"];

  if (open) {
    lastFocusedElement = document.activeElement;
    mobileNav.querySelector("a")?.focus();
  } else if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function setActiveChannel(channel, animate = true) {
  if (!channel || channel === activeChannel && animate) return;

  activeChannel = channel;
  channelLinks.forEach((link) => {
    if (link.dataset.channelLink === channel) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });

  if (!animate || reducedMotion.matches) return;
  const activeScene = channelScenes.find((scene) => scene.dataset.channel === channel);
  if (!activeScene) return;

  clearTimeout(tuningTimer);
  channelScenes.forEach((scene) => scene.classList.remove("is-tuning"));
  void activeScene.offsetWidth;
  activeScene.classList.add("is-tuning");
  tuningTimer = window.setTimeout(() => activeScene.classList.remove("is-tuning"), 340);
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

menuButton?.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

mobileNav?.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    setMenu(false);
  }

  if (event.key !== "Tab" || menuButton?.getAttribute("aria-expanded") !== "true") return;
  const focusable = [...mobileNav.querySelectorAll("a"), menuButton];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024 && menuButton?.getAttribute("aria-expanded") === "true") setMenu(false);
});

if ("IntersectionObserver" in window) {
  const visibleChannels = new Set();
  const channelObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const channel = entry.target.dataset.channel;
        if (entry.isIntersecting) visibleChannels.add(channel);
        else visibleChannels.delete(channel);
      });

      const nextChannel = channelScenes
        .map((scene) => scene.dataset.channel)
        .filter((channel) => visibleChannels.has(channel))
        .at(-1);

      if (nextChannel) setActiveChannel(nextChannel);
    },
    { threshold: 0.35 }
  );

  channelScenes.forEach((scene) => channelObserver.observe(scene));
}

document.querySelector("[data-current-year]").textContent = new Date().getFullYear();
setLanguage(getStoredLanguage() || browserLanguage(), false);
setActiveChannel("fly", false);
