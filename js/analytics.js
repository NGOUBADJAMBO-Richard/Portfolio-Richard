/**
 * Google Analytics 4, charge uniquement apres consentement.
 *
 * A CONFIGURER : remplacer GA_MEASUREMENT_ID par l'identifiant de flux
 * (Admin GA4 > Flux de donnees > ID de mesure, format "G-XXXXXXXXXX").
 * Tant que la valeur reste le modele ci-dessous, rien n'est charge et
 * aucun bandeau n'est affiche.
 *
 * Choix techniques :
 *  - gtag.js n'est telecharge qu'apres "Accepter" : zero cout reseau sinon
 *    (seuil de Doherty, connexions mobiles variables).
 *  - Le choix est memorise dans localStorage ; il se modifie depuis la page
 *    Politique de confidentialite (bouton data-consent-reset).
 *  - Evenements de conversion suivis : clics WhatsApp, appel, e-mail et
 *    envoi du formulaire de contact (generate_lead).
 */
(() => {
  "use strict";

  const GA_MEASUREMENT_ID = "G-XXXXXXXXXX";
  const KEY = "portfolio-richard:consent";
  const configured = /^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID) && !/^G-X+$/.test(GA_MEASUREMENT_ID);

  // Le bouton de reinitialisation fonctionne meme sans GA configure.
  document.querySelectorAll("[data-consent-reset]").forEach((b) =>
    b.addEventListener("click", () => {
      try {
        localStorage.removeItem(KEY);
      } catch {}
      b.textContent = document.documentElement.lang === "en" ? "Choice cleared" : "Choix effacé";
      if (configured) showBanner();
    }),
  );

  if (!configured) return;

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
    } catch {}
  };

  let loaded = false;
  function load() {
    if (loaded) return;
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

  function showBanner() {
    if (document.querySelector(".consent")) return;
    const en = document.documentElement.lang === "en";
    const box = document.createElement("div");
    box.className = "consent";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", en ? "Cookie consent" : "Consentement aux cookies");
    box.innerHTML = `
      <p>${en ? "I use Google Analytics to measure audience, only with your consent." : "J’utilise Google Analytics pour mesurer l’audience, uniquement avec votre accord."}
      <a class="text-link" href="confidentialite">${en ? "Learn more" : "En savoir plus"}</a></p>
      <div class="consent-actions">
        <button type="button" class="btn-secondary btn-sm" data-c="no">${en ? "Decline" : "Refuser"}</button>
        <button type="button" class="btn-primary btn-sm" data-c="yes">${en ? "Accept" : "Accepter"}</button>
      </div>`;
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-c]");
      if (!b) return;
      const ok = b.dataset.c === "yes";
      write(ok ? "granted" : "denied");
      if (ok) load();
      box.remove();
    });
    document.body.appendChild(box);
  }

  const choice = read();
  if (choice === "granted") load();
  else if (choice !== "denied") {
    // Affiche apres le premier rendu utile : le bandeau ne doit pas
    // concurrencer les CTA du hero.
    setTimeout(showBanner, 2500);
  }
})();
