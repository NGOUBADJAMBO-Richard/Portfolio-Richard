/**
 * Arriere-plan anime commun a toutes les pages (accueil, etudes de cas,
 * merci, confidentialite, 404).
 *
 * Le balisage des calques (.aurora, .pattern-dots, .beams, .grid-bg,
 * .watermark, #bgCanvas) est present dans chaque page ; ce script anime le
 * canvas de circuits et fait glisser la trame au defilement. Il est autonome :
 * aucune dependance a main.js. Tout s'arrete sous prefers-reduced-motion,
 * et le canvas ne tourne pas sous 768 px ni quand l'onglet est cache.
 */
(function () {
"use strict";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

/**
 * Intensite du defilement, entre 0 et 1, alimentee par initScrollMotion et
 * lue par le fond anime : les impulsions accelerent quand on parcourt la
 * page, puis reviennent a leur rythme. Le fond repond a la lecture au lieu
 * de tourner en boucle independamment.
 */
let scrollBoost = 0;

/**
 * Position de defilement, relayee au fond anime. Le champ de pistes est
 * genere sur deux hauteurs d'ecran et translate d'autant : de nouvelles
 * pistes entrent en permanence au lieu de repeter le meme viewport.
 */
let scrollOffset = 0;

/**
 * Arriere-plan : pistes de circuit parcourues par des impulsions.
 *
 * Pourquoi ce motif : Richard est ingenieur informatique et reseaux, et
 * l'essentiel de son travail est de faire circuler des donnees entre des
 * systemes. Des pistes orthogonales ponctuees de noeuds, avec des impulsions
 * lumineuses qui les parcourent, dit exactement cela — et se lit au premier
 * coup d'oeil, contrairement au champ de particules qu'il remplace.
 *
 * La version precedente etait invisible : 5 pixels percus sur 1,8 million.
 * Les opacites sont ici calibrees pour etre vues (piste 0,22 / noeud 0,45 /
 * impulsion jusqu'a 1) et le contraste du texte est garanti autrement : les
 * sections restent semi-opaques, et le canvas est atenue par un degrade sur
 * la colonne de texte du hero (voir --canvas-opacity et le masque CSS).
 *
 * Cout : la geometrie est calculee une fois par redimensionnement. Chaque
 * image ne fait que retracer ~28 polylignes et les impulsions en cours.
 */
function initCircuitField() {
  const canvas = document.getElementById("bgCanvas");
  if (!canvas || prefersReducedMotion.matches) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  // Pas de la grille de routage, en pixels CSS. Il s'elargit sur un ecran
  // etroit : moins de pistes a tracer, pour un rendu equivalent a l'oeil
  // puisque la surface est plus petite.
  let STEP = 44;
  let traces = [];
  let pulses = [];
  let echoes = [];
  let glyphs = [];
  const GLYPHES = ["{ }", "< / >", "( )", "[ ]", "=>", ";", "#", "&&", "/*", "*/"];
  let width = 0;
  let height = 0;
  let fieldHeight = 0;
  let dpr = 1;
  let rafId = null;
  let running = false;
  let fieldShift = 0;
  const pointer = { x: -9999, y: -9999, active: false };

  function readRgb(name, fallback) {
    const raw = getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim();
    return /^\d+\s*,\s*\d+\s*,\s*\d+$/.test(raw) ? raw : fallback;
  }

  let rgb = readRgb("--node", "27, 63, 216");
  let rgb2 = readRgb("--node-2", "180, 84, 10");

  /**
   * Construit une piste : depart sur le bord gauche, progression vers la
   * droite par segments horizontaux entrecoupes de decrochages verticaux,
   * comme un routage de carte electronique.
   */
  function buildTrace(y0) {
    const points = [{ x: -STEP, y: y0 }];
    let x = -STEP;
    let y = y0;
    while (x < width + STEP) {
      x += STEP * (2 + Math.floor(Math.random() * 5));
      points.push({ x, y });
      // Un decrochage sur deux environ : sinon la piste est une simple ligne.
      if (Math.random() < 0.62 && x < width) {
        const dir = Math.random() < 0.5 ? -1 : 1;
        y += dir * STEP * (1 + Math.floor(Math.random() * 3));
        y = Math.min(Math.max(y, STEP), fieldHeight - STEP);
        points.push({ x, y });
      }
    }
    // Longueurs cumulees : elles servent a placer une impulsion a une
    // distance donnee sans reparcourir la polyligne a chaque image.
    const lengths = [0];
    let total = 0;
    for (let i = 1; i < points.length; i++) {
      total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
      lengths.push(total);
    }
    return { points, lengths, total };
  }

  /** Position cartesienne a la distance d du debut de la piste. */
  function pointAt(trace, d) {
    const { points, lengths } = trace;
    let i = 1;
    while (i < lengths.length - 1 && lengths[i] < d) i++;
    const seg = lengths[i] - lengths[i - 1];
    const k = seg > 0 ? (d - lengths[i - 1]) / seg : 0;
    const a = points[i - 1];
    const b = points[i];
    return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
  }

  function spawnPulse() {
    if (!traces.length) return null;
    const trace = traces[Math.floor(Math.random() * traces.length)];
    return {
      trace,
      d: 0,
      // Vitesse en pixels par image : assez lent pour etre suivi de l'oeil.
      speed: 1.1 + Math.random() * 2.2,
      len: 60 + Math.random() * 130,
      // Une impulsion sur cinq prend l'accent chaud : le fond respire.
      warm: Math.random() < 0.2,
    };
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const etroit = width < 768;
    STEP = etroit ? 70 : 44;
    // Un telephone affiche souvent en densite 3 : plafonner a 1,5 divise le
    // nombre de pixels a composer par quatre, pour un trace fin ou la
    // difference ne se voit pas.
    dpr = Math.min(window.devicePixelRatio || 1, etroit ? 1.5 : 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Le champ couvre deux ecrans : on peut le translater d'une hauteur
    // complete sans jamais laisser de zone vide en bas.
    fieldHeight = height * 2;
    // Le plancher de 16 lignes maintenait la densite du bureau sur un
    // telephone, ou la surface est pourtant trois fois plus petite.
    const lignes = Math.max(
      etroit ? 9 : 16,
      Math.min(Math.round(fieldHeight / STEP / 1.9), etroit ? 14 : 40),
    );
    traces = [];
    for (let i = 0; i < lignes; i++) {
      const y0 = Math.round(((i + 0.5) / lignes) * fieldHeight);
      traces.push(buildTrace(y0));
    }

    // Ondes concentriques : quelques points d'emission repartis dans la
    // moitie droite, la ou le texte ne passe pas.
    echoes = [];
    const nbEchos = width > 1200 ? 3 : 2;
    for (let i = 0; i < nbEchos; i++) {
      echoes.push({
        x: width * (0.45 + Math.random() * 0.5),
        y: height * (0.15 + Math.random() * 0.7),
        r: Math.random() * 260,
        max: 200 + Math.random() * 180,
        speed: 0.35 + Math.random() * 0.4,
      });
    }

    // Glyphes de code, en derive lente.
    glyphs = [];
    const nbGlyphes = Math.min(Math.max(Math.round(width / 210), 4), 11);
    for (let i = 0; i < nbGlyphes; i++) {
      glyphs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.06 - Math.random() * 0.14,
        size: 12 + Math.random() * 16,
        texte: GLYPHES[Math.floor(Math.random() * GLYPHES.length)],
        alpha: 0.1 + Math.random() * 0.14,
      });
    }

    const nbPulses = Math.min(Math.max(Math.round(lignes * 1.8), 14), 34);
    pulses = [];
    for (let i = 0; i < nbPulses; i++) {
      const p = spawnPulse();
      if (!p) break;
      // Depart echelonne : sinon toutes les impulsions partent de front.
      p.d = Math.random() * p.trace.total;
      pulses.push(p);
    }
  }

  function drawTraces() {
    ctx.lineWidth = 1;
    ctx.lineJoin = "round";
    for (const trace of traces) {
      ctx.strokeStyle = `rgba(${rgb}, 0.34)`;
      ctx.beginPath();
      ctx.moveTo(trace.points[0].x, trace.points[0].y);
      for (let i = 1; i < trace.points.length; i++) {
        ctx.lineTo(trace.points[i].x, trace.points[i].y);
      }
      ctx.stroke();

      // Noeuds aux decrochages : ce sont eux qui donnent la lecture
      // "circuit" plutot que "simples lignes".
      for (let i = 1; i < trace.points.length - 1; i++) {
        const pt = trace.points[i];
        const proche =
          pointer.active &&
          Math.hypot(pt.x - pointer.x, pt.y - (pointer.y - fieldShift)) < 140;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, proche ? 3.4 : 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${proche ? 0.95 : 0.6})`;
        ctx.fill();
      }
    }
  }

  function drawPulses() {
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    for (const p of pulses) {
      p.d += p.speed * (1 + scrollBoost * 2.4);
      if (p.d - p.len > p.trace.total) {
        Object.assign(p, spawnPulse());
        continue;
      }
      const teinte = p.warm ? rgb2 : rgb;
      // La queue est dessinee en segments de plus en plus pales : un
      // createLinearGradient par impulsion couterait bien plus cher.
      const SEGMENTS = 9;
      for (let s = 0; s < SEGMENTS; s++) {
        const d1 = p.d - (p.len * s) / SEGMENTS;
        const d2 = p.d - (p.len * (s + 1)) / SEGMENTS;
        if (d1 < 0) break;
        const a = pointAt(p.trace, Math.min(d1, p.trace.total));
        const b = pointAt(p.trace, Math.max(Math.min(d2, p.trace.total), 0));
        const alpha = (1 - s / SEGMENTS) * 0.95;
        ctx.strokeStyle = `rgba(${teinte}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      // Tete lumineuse.
      const tete = pointAt(p.trace, Math.min(p.d, p.trace.total));
      ctx.beginPath();
      ctx.arc(tete.x, tete.y, 2.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${teinte}, 1)`;
      ctx.fill();
    }
  }

  /** Ondes concentriques : trois cercles decales qui s'eloignent et palissent. */
  function drawEchoes() {
    ctx.lineWidth = 1;
    for (const e of echoes) {
      e.r += e.speed;
      if (e.r > e.max) {
        e.r = 0;
        e.x = width * (0.45 + Math.random() * 0.5);
        e.y = height * (0.15 + Math.random() * 0.7);
      }
      for (let k = 0; k < 3; k++) {
        const r = e.r - k * 46;
        if (r <= 0) continue;
        const alpha = (1 - r / e.max) * 0.3 * (1 - k * 0.3);
        if (alpha <= 0.004) continue;
        ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  /** Glyphes de code en derive, reinjectes par le bas quand ils sortent. */
  function drawGlyphs() {
    ctx.font = "italic 400 16px 'Space Grotesk', system-ui, sans-serif";
    ctx.textBaseline = "middle";
    for (const g of glyphs) {
      g.x += g.vx;
      g.y += g.vy;
      if (g.y < -30) {
        g.y = height + 30;
        g.x = Math.random() * width;
      }
      if (g.x < -40) g.x = width + 40;
      if (g.x > width + 40) g.x = -40;
      ctx.font = `italic 400 ${g.size.toFixed(0)}px 'Space Grotesk', system-ui, sans-serif`;
      ctx.fillStyle = `rgba(${rgb}, ${g.alpha.toFixed(3)})`;
      ctx.fillText(g.texte, g.x, g.y);
    }
  }

  function step() {
    // Ondes et glyphes restent dans le repere de l'ecran : ils accompagnent
    // le regard plutot que la page.
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    drawEchoes();
    drawGlyphs();

    // Les pistes, elles, defilent avec la page.
    fieldShift = -(((scrollOffset * 0.22) % fieldHeight) + fieldHeight) % fieldHeight;
    ctx.setTransform(dpr, 0, 0, dpr, 0, fieldShift * dpr);
    drawTraces();
    drawPulses();

    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (running || window.innerWidth < 768) return;
    running = true;
    rafId = requestAnimationFrame(step);
  }

  function stop() {
    running = false;
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      if (window.innerWidth < 768) stop();
      else start();
    }, 180);
  });

  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true },
  );
  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  document.getElementById("themeToggle")?.addEventListener("click", () => {
    requestAnimationFrame(() => {
      rgb = readRgb("--node", rgb);
      rgb2 = readRgb("--node-2", rgb2);
    });
  });

  resize();
  start();
}


/* Etat de defilement partage avec le canvas + glissement de la trame.
   Une seule boucle rAF, ecouteur passif. */
function initScrollState() {
  if (prefersReducedMotion.matches) return;
  const grid = document.querySelector(".grid-bg");
  let lastY = window.scrollY;
  let ticking = false;
  function update() {
    const y = window.scrollY;
    const delta = Math.abs(y - lastY);
    lastY = y;
    scrollOffset = y;
    scrollBoost = Math.max(Math.min(delta / 60, 1), scrollBoost * 0.88);
    // La trame monte deux fois moins vite que la page.
    if (grid) grid.style.setProperty("--grid-shift", `${-(y * 0.5) % 68}px`);
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}

initScrollState();
initCircuitField();
})();
