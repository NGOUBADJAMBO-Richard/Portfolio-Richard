/**
 * Micro-interactions partagees par toutes les pages du portfolio.
 *
 *  - Pulsation au clic sur les boutons : le visiteur voit que l'action est prise en compte.
 *  - Accordeons (FAQ) qui s'agrandissent en place : l'oeil suit le mouvement.
 *  - Fenetre projet qui grandit depuis la carte cliquee, et y retourne a la fermeture.
 *  - Fondu + leger flou quand une icone ou un libelle change.
 *  - Effet elastique en butee des listes : on sent qu'il n'y a plus rien apres.
 *  - Revelation des images par masque (clip-path) plutot que d'un coup.
 *  - CTA collant mobile, affiche une fois les CTA du hero sortis de l'ecran.
 *  - Prechargement des pages internes au survol (seuil de Doherty : < 400 ms).
 *
 * Aucune dependance. Tout ce qui anime est coupe si prefers-reduced-motion.
 */
(() => {
  "use strict";

  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const calm = () => reduce.matches;
  root.classList.add("ux");

  const EASE = "cubic-bezier(0.2, 0.7, 0.3, 1)";
  const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";

  /* ---------- 1. Pulsation au clic ---------- */
  const PULSE_TARGETS =
    ".btn-primary, .btn-secondary, .filter-tab, .toggle-btn, .mobile-cta-icon, .nav-cta";
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (calm() || e.button > 0) return;
      const el = e.target.closest(PULSE_TARGETS);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const dot = document.createElement("span");
      dot.className = "ux-pulse";
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - r.left}px`;
      dot.style.top = `${e.clientY - r.top}px`;
      el.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove(), { once: true });
    },
    { passive: true },
  );

  /* ---------- 2. Fondu + flou sur changement d'icone / libelle ---------- */
  function swap(el) {
    if (!el || calm()) return;
    el.classList.remove("icon-swap");
    void el.offsetWidth; // relance l'animation
    el.classList.add("icon-swap");
  }
  document.getElementById("langToggle")?.addEventListener("click", (e) => swap(e.currentTarget));
  document.getElementById("hamburger")?.addEventListener("click", (e) => swap(e.currentTarget));

  /* ---------- 3. Accordeons qui s'agrandissent en place ---------- */
  document.querySelectorAll("details.faq-item").forEach((item) => {
    const summary = item.querySelector("summary");
    if (!summary) return;
    let anim = null;
    summary.addEventListener("click", (e) => {
      if (calm() || !item.animate) return; // comportement natif
      e.preventDefault();
      anim?.cancel();
      item.classList.add("is-toggling");
      const start = item.offsetHeight;
      const opening = !item.open;
      if (opening) item.open = true;
      const end = opening ? item.scrollHeight : summary.offsetHeight;
      anim = item.animate(
        { height: [`${start}px`, `${end}px`] },
        { duration: 320, easing: EASE },
      );
      anim.onfinish = anim.oncancel = () => {
        if (!opening) item.open = false;
        item.classList.remove("is-toggling");
        anim = null;
      };
    });
  });

  /* ---------- 4. Fenetre projet : agrandie depuis la carte ---------- */
  let lastCard = null;
  document.addEventListener(
    "click",
    (e) => {
      const card = e.target.closest(".project-card");
      if (!card) return;
      lastCard = card;
      window.__lastModalTrigger = card.querySelector("button") || card;
    },
    true,
  );

  function cardDelta(box) {
    if (!lastCard) return null;
    const a = lastCard.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (!a.width || !b.width) return null;
    return {
      x: a.left + a.width / 2 - (b.left + b.width / 2),
      y: a.top + a.height / 2 - (b.top + b.height / 2),
      sx: a.width / b.width,
      sy: Math.min(a.height / b.height, 1),
    };
  }

  window.uxOpenModal = () => {
    const box = document.getElementById("modalBox");
    if (!box || calm() || !box.animate) return;
    const d = cardDelta(box);
    if (!d) return;
    box.classList.add("ux-grow");
    box.animate(
      [
        { transform: `translate(${d.x}px, ${d.y}px) scale(${d.sx}, ${d.sy})`, opacity: 0.4 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 420, easing: EASE },
    ).onfinish = () => box.classList.remove("ux-grow");
  };

  window.uxCloseModal = (done) => {
    const box = document.getElementById("modalBox");
    const overlay = document.getElementById("modalOverlay");
    if (!box || calm() || !box.animate) return done();
    const d = cardDelta(box);
    overlay.classList.add("closing");
    const frames = d
      ? [
          { transform: "none", opacity: 1 },
          { transform: `translate(${d.x}px, ${d.y}px) scale(${d.sx}, ${d.sy})`, opacity: 0 },
        ]
      : [{ opacity: 1 }, { opacity: 0, transform: "scale(0.96)" }];
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      done();
    };
    const a = box.animate(frames, { duration: 260, easing: "ease-in" });
    a.onfinish = a.oncancel = finish;
    setTimeout(finish, 450); // filet : onglet en arriere-plan, animations gelees
  };

  // Piege a focus minimal dans la fenetre ouverte (accessibilite clavier).
  document.addEventListener("keydown", (e) => {
    const overlay = document.getElementById("modalOverlay");
    if (e.key !== "Tab" || !overlay?.classList.contains("open")) return;
    const f = [...overlay.querySelectorAll("a[href]:not([hidden]), button:not([hidden])")];
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* ---------- 5. Effet elastique en fin de liste ---------- */
  function elastic(el, axis, targets = [el]) {
    const MAX = 48;
    let offset = 0;
    let acc = 0;
    let wheelTimer = 0;
    let touchStart = null;

    const atStart = () => (axis === "x" ? el.scrollLeft <= 0 : el.scrollTop <= 0);
    const atEnd = () =>
      axis === "x"
        ? el.scrollLeft + el.clientWidth >= el.scrollWidth - 1
        : window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;

    const apply = (v, spring) => {
      offset = v;
      for (const t of targets) {
        t.classList.toggle("is-elastic", !!spring);
        t.style.transform = v
          ? axis === "x"
            ? `translate3d(${v}px,0,0)`
            : `translate3d(0,${v}px,0)`
          : "";
      }
    };
    const damp = (d) => Math.sign(d) * Math.min(MAX, Math.abs(d) * 0.35);
    const release = () => {
      acc = 0;
      apply(0, true);
    };

    const scroller = axis === "x" ? el : window;
    scroller.addEventListener(
      "wheel",
      (e) => {
        if (calm()) return;
        const d = axis === "x" ? e.deltaX || (e.shiftKey ? e.deltaY : 0) : e.deltaY;
        if (!d) return;
        if ((d > 0 && atEnd()) || (d < 0 && atStart() && axis === "x")) {
          acc -= d;
          apply(damp(acc), false);
          clearTimeout(wheelTimer);
          wheelTimer = setTimeout(release, 140);
        }
      },
      { passive: true },
    );

    if (axis === "x") {
      el.addEventListener("touchstart", (e) => (touchStart = e.touches[0].clientX), { passive: true });
      el.addEventListener(
        "touchmove",
        (e) => {
          if (calm() || touchStart === null) return;
          const d = e.touches[0].clientX - touchStart; // >0 : vers la gauche du contenu
          if ((d < 0 && atEnd()) || (d > 0 && atStart())) apply(damp(d), false);
        },
        { passive: true },
      );
      el.addEventListener("touchend", () => {
        touchStart = null;
        if (offset) release();
      });
    }
  }
  document.querySelectorAll("[data-elastic], .filter-tabs").forEach((el) => elastic(el, "x"));
  // Bas de page (souris / pave tactile ; le tactile a deja son rebond natif).
  if (window.matchMedia("(pointer: fine)").matches) {
    const pageTargets = [document.querySelector("main"), document.querySelector("footer")].filter(Boolean);
    if (pageTargets.length) elastic(document.documentElement, "y", pageTargets);
  }

  /* ---------- 6. Revelation des images par masque ---------- */
  const masked = document.querySelectorAll(".mask-reveal");
  if (calm() || !("IntersectionObserver" in window)) {
    masked.forEach((m) => m.classList.add("is-revealed"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const img = en.target.__maskImg || en.target;
          const go = () => img.classList.add("is-revealed");
          // Une image entierement masquee n'est jamais chargee en lazy par
          // le navigateur : on declenche le chargement nous-memes.
          if (img.loading === "lazy") img.loading = "eager";
          // On attend l'image : devoiler un cadre vide n'a pas de sens.
          if (img.complete) go();
          else img.addEventListener("load", go, { once: true }), img.addEventListener("error", go, { once: true });
          io.unobserve(img);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    // On observe le parent : un element entierement masque par clip-path peut
    // etre rapporte comme d'aire nulle et ne jamais "entrer" dans l'ecran.
    masked.forEach((m) => {
      const host = m.parentElement || m;
      host.__maskImg = m;
      io.observe(host);
    });
  }

  /* ---------- 7. CTA collant mobile ---------- */
  const bar = document.querySelector(".mobile-cta");
  if (bar) {
    const heroCtas = document.querySelector("#hero .hero-ctas .btn-primary");
    const contact = document.getElementById("contact");
    let heroVisible = !!heroCtas;
    let contactVisible = false;
    const sync = () => bar.classList.toggle("visible", !heroVisible && !contactVisible);
    if ("IntersectionObserver" in window) {
      if (heroCtas)
        new IntersectionObserver(
          ([e]) => {
            // Bouton a moitie cache = pas vraiment visible : on montre la barre.
            heroVisible = e.isIntersecting && e.intersectionRatio >= 0.9;
            sync();
          },
          { threshold: [0, 0.9, 1] },
        ).observe(heroCtas);
      if (contact)
        new IntersectionObserver(([e]) => {
          contactVisible = e.isIntersecting;
          sync();
        }).observe(contact);
    }
    sync();
  }

  /* ---------- 8. Prechargement des pages internes ---------- */
  const prefetched = new Set();
  document.addEventListener(
    "pointerover",
    (e) => {
      const a = e.target.closest("a[href]");
      if (!a || a.origin !== location.origin || a.target) return;
      if (a.pathname === location.pathname) return; // simple ancre
      const url = a.href.split("#")[0];
      if (prefetched.has(url) || navigator.connection?.saveData) return;
      prefetched.add(url);
      const l = document.createElement("link");
      l.rel = "prefetch";
      l.href = url;
      document.head.appendChild(l);
    },
    { passive: true },
  );
})();
