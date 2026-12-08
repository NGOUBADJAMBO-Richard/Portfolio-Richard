/**
 * Script des pages secondaires (etudes de cas, merci, confidentialite, 404).
 * La page d'accueil a son propre main.js (i18n, filtres, modales) : ici on
 * ne garde que le theme et le menu mobile, pour rester sous quelques Ko.
 * Les preferences sont partagees avec l'accueil (meme cle localStorage).
 */
(() => {
  "use strict";
  const KEY = "portfolio-richard:prefs";
  const root = document.documentElement;
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch {
      return {};
    }
  };
  const write = (patch) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...read(), ...patch }));
    } catch {}
  };

  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    write({ theme: next });
  });

  const burger = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");
  burger?.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  menu?.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      menu.classList.remove("open");
      burger?.setAttribute("aria-expanded", "false");
    }
  });
})();
