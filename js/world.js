/**
 * Accueil : traversee 3D de nuit pilotee par le defilement.
 *
 * Le HTML est une page normale, lisible sans ce script. En mode 3D (classe
 * "world" sur <html>), chaque <section data-stop> devient une escale et le
 * decor est dessine en WebGL2, sans bibliotheque.
 * Mode leger : pas de WebGL2, mouvement reduit, economie de donnees, ou choix
 * du visiteur.
 */
(async () => {
  "use strict";
  const root = document.documentElement;
  /* polices ajoutees ici : elles ne retardent pas le premier affichage */
  const fonts = document.createElement("link");
  fonts.rel = "stylesheet";
  fonts.href = "https://fonts.googleapis.com/css2?family=Newsreader:ital,wght@0,400;1,400&family=Space+Grotesk:wght@400;600&display=swap";
  document.head.append(fonts);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const KEY = "portfolio-richard:prefs";
  const readPrefs = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "{}") || {};
    } catch {
      return {};
    }
  };
  const writePrefs = (patch) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...readPrefs(), ...patch }));
    } catch {
      /* navigation privee : la preference vaut pour cette page seulement */
    }
  };

  /* ---------- Langue : le francais est dans le HTML, l'anglais dans data-en ---------- */
  const texts = $$("[data-en]").map((el) => [el, el.textContent, el.dataset.en]);
  const labels = $$("[data-en-label]").map((el) => [el, el.getAttribute("aria-label"), el.dataset.enLabel]);
  const modeBtn = $("#modeToggle");
  const langBtn = $("#langToggle");
  let lang = readPrefs().lang === "en" ? "en" : "fr";
  function applyLang() {
    const en = lang === "en";
    root.lang = lang;
    for (const [el, fr, eng] of texts) el.textContent = en ? eng : fr;
    for (const [el, fr, eng] of labels) el.setAttribute("aria-label", en ? eng : fr);
    langBtn.textContent = en ? "FR" : "EN";
    langBtn.setAttribute("aria-label", en ? "FR, passer en français" : "EN, switch to English");
    const on = root.classList.contains("world");
    modeBtn.textContent = on ? (en ? "Light version" : "Version légère") : en ? "3D version" : "Version 3D";
  }
  langBtn.addEventListener("click", () => {
    lang = lang === "en" ? "fr" : "en";
    writePrefs({ lang });
    applyLang();
  });

  /* ---------- Menu et liste des projets ---------- */
  const menu = $("#menu");
  const burger = $("#burger");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      burger.focus();
    }
  });
  const dialog = $("#allProjects");
  $$("[data-open-projects]").forEach((b) =>
    b.addEventListener("click", () => {
      setMenu(false);
      dialog.showModal();
    }),
  );
  $("#closeProjects").addEventListener("click", () => dialog.close());

  /* ---------- Choix du mode ---------- */
  const canvas = $("#world");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const saved = readPrefs().view;
  const wants3d = saved ? saved === "3d" : !reduced.matches && !navigator.connection?.saveData;
  const gl = wants3d ? canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "low-power" }) : null;
  modeBtn.addEventListener("click", () => {
    writePrefs({ view: root.classList.contains("world") ? "light" : "3d" });
    location.reload();
  });
  $$("nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  if (!gl) {
    applyLang();
    return;
  }

  /* ---------- Escales ---------- */
  root.classList.add("world");
  applyLang();
  const stops = $$("[data-stop]");
  const N = stops.length;
  const kind = stops.map((s) => s.dataset.stop);
  const isWork = (i) => kind[i] === "work";
  const main = $("#main");
  const ring = $("#ring");
  const sleep = (i) => {
    stops.forEach((s, k) => {
      s.classList.toggle("on", k === i);
      s.inert = k !== i;
    });
    root.dataset.scene = kind[i];
    const chapter = stops[i].dataset.chapter;
    $$("nav a").forEach((a) =>
      a.hash === "#" + chapter ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"),
    );
    ring.classList.toggle("end", i === N - 1);
  };
  main.style.height = `${N * 70}vh`;
  const span = () => Math.max(1, root.scrollHeight - innerHeight);
  const where = () => (scrollY / span()) * (N - 1);
  function goTo(i, instant) {
    const far = Math.abs(i - where()) > 2.5;
    scrollTo({ top: (i / (N - 1)) * span(), behavior: instant || far || reduced.matches ? "instant" : "smooth" });
  }
  const alias = { portfolio: "projects", method: "services", faq: "contact" };
  function stopOf(hash) {
    const id = decodeURIComponent(hash.slice(1));
    return stops.findIndex((s) => s.id === (alias[id] || id));
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    const i = a ? stopOf(a.hash) : -1;
    if (i < 0) return;
    e.preventDefault();
    if (dialog.open) dialog.close();
    history.replaceState(null, "", a.hash);
    goTo(i);
    stops[i].focus({ preventScroll: true });
  });
  ring.addEventListener("click", () => {
    const i = Math.round(where());
    goTo(i === N - 1 ? 0 : i + 1);
  });
  addEventListener("keydown", (e) => {
    if (dialog.open || e.altKey || e.ctrlKey || e.metaKey) return;
    const step = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    goTo(Math.min(N - 1, Math.max(0, Math.round(where()) + step)));
  });
  let goal = 0;
  let active = -1;
  const onScroll = () => {
    goal = where();
    ring.style.setProperty("--p", goal / (N - 1));
    const i = Math.round(goal);
    if (i !== active) sleep((active = i));
  };
  addEventListener("scroll", onScroll, { passive: true });
  history.scrollRestoration = "manual";
  const first = location.hash ? stopOf(location.hash) : -1;
  if (first > 0) goTo(first, true);
  onScroll();
  /* le decor se prepare par petits morceaux : la page repond entre deux */
  const pause = () => new Promise((done) => setTimeout(done));
  await pause();

  /* ---------- Outils mathematiques ---------- */
  const mix = (a, b, t) => a + (b - a) * t;
  const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  const hex = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16) / 255);
  const norm = (v) => {
    const l = Math.hypot(...v) || 1;
    return v.map((x) => x / l);
  };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  /* matrices 4x4 en colonnes */
  const mul = (a, b) => {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++)
      for (let r = 0; r < 4; r++)
        for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
    return o;
  };
  const basis = (x, y, z, p) => new Float32Array([...x, 0, ...y, 0, ...z, 0, ...p, 1]);
  const at = (m, p) => [0, 1, 2].map((r) => m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r]);
  const place = (p, s) => basis([s[0], 0, 0], [0, s[1], 0], [0, 0, s[2]], p);
  /* cylindre unite tendu du point a au point b */
  const limb = (a, b, r) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const x = norm(cross(d, Math.abs(d[2]) > Math.abs(d[1]) ? [0, 1, 0] : [0, 0, 1]));
    const z = norm(cross(x, d));
    return basis(x.map((v) => v * r), d, z.map((v) => v * r), a);
  };

  /* ---------- Shaders ---------- */
  const small = Math.min(innerWidth, innerHeight) < 600;
  const SKY = `
    precision highp float;
    uniform float uT;uniform vec3 uTint,uMoon;
    float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    vec3 sky(vec3 d,float stars){
      float y=max(d.y,0.);
      vec3 c=mix(vec3(.055,.11,.27)+uTint*.17,vec3(.012,.022,.075),pow(clamp(y*1.7,0.,1.),.55));
      float m=max(dot(d,uMoon),0.);
      c+=vec3(.30,.45,.85)*(pow(m,900.)*.5+pow(m,90.)*.20+pow(m,9.)*.13);
      if(stars>0.){
        vec2 q=vec2(atan(d.x,-d.z),d.y)*70.;vec2 g=floor(q);float s=h21(g);
        vec2 o=vec2(h21(g+7.),h21(g+13.))*.6+.2;
        c+=stars*step(.90,s)*smoothstep(.13,.0,length(fract(q)-o))*(.55+.45*sin(uT*1.5+s*90.))*smoothstep(.02,.2,y);
      }
      return c;
    }`;
  const FULL = "attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}";
  const BACK = `${SKY}
    varying vec2 v;uniform vec3 uE,uR,uF;uniform vec2 uLens;uniform float uShift;
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
    float wave(vec2 p){return vn(p*vec2(.55,1.25)+vec2(uT*.18,uT*.42))*.62+vn(p*vec2(1.5,3.1)-vec2(uT*.35,uT*.2))*.26${
      small ? "" : "+vn(p*vec2(3.7,7.1)+vec2(uT*.5,-uT*.6))*.12"
    };}
    void main(){
      vec3 d=normalize(uF+uR*v.x*uLens.x+vec3(0.,1.,0.)*(v.y-uShift)*uLens.y);
      vec3 c;
      if(d.y>0.){
        c=sky(d,1.);
        float a=dot(d,uMoon);float r=acos(clamp(a,-1.,1.));float disc=smoothstep(.088,.085,r);
        vec3 mx=normalize(cross(vec3(0,1,0),uMoon)),my=cross(uMoon,mx);vec2 q=vec2(dot(d,mx),dot(d,my))*46.;
        float crater=smoothstep(.25,.8,vn(q+3.)*.62+vn(q*2.7+4.)*.26+vn(q*7.)*.12);
        c=mix(c,vec3(.93,.95,1.)*(.62+.42*crater)*(1.-.35*smoothstep(.03,.088,r)),disc);
      }else{
        float t=uE.y/max(-d.y,.0015);vec2 p=uE.xz+d.xz*t;
        float e=.04+t*.012,h=wave(p);
        vec2 g=vec2(wave(p+vec2(e,0.))-h,wave(p+vec2(0.,e))-h)/e;
        float flat_=exp(-t*.022);
        vec3 n=normalize(vec3(-g.x*.10*flat_,1.,-g.y*.17*flat_));
        vec3 r=reflect(d,n);r.y=abs(r.y)+.01;r=normalize(r);
        float fr=.06+.94*pow(1.-max(dot(-d,n),0.),4.);
        c=vec3(.006,.016,.05)+uTint*.018+sky(r,0.)*fr*.95;
        float m=max(dot(r,uMoon),0.);
        c+=vec3(.62,.76,1.)*(pow(m,420.)*1.1+pow(m,40.)*.20)*mix(.5,1.,flat_);
        c=mix(c,sky(normalize(vec3(d.x,.004,d.z)),0.),smoothstep(60.,260.,t));
      }
      c+=(h21(gl_FragCoord.xy+fract(uT))-.5)/200.;
      gl_FragColor=vec4(c,1.);
    }`;
  const MESH_V = `attribute vec3 p,n;uniform mat4 uM,uVP;uniform float uRef,uT;varying vec3 w,k;
    void main(){vec4 q=uM*vec4(p,1.);if(uRef>.5)q.x+=sin(q.y*9.+uT*2.2)*.05;w=q.xyz;k=mat3(uM)*n;gl_Position=uVP*q;}`;
  const MESH_F = `precision highp float;varying vec3 w,k;uniform vec3 uE,uC,uG,uMoon,uLamp,uTint;uniform float uRef;
    void main(){vec3 n=normalize(k),e=normalize(uE-w);if(dot(n,e)<0.)n=-n;
      vec3 key=normalize(vec3(.55,.75,.65));
      vec3 c=uC*(vec3(.17,.21,.36)+vec3(.72,.78,.95)*max(dot(n,key),0.)+vec3(.35,.5,.9)*max(dot(n,uMoon),0.));
      vec3 l=uLamp-w;float a=1./(1.+dot(l,l)*2.6);c+=uC*vec3(1.6,.95,.38)*a*(.35+.65*max(dot(n,normalize(l)),0.));
      c+=(vec3(.18,.55,.95)+uTint*.3)*pow(1.-max(dot(n,e),0.),3.)*.55+uG;
      gl_FragColor=vec4(uRef>.5?c*.45:c,uRef>.5?.42*smoothstep(-2.4,0.,w.y):1.);}`;
  const CARD_V = `attribute vec2 p;uniform mat4 uM,uVP;uniform float uRef,uT;varying vec2 u;varying vec3 w;
    void main(){u=p;vec4 q=uM*vec4(p,0.,1.);if(uRef>.5)q.x+=sin(q.y*4.+uT*1.6)*.06;w=q.xyz;gl_Position=uVP*q;}`;
  const CARD_F = `precision highp float;varying vec2 u;varying vec3 w;uniform sampler2D uS;uniform vec3 uC,uE;uniform float uRef,uOn,uHas,uSail;
    void main(){
      if(uSail>.5){vec4 t=texture2D(uS,u*.5+.5);float b=.75+.25*u.x*u.y;vec3 c=mix(vec3(.10,.26,.62)*b,vec3(.72,.95,1.),t.a);
        gl_FragColor=vec4(uRef>.5?c*.4:c,uRef>.5?.35:1.);return;}
      vec2 s=vec2(2.4,1.5),q=abs(u)*s-(s-.13);float r=length(max(q,0.))+min(max(q.x,q.y),0.)-.13;
      float a=smoothstep(.012,-.012,r),edge=smoothstep(.034,.0,abs(r+.022));
      vec3 c=mix(vec3(.03,.06,.15),texture2D(uS,u*.5+.5).rgb,uHas);
      c=c*mix(.38,1.,uOn)+mix(uC,vec3(1.),.3)*edge*mix(.25,.9,uOn);
      float d=distance(w,uE);a*=smoothstep(1.6,4.6,d)*exp(-pow(d*.021,2.));
      if(uRef>.5)a*=.5*smoothstep(1.25,-.6,u.y*-1.)*(.3+.7*uOn);
      if(a<.01)discard;gl_FragColor=vec4(c,a);}`;
  const DOT_V = `attribute vec4 r;attribute vec3 c;uniform mat4 uVP;uniform vec3 uE,uO;uniform float uT,uB,uPx;varying vec3 k;varying float a,g;
    void main(){vec3 p;k=c;g=floor(r.w*16.);
      if(uB<0.){p=vec3(uE.x*.6+(r.x-.5)*26.+sin(uT*.4+r.w*40.)*.7,mod(r.y*9.-uT*(.12+r.w*.2),9.)+.1,0.);
        p.z=uE.z-2.5-mod(uE.z-2.5+r.z*34.,34.);}
      else{float h=r.x*6.283;vec2 o=vec2(cos(h),sin(h))*(1.2+r.y*2.6);p=uO+vec3(o.x*uB,(2.6+r.z*3.8)*uB-2.6*uB*uB,o.y*uB);}
      vec4 q=uVP*vec4(p,1.);gl_Position=q;
      a=uB<0.?smoothstep(34.,18.,q.w)*smoothstep(1.,3.5,q.w)*.8:clamp(2.6-uB,0.,1.);
      gl_PointSize=uPx*(.17+r.y*.16)/max(q.w,.5);}`;
  const DOT_F = `precision highp float;uniform sampler2D uS;varying vec3 k;varying float a,g;
    void main(){vec2 u=(vec2(mod(g,4.),floor(g/4.))+gl_PointCoord)/4.;float t=texture2D(uS,u).a*a;if(t<.02)discard;gl_FragColor=vec4(k,t);}`;
  const WAKE_V = `attribute vec4 p;uniform mat4 uVP;uniform vec3 uE;varying vec3 u;varying float d;
    void main(){vec3 q=vec3(p.x,.015,p.y);u=vec3(p.zw,0.);d=distance(q,uE);gl_Position=uVP*vec4(q,1.);}`;
  const WAKE_F = `precision highp float;varying vec3 u;varying float d;uniform float uAt,uT;uniform vec3 uTint;
    void main(){float b=uAt-u.x,x=abs(u.y),l=smoothstep(.10,.0,x);
      float tail=step(0.,b)*exp(-b*1.5);float v=smoothstep(.16,.0,abs(x-min(.12+b*1.3,.95)))*tail;
      float next=step(b,0.)*l*.30*(.6+.4*sin(u.x*60.-uT*3.));
      float a=(l*tail*.55+v*.35+next)*exp(-d*.035)*smoothstep(.8,3.,d);
      gl_FragColor=vec4((vec3(.45,.85,1.)+uTint*.3)*a,a);}`;

  /* places fixes : les demander au pilote attendrait la fin de la compilation */
  const SLOT = { p: 0, r: 0, n: 1, c: 1 };
  function program(vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [
      [gl.VERTEX_SHADER, vs],
      [gl.FRAGMENT_SHADER, fs],
    ]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    for (const [, name] of vs.matchAll(/attribute vec\d ([^;]+);/g))
      for (const a of name.split(",")) gl.bindAttribLocation(p, SLOT[a], a);
    gl.linkProgram(p);
    return { p, u: null };
  }
  /* appele une fois la compilation finie : la verifier plus tot bloquerait la page */
  function finish(prog) {
    const { p } = prog;
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
    const u = (prog.u = {});
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const info = gl.getActiveUniform(p, i);
      u[info.name] = [gl.getUniformLocation(p, info.name), info.type];
    }
  }
  function use(prog, values) {
    gl.useProgram(prog.p);
    set(prog, values);
  }
  function set(prog, values) {
    for (const name in values) {
      const slot = prog.u[name];
      if (!slot) continue;
      const v = values[name];
      if (slot[1] === gl.FLOAT) gl.uniform1f(slot[0], v);
      else if (slot[1] === gl.FLOAT_VEC2) gl.uniform2fv(slot[0], v);
      else if (slot[1] === gl.FLOAT_VEC3) gl.uniform3fv(slot[0], v);
      else if (slot[1] === gl.FLOAT_MAT4) gl.uniformMatrix4fv(slot[0], false, v);
    }
  }
  /* attributs entrelaces : [nom, taille] */
  function mesh(data, layout, mode) {
    const vao = gl.createVertexArray();
    const buf = gl.createBuffer();
    const stride = layout.reduce((s, l) => s + l[1], 0);
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    let off = 0;
    for (const [name, size] of layout) {
      gl.enableVertexAttribArray(SLOT[name]);
      gl.vertexAttribPointer(SLOT[name], size, gl.FLOAT, false, stride * 4, off * 4);
      off += size;
    }
    const m = { vao, buf, mode, n: 0, fill };
    function fill(d) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW);
      m.n = d.length / stride;
    }
    if (data) fill(data);
    return m;
  }
  const draw = (m) => {
    gl.bindVertexArray(m.vao);
    gl.drawArrays(m.mode, 0, m.n);
  };

  const P = {
    back: program(FULL, BACK),
    mesh: program(MESH_V, MESH_F),
    card: program(CARD_V, CARD_F),
    dot: program(DOT_V, DOT_F),
    wake: program(WAKE_V, WAKE_F),
  };
  await pause();

  /* ---------- Geometrie ---------- */
  /* surface parametrique f(u,v) -> [x,y,z], normales par differences finies */
  function surface(f, nu, nv) {
    const out = [];
    const point = (u, v) => {
      const p = f(u, v);
      const e = 0.004;
      const a = f(u + e, v).map((x, i) => x - f(u - e, v)[i]);
      const b = f(u, v + e).map((x, i) => x - f(u, v - e)[i]);
      const n = cross(a, b);
      return [...p, ...(Math.hypot(...n) > 1e-9 ? norm(n) : norm(p))];
    };
    for (let i = 0; i < nu; i++)
      for (let j = 0; j < nv; j++) {
        const q = [[i, j], [i + 1, j], [i, j + 1], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
        for (const [a, b] of q) out.push(...point(a / nu, b / nv));
      }
    return out;
  }
  const L3 = [["p", 3], ["n", 3]];
  const ball = mesh(surface((u, v) => {
    const a = u * Math.PI * 2;
    const b = v * Math.PI;
    return [Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)];
  }, 18, 12), L3, gl.TRIANGLES);
  const tube = mesh(surface((u, v) => {
    const a = u * Math.PI * 2;
    const r = 1 - v * 0.18;
    return [Math.cos(a) * r, v, Math.sin(a) * r];
  }, 12, 1), L3, gl.TRIANGLES);
  /* pirogue : coque effilee, proue relevee */
  const half = (s) => 0.36 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s), 2.3)), 0.75) + 0.012;
  const sheer = (s) => 0.24 + 0.34 * Math.pow(Math.abs(s), 3.2) + (s > 0 ? 0.14 * s * s * s : 0);
  const hullAt = (u, v, k) => {
    const s = clamp(u) * 2 - 1;
    const a = (clamp(v) - 0.5) * Math.PI;
    const keel = -0.10 + 0.30 * Math.pow(Math.abs(s), 3.4);
    return [s * 1.75, mix(sheer(s), keel, Math.cos(a)) , Math.sin(a) * half(s) * k];
  };
  const hull = mesh(surface((u, v) => hullAt(u, v, 1), 34, 12), L3, gl.TRIANGLES);
  const rail = mesh([1, -1].flatMap((side) => surface((u, v) => {
    const s = clamp(u) * 2 - 1;
    const a = v * Math.PI * 2;
    return [s * 1.77, sheer(s) + Math.sin(a) * 0.026, side * half(s) + Math.cos(a) * 0.026];
  }, 34, 6)), L3, gl.TRIANGLES);
  const quad = mesh([-1, -1, 1, -1, -1, 1, 1, 1], [["p", 2]], gl.TRIANGLE_STRIP);
  const full = mesh([-1, -1, 3, -1, -1, 3], [["p", 2]], gl.TRIANGLES);
  /* voile triangulaire, dans le plan de la carte */
  const sail = mesh([-1, -1, 1, -1, 1, 1], [["p", 2]], gl.TRIANGLES);
  const wake = mesh(null, [["p", 4]], gl.TRIANGLE_STRIP);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const inks = ["#5ad1ff", "#2f7bff", "#ffc65c", "#d9e6ff", "#7af0d0"].map(hex);
  const dots = (n) => Array.from({ length: n }, () => [rnd(), rnd(), rnd(), rnd() * 0.999, ...inks[(rnd() * 5) | 0]]).flat();
  const L4 = [["r", 4], ["c", 3]];
  const glyphs = mesh(dots(small ? 80 : 170), L4, gl.POINTS);
  const spray = mesh(dots(90), L4, gl.POINTS);

  await pause();

  /* ---------- Textures ---------- */
  function texture(src) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, src instanceof HTMLImageElement || src.flip === true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  function paint(w, h, fn) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.textAlign = "center";
    x.textBaseline = "middle";
    fn(x);
    return c;
  }
  const MONO = "ui-monospace,Consolas,Menlo,monospace";
  const atlas = texture(paint(512, 512, (x) => {
    x.font = `700 92px ${MONO}`;
    [..."{}<>/;=()01#&[]+"].forEach((ch, i) => x.fillText(ch, (i % 4) * 128 + 64, ((i / 4) | 0) * 128 + 64));
  }));
  const sailArt = paint(512, 512, (x) => {
    x.font = `700 120px ${MONO}`;
    x.fillText("</>", 340, 330);
    x.fillRect(60, 446, 440, 10);
  });
  sailArt.flip = true;
  const sailTex = texture(sailArt);
  const blank = texture(paint(2, 2, () => {}));
  const shots = stops.map((s, i) => (isWork(i) ? { tex: null, asked: false, on: 0, color: hex(s.dataset.color) } : null));
  /* l'escale courante et ses voisines seulement : la page reste legere */
  function loadNear(i) {
    for (const k of [i, i + 1, i - 1, i + 2]) {
      const s = shots[k];
      if (!s || s.asked) continue;
      s.asked = true;
      const src = $("img", stops[k]).getAttribute("src");
      const img = new Image();
      img.onload = () => (s.tex = texture(img));
      img.onerror = () => console.warn("Capture introuvable :", src);
      img.src = small ? src.replace(".webp", "-sm.webp") : src;
    }
  }

  /* ---------- Mise en place des escales ---------- */
  const GAP = 15;
  let W = 1, H = 1, dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.4);
  let tall = false, th = 0.41, asp = 1, shift = 0;
  let cams = [], boats = [], cards = [];
  const path = (t) => {
    const n = boats.length - 1;
    const i = clamp(Math.floor(t), 0, n - 1);
    const f = clamp(t - i);
    const g = (k) => boats[clamp(k, 0, n)];
    const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    return [0, 1].map((k) =>
      0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f));
  };
  function layout() {
    W = innerWidth;
    H = innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    asp = W / H;
    tall = asp < 1.05;
    th = Math.tan(((tall ? 52 : 45) * Math.PI) / 360);
    shift = tall ? 0.34 : 0.1;
    cams = [];
    boats = [];
    cards = [];
    stops.forEach((_, i) => {
      const yaw = 0.1 * Math.sin(i * 1.3 + 1);
      const eye = [4 * Math.sin(i * 0.85), 2.3, -i * GAP];
      const f = [Math.sin(yaw), 0, -Math.cos(yaw)];
      const r = [Math.cos(yaw), 0, Math.sin(yaw)];
      const spot = (nx, d) => [eye[0] + f[0] * d + r[0] * nx * d * th * asp, eye[2] + f[2] * d + r[2] * nx * d * th * asp];
      cams.push({ eye, yaw });
      const side = kind[i] === "hero" || kind[i] === "contact" || kind[i] === "about";
      if (isWork(i)) {
        boats.push(tall ? spot(-0.28, 9.5) : spot(-0.2, 9.4));
        const d = tall ? 4.8 / (2 * th * asp * 0.9) : Math.max(4.8 / (2 * th * asp * 0.44), 3 / (2 * th * 0.6));
        const [x, z] = spot(tall ? 0 : 0.44, d);
        const y = eye[1] + (tall ? 0.12 : 0.05) * d * th;
        const a = yaw + (tall ? 0 : 0.16);
        cards[i] = { p: [x, y, z], x: [Math.cos(a), 0, Math.sin(a)], z: [-Math.sin(a), 0, Math.cos(a)] };
      } else boats.push(side ? (tall ? spot(0, 9) : spot(0.45, kind[i] === "about" ? 7.4 : 6.6)) : spot(tall ? 0 : 0.35, 13));
    });
    /* sillage : ruban pose sur l'eau, le long du trajet */
    const strip = [];
    const steps = (N - 1) * 26;
    for (let k = 0; k <= steps; k++) {
      const t = (k / steps) * (N - 1);
      const a = path(t);
      const b = path(Math.min(N - 1, t + 0.01));
      const c = path(Math.max(0, t - 0.01));
      const d = norm([b[0] - c[0], b[1] - c[1]]);
      for (const s of [-1, 1]) strip.push(a[0] - d[1] * s * 0.85, a[1] + d[0] * s * 0.85, t, s);
    }
    wake.fill(strip);
    onScroll();
  }
  addEventListener("resize", layout);

  /* ---------- Boucle de rendu ---------- */
  const C = {
    wood: hex("#6b3f24"), rail: hex("#1c6dff"), pants: hex("#1b2440"), shirt: hex("#8a1c48"), skin: hex("#7a4a2c"),
    hair: hex("#120d0c"), glass: hex("#1a4fd0"), pole: hex("#a8763f"), lamp: hex("#ffcf7a"), none: [0, 0, 0],
  };
  let now = goal = where(), time = 0, last = 0, cheer = 9, mx = 0, my = 0, px = 0, py = 0, slow = 0, frames = 0;
  let tint = hex("#2f7bff");
  let hit = [0, 0, 0];
  const BLUE = hex("#2f7bff");
  addEventListener("pointermove", (e) => {
    px = (e.clientX / W) * 2 - 1;
    py = (e.clientY / H) * 2 - 1;
  }, { passive: true });
  addEventListener("click", (e) => {
    if (e.target.closest("a,button,dialog,.panel")) return;
    if (Math.hypot(e.clientX - hit[0], e.clientY - hit[1]) < hit[2]) cheer = 0;
  });

  function drawBoat(M, ref, t) {
    const part = (m, geo, col, glow = C.none) => {
      set(P.mesh, { uM: mul(M, m), uC: col, uG: glow });
      draw(geo);
    };
    const I = place([0, 0, 0], [1, 1, 1]);
    use(P.mesh, { uRef: ref });
    part(I, hull, C.wood);
    part(I, rail, C.rail, [0.03, 0.16, 0.42]);
    part(limb([0.35, 0, 0], [0.35, 2.55, 0], 0.035), tube, C.pole);
    part(place([1.42, 0.92, 0], [0.085, 0.11, 0.085]), ball, C.lamp, [1, 0.72, 0.3]);
    part(limb([1.42, 0.45, 0], [1.42, 0.86, 0], 0.018), tube, C.pole);
    /* le piroguier */
    const up = cheer < 1.9 ? Math.sin((cheer / 1.9) * Math.PI) : 0;
    const hop = Math.abs(Math.sin(cheer * 5)) * 0.22 * up;
    const b = -0.72;
    const a = t * 1.5;
    const lean = Math.sin(a) * 0.05 * (1 - up);
    const Y = (y) => y + hop;
    for (const z of [-1, 1]) part(limb([b, 0.08 + hop, z * 0.12], [b, Y(0.74), z * 0.075], 0.088), tube, C.pants);
    part(place([b + lean, Y(1.0), 0], [0.155, 0.34, 0.205]), ball, C.shirt);
    part(limb([b + lean, Y(1.24), 0], [b + lean, Y(1.42), 0], 0.058), tube, C.skin);
    part(place([b + lean, Y(1.52), 0], [0.128, 0.16, 0.122]), ball, C.skin);
    part(place([b + lean - 0.018, Y(1.595), 0], [0.134, 0.108, 0.13]), ball, C.hair);
    for (const z of [-1, 1]) part(place([b + lean + 0.108, Y(1.535), z * 0.054], [0.03, 0.036, 0.046]), ball, C.glass, [0.02, 0.1, 0.3]);
    const top = mix3([b + 0.2 + Math.cos(a) * 0.1, 1.5, 0.3], [b + 0.05, 2.15 + hop, -0.55], up);
    const low = mix3([b + 0.32 + Math.cos(a) * 0.34, -0.12 + Math.max(0, Math.sin(a)) * 0.3, 0.52], [b + 0.05, 2.15 + hop, 0.85], up);
    part(limb(top, low, 0.022), tube, C.pole);
    part(place(low, up > 0.5 ? [0.09, 0.03, 0.2] : [0.1, 0.24, 0.025]), ball, C.pole);
    [[-1, 0.12], [1, 0.42]].forEach(([z, k]) => {
      const s = [b + lean, Y(1.2), z * 0.18];
      const hand = mix3(top, low, up > 0.5 ? (z < 0 ? 0.25 : 0.65) : k);
      const el = [(s[0] + hand[0]) / 2 + 0.03, (s[1] + hand[1]) / 2 - 0.09 * (1 - up), (s[2] + hand[2]) / 2 + z * 0.07];
      part(limb(s, el, 0.06), tube, C.shirt);
      part(limb(el, hand, 0.046), tube, C.skin);
      part(place(hand, [0.05, 0.05, 0.05]), ball, C.skin);
    });
    use(P.card, { uRef: ref, uSail: 1, uM: mul(M, basis([0.5, 0, 0], [0, 0.8, 0], [0, 0, 1], [-0.17, 1.7, 0])) });
    gl.bindTexture(gl.TEXTURE_2D, sailTex);
    draw(sail);
    set(P.card, { uSail: 0 });
  }

  function frame(ms) {
    requestAnimationFrame(frame);
    const gap = ms - last;
    last = ms;
    if (document.hidden || dialog.open || gap > 1000) return;
    const dt = Math.min(0.05, gap / 1000);
    time += dt;
    cheer += dt;
    now += (goal - now) * (1 - Math.exp(-dt * 6));
    if (Math.abs(goal - now) > 4) now = goal;
    /* telephone lent : on baisse la definition, jamais la fluidite */
    if (++frames > 40) slow = gap > 34 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 24 && dpr > 0.6) {
      dpr = Math.max(0.6, dpr * 0.8);
      slow = 0;
      layout();
    }
    const i = clamp(Math.floor(now), 0, N - 2);
    const raw = clamp(now - i);
    const f = raw * 0.35 + smooth(raw) * 0.65;
    const near = Math.round(now);
    const moving = Math.sin(f * Math.PI);
    loadNear(near);
    tint = mix3(tint, shots[near]?.color || BLUE, 1 - Math.exp(-dt * 2));
    mx += (px - mx) * (1 - Math.exp(-dt * 3));
    my += (py - my) * (1 - Math.exp(-dt * 3));

    const A = cams[i];
    const B = cams[i + 1];
    const eye = mix3(A.eye, B.eye, f);
    eye[0] += mx * 0.3;
    eye[1] = Math.max(1, eye[1] - my * 0.18 + moving * 0.5 + Math.sin(time * 0.5) * 0.04);
    const yaw = mix(A.yaw, B.yaw, f);
    const F = [Math.sin(yaw), 0, -Math.cos(yaw)];
    const R = [Math.cos(yaw), 0, Math.sin(yaw)];
    const lens = [th * asp, th];
    const zn = 0.1;
    const zf = 200;
    const view = new Float32Array([R[0], 0, -F[0], 0, 0, 1, 0, 0, R[2], 0, -F[2], 0,
      -(R[0] * eye[0] + R[2] * eye[2]), -eye[1], F[0] * eye[0] + F[2] * eye[2], 1]);
    const proj = new Float32Array([1 / lens[0], 0, 0, 0, 0, 1 / lens[1], 0, 0, 0, -shift, -(zf + zn) / (zf - zn), -1, 0, 0, (-2 * zf * zn) / (zf - zn), 0]);
    const VP = mul(proj, view);
    const az = tall ? -0.1 : -0.3;
    const el = tall ? 0.24 : 0.27;
    const moon = [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)];

    /* pirogue */
    const pos = path(i + f);
    const ahead = path(Math.min(N - 1, i + f + 0.03));
    const back = path(Math.max(0, i + f - 0.03));
    const dir = norm([ahead[0] - back[0], ahead[1] - back[1]]);
    const rest = Math.atan2(0.42, 0.9) - yaw;
    const ang = mix(rest, Math.atan2(-dir[1], dir[0]), moving * 0.6);
    const size = 1.05;
    const roll = Math.sin(time * 1.1) * 0.03;
    const ca = Math.cos(ang) * size;
    const sa = Math.sin(ang) * size;
    const bob = Math.sin(time * 1.3) * 0.035;
    const boat = (s) => basis([ca, roll * s, -sa], [-roll * ca, size * s, roll * sa], [sa, 0, ca], [pos[0], bob * s, pos[1]]);
    const M = boat(1);
    const lamp = at(M, [1.42, 0.92, 0]);
    const torso = at(M, [-0.72, 1.1, 0]);
    const q = [0, 1, 3].map((r) => VP[r] * torso[0] + VP[4 + r] * torso[1] + VP[8 + r] * torso[2] + VP[12 + r]);
    hit = [((q[0] / q[2]) * 0.5 + 0.5) * W, (0.5 - (q[1] / q[2]) * 0.5) * H, clamp((H * 0.9) / (q[2] * th * 2), 44, 160)];

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    const shared = { uT: time, uTint: tint, uMoon: moon, uE: eye, uVP: VP, uLamp: lamp, uPx: (canvas.height / th) * 0.5 * 1.6 };
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    use(P.back, { ...shared, uR: R, uF: F, uLens: lens, uShift: shift });
    draw(full);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const drawCards = (ref) => {
      for (let k = Math.min(N - 1, i + 4); k >= i; k--) {
        const c = cards[k];
        if (!c) continue;
        const s = shots[k];
        const y = c.p[1] + Math.sin(time * 0.6 + k) * 0.05;
        set(P.card, {
          uM: basis(c.x.map((v) => v * 2.4), [0, ref ? -1.5 : 1.5, 0], c.z, [c.p[0], ref ? -y : y, c.p[2]]),
          uC: s.color, uOn: s.on, uHas: s.tex ? 1 : 0,
        });
        gl.bindTexture(gl.TEXTURE_2D, s.tex || blank);
        draw(quad);
      }
    };
    shots.forEach((s, k) => s && (s.on = mix(s.on, Math.abs(now - k) < 0.5 ? 1 : 0, 1 - Math.exp(-dt * 4))));
    use(P.card, { ...shared, uRef: 1, uSail: 0 });
    drawCards(true);
    gl.enable(gl.DEPTH_TEST);
    use(P.mesh, shared);
    drawBoat(boat(-1), 1, time);
    gl.depthMask(false);
    gl.blendFunc(gl.ONE, gl.ONE);
    use(P.wake, { ...shared, uAt: i + f });
    draw(wake);
    gl.depthMask(true);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    drawBoat(M, 0, time);
    gl.depthMask(false);
    gl.bindTexture(gl.TEXTURE_2D, atlas);
    use(P.dot, { ...shared, uB: -1 });
    draw(glyphs);
    if (cheer < 2.6) {
      set(P.dot, { uB: cheer, uO: torso });
      draw(spray);
    }
    /* les captures passent devant les signes : elles restent lisibles */
    use(P.card, { ...shared, uRef: 0, uSail: 0 });
    drawCards(false);
  }

  /* memoire graphique saturee ou effet refuse : on repasse en version legere */
  const giveUp = () => {
    writePrefs({ view: "light" });
    if (readPrefs().view === "light") location.reload();
  };
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    giveUp();
  });
  gl.clearColor(0, 0, 0, 1);
  layout();
  now = goal;
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  try {
    for (const prog of Object.values(P)) {
      do await new Promise((done) => setTimeout(done, 16));
      while (parallel && !gl.isContextLost() && !gl.getProgramParameter(prog.p, parallel.COMPLETION_STATUS_KHR));
      finish(prog);
    }
  } catch (error) {
    console.error("Decor 3D indisponible :", error);
    giveUp();
    return;
  }
  requestAnimationFrame(frame);
})();
