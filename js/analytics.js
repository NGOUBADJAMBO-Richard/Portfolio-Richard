/**
 * Bandeau cookies et Google Analytics 4 (charge uniquement apres accord).
 *
 * A CONFIGURER : remplacer GA_MEASUREMENT_ID par l'identifiant de flux
 * (Admin GA4 > Flux de donnees > ID de mesure, format "G-XXXXXXXXXX").
 * Tant que la valeur reste le modele, aucun script Google n'est charge,
 * meme si le visiteur accepte.
 *
 * - Le bandeau s'affiche au premier passage : Accepter, Refuser (meme poids
 *   visuel) et Personnaliser.
 * - Le choix est memorise dans localStorage (aucun cookie depose par le
 *   site lui-meme) et se modifie via tout element [data-consent-open]
 *   (lien "Gerer les cookies" du pied de page) ou [data-consent-reset].
 * - Evenements suivis apres accord : clics WhatsApp, appel, e-mail et envoi
 *   du formulaire de contact (generate_lead).
 */
(() => {
  "use strict";

  const GA_MEASUREMENT_ID = "G-XXXXXXXXXX";
  const KEY = "portfolio-richard:consent";
  const configured = /^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID) && !/^G-X+$/.test(GA_MEASUREMENT_ID);
  const en = () => document.documentElement.lang === "en";

  const read = () => {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  };
  const write = (v) => {
    try {
      localStorage.setItem(KEY, v);
    } catch {
      /* stockage indisponible (navigation privee) : le bandeau reviendra */
    }
  };

  let loaded = false;
  function load() {
    if (loaded || !configured) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(s);
  }

  function track(name, params) {
    if (loaded && window.gtag) window.gtag("event", name, params);
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const h = a.getAttribute("href");
    if (h.startsWith("https://wa.me")) track("contact_whatsapp", { link_url: h.split("?")[0] });
    else if (h.startsWith("tel:")) track("contact_phone");
    else if (h.startsWith("mailto:")) track("contact_email");
  });
  document.addEventListener("submit", () => track("generate_lead", { method: "form" }), true);

  function close() {
    document.querySelector(".consent")?.remove();
  }

  function decide(granted) {
    write(granted ? "granted" : "denied");
    if (granted) load();
    // Un refus apres un accord ne peut pas decharger gtag deja execute :
    // on recharge la page pour repartir sans script Google.
    else if (loaded) location.reload();
    close();
  }

  function showBanner() {
    if (document.querySelector(".consent")) return;
    const E = en();
    const box = document.createElement("div");
    box.className = "consent";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", E ? "Cookie preferences" : "Préférences cookies");
    // Contenu statique uniquement (aucune donnee externe).
    box.innerHTML = `
      <p class="consent-title">${E ? "Cookies and audience" : "Cookies et mesure d’audience"}</p>
      <p>${E
        ? "This site only stores your display preferences on your device. With your consent, it would also measure its audience with Google Analytics."
        : "Ce site enregistre seulement vos préférences d’affichage sur votre appareil. Avec votre accord, il mesure aussi son audience avec Google Analytics."}
        <a class="text-link" href="confidentialite#cookies">${E ? "Learn more" : "En savoir plus"}</a></p>
      <div class="consent-panel" id="consentPanel" hidden>
        <label class="consent-option"><input type="checkbox" checked disabled/> <span>${E ? "Display preferences (theme, language): always on, stay on your device" : "Préférences d’affichage (thème, langue) : toujours actives, restent sur votre appareil"}</span></label>
        <label class="consent-option"><input type="checkbox" id="consentAudience"/> <span>${E ? "Audience measurement (Google Analytics 4, anonymised IP)" : "Mesure d’audience (Google Analytics 4, IP anonymisée)"}</span></label>
      </div>
      <div class="consent-actions">
        <button type="button" class="btn-secondary btn-sm" data-c="custom" aria-expanded="false" aria-controls="consentPanel">${E ? "Customise" : "Personnaliser"}</button>
        <button type="button" class="btn-primary btn-sm" data-c="no">${E ? "Decline" : "Refuser"}</button>
        <button type="button" class="btn-primary btn-sm" data-c="yes">${E ? "Accept" : "Accepter"}</button>
      </div>`;
    const audience = box.querySelector("#consentAudience");
    audience.checked = read() === "granted";
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-c]");
      if (!b) return;
      const c = b.dataset.c;
      if (c === "yes") return decide(true);
      if (c === "no") return decide(false);
      if (c === "save") return decide(audience.checked);
      // Personnaliser : ouvre le detail, le bouton devient "Enregistrer".
      box.querySelector("#consentPanel").hidden = false;
      b.dataset.c = "save";
      b.setAttribute("aria-expanded", "true");
      b.textContent = en() ? "Save my choice" : "Enregistrer mon choix";
      audience.focus();
    });
    document.body.appendChild(box);
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-consent-open], [data-consent-reset]");
    if (!t) return;
    e.preventDefault();
    close();
    showBanner();
    document.querySelector(".consent [data-c='custom']")?.focus();
  });

  const choice = read();
  if (choice === "granted") load();
  // Apres le chargement des polices : sinon le texte du bandeau se recompose
  // sous les yeux du visiteur (decalage de mise en page mesure : CLS 0,10).
  else if (choice !== "denied") {
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, 3000))]).then(() => setTimeout(showBanner, 600));
  }
})();
