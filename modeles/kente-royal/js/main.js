/* Tapvite demo template */
(() => {
  "use strict";

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  const intro = $("#intro");
  const envelope = $("#envelope");
  const invite = $("#invite");
  const music = $("#music");
  const musicBtn = $("#musicBtn");
  const toastEl = $("#toast");

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  /* ---------- Feuillages dorés (comme sur l'affiche) ---------- */
  function branchSVG(seed) {
    let s = seed;
    const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    const pt = (t) => { // courbe de la branche
      const u = 1 - t;
      return [u * u * 10 + 2 * u * t * 120 + t * t * 175, u * u * 10 + 2 * u * t * 25 + t * t * 120];
    };
    let out = `<path d="M10 10 Q120 25 175 120" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`;
    for (let i = 1; i <= 9; i++) {
      const t = i / 10;
      const [x, y] = pt(t);
      const [x2, y2] = pt(t + 0.01);
      const ang = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI;
      for (const side of [-1, 1]) {
        if (i === 9 && side === 1) continue;
        const len = 20 + rnd() * 12 - t * 6;
        const a = ang + side * (42 + rnd() * 14);
        out += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})"><g class="leaf-sway" style="--dl:${(rnd() * 2).toFixed(2)}s">
          <path d="M0 0 Q${len * 0.5} ${-len * 0.36} ${len} 0 Q${len * 0.5} ${len * 0.36} 0 0Z" fill="currentColor" fill-opacity="${(0.55 + rnd() * 0.35).toFixed(2)}"/>
          <path d="M1 0 L${len * 0.85} 0" stroke="#fbf7ef" stroke-opacity=".6" stroke-width=".7"/></g></g>`;
      }
    }
    return `<svg viewBox="0 0 200 200" aria-hidden="true">${out}</svg>`;
  }
  $$("[data-leaves]").forEach((el, i) => (el.innerHTML = branchSVG(11 + i * 29)));

  /* =========================================================
     Effets : cœurs, cadeaux, alliances, petites cartes, fleurs, étincelles, losanges kente.
     Ils jaillissent sous le doigt ou la souris, et quelques-uns montent en continu.
     ========================================================= */
  const canvas = $("#fx");
  const ctx = canvas.getContext("2d");
  const HEART = new Path2D("M12 21.2s-7.6-4.6-9.7-9.3C.8 8.5 3 4.4 6.7 4.4c2.1 0 3.6 1.2 4.4 2.7.2.3.5.3.7 0 .8-1.5 2.3-2.7 4.4-2.7 3.7 0 5.9 4.1 4.4 7.5-2.1 4.7-8.6 9.3-8.6 9.3z");
  const KENTE = ["#d62b2b", "#1f8a3a", "#f2c230", "#2c4fa3"];
  const WARM = ["#c0582f", "#b8892e", "#e2c071", "#d9534f", "#5b3a1e", "#e8a07a"];
  const TYPES = ["heart", "heart", "heart", "gift", "gift", "ring", "card", "sparkle", "sparkle", "flower", "kente"];
  let W = 0, H = 0, DPR = 1;
  const parts = [];
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
  }
  resize();

  function add(x, y, opts = {}) {
    if (parts.length > 260) return;
    const type = opts.type || pick(TYPES);
    const a = opts.angle != null ? opts.angle : rand(0, Math.PI * 2);
    const sp = opts.speed != null ? opts.speed : rand(0.6, 2.6);
    parts.push({
      type, x, y,
      vx: Math.cos(a) * sp + (opts.vx || 0),
      vy: Math.sin(a) * sp - rand(0.4, 1.2) + (opts.vy || 0),
      g: opts.g != null ? opts.g : -0.012, // légère poussée vers le haut
      size: opts.size || (type === "sparkle" ? rand(6, 12) : rand(12, 22)),
      rot: rand(-0.6, 0.6),
      vr: rand(-0.06, 0.06),
      color: type === "heart" ? pick(["#c0582f", "#d9534f", "#e2c071", "#b8892e", "#e8a07a"]) : type === "kente" ? pick(KENTE) : pick(WARM),
      color2: pick(KENTE),
      life: opts.life || rand(70, 120),
      age: 0,
      wob: rand(0, Math.PI * 2),
    });
  }

  function drawHeart(p) {
    const s = p.size / 24;
    ctx.scale(s, s); ctx.translate(-12, -12.5);
    ctx.fillStyle = p.color; ctx.fill(HEART);
    ctx.fillStyle = "rgba(255,255,255,.4)";
    ctx.beginPath(); ctx.ellipse(7.5, 8.5, 2.2, 1.3, -0.6, 0, Math.PI * 2); ctx.fill();
  }
  function drawGift(p) {
    const s = p.size, h = s / 2;
    ctx.fillStyle = p.color; ctx.fillRect(-h, -h * 0.6, s, s * 0.8);
    ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(-h, -h * 0.6, s, s * 0.18);
    ctx.fillStyle = p.color2; // ruban kente
    ctx.fillRect(-s * 0.09, -h * 0.6, s * 0.18, s * 0.8);
    ctx.fillRect(-h, -h * 0.15, s, s * 0.14);
    ctx.strokeStyle = p.color2; ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.ellipse(-s * 0.16, -h * 0.75, s * 0.15, s * 0.1, -0.5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(s * 0.16, -h * 0.75, s * 0.15, s * 0.1, 0.5, 0, Math.PI * 2); ctx.stroke();
  }
  function drawRing(p) {
    const r = p.size * 0.38;
    ctx.lineWidth = r * 0.32;
    const g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, "#fff1b8"); g.addColorStop(0.5, "#c99a3c"); g.addColorStop(1, "#8c621a");
    ctx.strokeStyle = g;
    ctx.beginPath(); ctx.arc(0, r * 0.2, r, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#e9f4ff"; // la pierre
    ctx.beginPath(); ctx.moveTo(0, -r * 1.35); ctx.lineTo(r * 0.38, -r * 0.92); ctx.lineTo(0, -r * 0.62); ctx.lineTo(-r * 0.38, -r * 0.92); ctx.closePath(); ctx.fill();
  }
  function drawCard(p) { // petite carte d'invitation
    const w = p.size, h = p.size * 0.72;
    ctx.fillStyle = "#fbf7ef"; ctx.strokeStyle = "#b8892e"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(0, h * 0.08); ctx.lineTo(w / 2, -h / 2); ctx.stroke();
    ctx.fillStyle = "#c0582f"; ctx.beginPath(); ctx.arc(0, h * 0.08, w * 0.1, 0, Math.PI * 2); ctx.fill();
  }
  function drawSparkle(p) {
    const r = p.size / 2;
    ctx.fillStyle = p.age % 20 < 10 ? "#f3dc94" : "#c99a3c";
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.quadraticCurveTo(0, 0, r, 0); ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0); ctx.quadraticCurveTo(0, 0, 0, -r); ctx.fill();
  }
  function drawFlower(p) {
    const r = p.size / 2;
    ctx.fillStyle = "#fff4d6";
    for (let i = 0; i < 5; i++) {
      ctx.rotate((Math.PI * 2) / 5);
      ctx.beginPath(); ctx.ellipse(0, -r * 0.55, r * 0.33, r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#c99a3c"; ctx.beginPath(); ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2); ctx.fill();
  }
  function drawKente(p) { // losange kente
    const r = p.size / 2;
    ctx.fillStyle = "#f2c230";
    ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r, 0); ctx.lineTo(0, r); ctx.lineTo(-r, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = p.color === "#f2c230" ? "#2c4fa3" : p.color;
    ctx.beginPath(); ctx.moveTo(0, -r * 0.55); ctx.lineTo(r * 0.55, 0); ctx.lineTo(0, r * 0.55); ctx.lineTo(-r * 0.55, 0); ctx.closePath(); ctx.fill();
  }
  const DRAW = { heart: drawHeart, gift: drawGift, ring: drawRing, card: drawCard, sparkle: drawSparkle, flower: drawFlower, kente: drawKente };

  let running = false, last = 0, ambientAcc = 0;
  let ambientRate = 0.5; // objets par seconde qui montent du bas
  function frame(now) {
    const dt = Math.min((now - last) / 16.67, 3);
    last = now;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);

    ambientAcc += (ambientRate * dt) / 60;
    while (ambientAcc >= 1) {
      ambientAcc--;
      add(rand(0, W), H + 20, { type: pick(["heart", "heart", "sparkle", "gift", "flower", "kente"]), angle: -Math.PI / 2 + rand(-0.3, 0.3), speed: rand(0.6, 1.3), g: -0.004, life: rand(380, 520), size: rand(9, 18) });
    }

    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.age += dt;
      if (p.age >= p.life) { parts.splice(i, 1); continue; }
      p.vy += p.g * dt;
      p.vx *= Math.pow(0.985, dt);
      p.vy *= Math.pow(0.99, dt);
      p.x += (p.vx + Math.sin(p.age * 0.05 + p.wob) * 0.25) * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      const k = p.age / p.life;
      const a = k < 0.1 ? k / 0.1 : k > 0.65 ? 1 - (k - 0.65) / 0.35 : 1;
      const sc = k < 0.12 ? 0.4 + (k / 0.12) * 0.6 : 1;
      ctx.save();
      ctx.globalAlpha = Math.max(0, a);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(sc, sc);
      DRAW[p.type](p);
      ctx.restore();
    }
    if (running) requestAnimationFrame(frame);
  }
  function startFx() {
    if (running || reduceMotion) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) running = false; else startFx(); });
  window.addEventListener("resize", resize);
  startFx();

  function burst(x, y, n, power = 4) {
    for (let i = 0; i < n; i++) add(x, y, { speed: rand(1.5, power), life: rand(80, 140) });
  }

  // Au mouvement : une pluie de petits objets sous le doigt ou la souris
  let lx = 0, ly = 0, lastEmit = 0;
  function onMove(e) {
    if (reduceMotion) return;
    const now = performance.now();
    const dx = e.clientX - lx, dy = e.clientY - ly;
    const dist = Math.hypot(dx, dy);
    if (dist < 10 || now - lastEmit < 28) return;
    lastEmit = now;
    const n = dist > 60 ? 3 : dist > 25 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      add(e.clientX + rand(-6, 6), e.clientY + rand(-6, 6), {
        angle: Math.atan2(-dy, -dx) + rand(-1, 1), // ils partent à l'opposé du geste
        speed: rand(0.6, 2),
        size: rand(10, 18),
      });
    }
    lx = e.clientX; ly = e.clientY;
  }
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", (e) => {
    lx = e.clientX; ly = e.clientY;
    if (reduceMotion || e.target.closest("a, button")) return;
    burst(e.clientX, e.clientY, 14, 4.5);
  }, { passive: true });

  /* ---------- Apparitions au défilement ---------- */
  function startReveal() {
    const groups = new Map();
    $$(".r").forEach((el) => {
      const parent = el.closest("section") || document.body;
      const list = groups.get(parent) || [];
      el.style.setProperty("--d", `${Math.min(list.length * 0.1, 0.6)}s`);
      list.push(el);
      groups.set(parent, list);
    });
    if (!("IntersectionObserver" in window)) { $$(".r").forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    $$(".r").forEach((el) => io.observe(el));
  }

  /* ---------- Citation qui s'écrit mot à mot au défilement ---------- */
  const quote = $("#quote");
  const ACCENT = /(union|amour)/i;
  quote.innerHTML = quote.textContent.trim().split(/\s+/).map((w) => `<span class="w${ACCENT.test(w) ? " w--accent" : ""}">${w}</span>`).join(" ");
  const words = $$(".w", quote);

  /* ---------- Défilement : progression, parallaxe, citation ---------- */
  const progress = $("#progress");
  const img = $("#parallaxImg");
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      if (!reduceMotion) img.style.transform = `translate3d(0, ${Math.min(y, H) * 0.06}px, 0)`;
      const r = quote.getBoundingClientRect();
      const k = (H * 0.85 - r.top) / (H * 0.45 + r.height * 0.5);
      const on = reduceMotion ? words.length : Math.round(Math.max(0, Math.min(1, k)) * words.length);
      words.forEach((w, i) => w.classList.toggle("is-on", i < on));
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Ouverture de l'enveloppe ---------- */
  function showInvite(targetId) {
    invite.hidden = false;
    document.body.classList.remove("is-locked");
    document.body.classList.add("is-reading");
    ambientRate = 0.35;
    startReveal();
    const target = targetId && document.getElementById(targetId);
    window.scrollTo(0, target ? target.offsetTop - 20 : 0);
    onScroll();
  }
  let opened = false;
  envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    envelope.classList.add("is-open");
    intro.classList.add("is-opening");
    playMusic();
    if (!reduceMotion) {
      const s = $(".envelope__seal").getBoundingClientRect();
      const cx = s.left + s.width / 2, cy = s.top + s.height / 2;
      burst(cx, cy, 36, 6);
      setTimeout(() => burst(cx, cy - 60, 24, 5), 650);
      setTimeout(() => burst(cx, cy - 120, 18, 4), 1300);
    }
    setTimeout(() => {
      intro.classList.add("is-leaving");
      showInvite(null);
      setTimeout(() => (intro.hidden = true), 1000);
    }, reduceMotion ? 300 : 2300);
  });

  // Lien direct (#infos, #dresscode…) : on saute l'enveloppe
  const hashEl = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (hashEl && invite.contains(hashEl)) {
    opened = true;
    intro.hidden = true;
    showInvite(hashEl.id);
  }

  /* ---------- Survol de la photo (ordinateur) ---------- */
  const arch = $("#tilt");
  if (finePointer && !reduceMotion) {
    arch.addEventListener("pointermove", (e) => {
      const r = arch.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      arch.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
    });
    arch.addEventListener("pointerleave", () => (arch.style.transform = ""));
  }
  // Onde au clic sur les boutons
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn, .phone");
    if (!btn || reduceMotion) return;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const span = document.createElement("span");
    span.className = "ripple";
    span.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    if (getComputedStyle(btn).position === "static") btn.style.position = "relative";
    btn.style.overflow = "hidden";
    btn.appendChild(span);
    setTimeout(() => span.remove(), 700);
  });

  /* ---------- Dress code : toucher une couleur ---------- */
  const NAMES = { "#fbf8f2": "Blanc", "#c0582f": "Terracotta", "#5b3a1e": "Marron" };
  $$(".swatch").forEach((sw) => sw.addEventListener("click", () => {
    $$(".swatch").forEach((o) => o.classList.toggle("is-picked", o === sw));
    const c = sw.dataset.color;
    const r = $(".swatch__fabric", sw).getBoundingClientRect();
    if (!reduceMotion) {
      for (let i = 0; i < 16; i++) {
        add(r.left + r.width / 2, r.top + r.height / 2, { type: pick(["heart", "heart", "sparkle", "gift"]), speed: rand(1.5, 4.5), life: rand(70, 110) });
        const p = parts[parts.length - 1];
        if (p && p.type !== "sparkle") { p.color = c === "#fbf8f2" ? "#efe3cc" : c; p.color2 = "#b8892e"; }
      }
    }
    toast(`Couleur ${NAMES[c] || ""} : à porter le jour J`);
  }));

  /* ---------- Compte à rebours ---------- */
  const infos = $("#infos");
  const target = new Date(infos.dataset.date).getTime();
  const cd = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      $("#countdown").hidden = true;
      const done = $("#countdownDone");
      const sameDay = new Date().toDateString() === new Date(target).toDateString();
      done.textContent = sameDay ? "C'est aujourd'hui ! Nous avons hâte de vous accueillir." : "La cérémonie a été célébrée. Merci pour votre présence et vos bénédictions.";
      done.hidden = false;
      $("#calBtn").hidden = !sameDay;
      return false;
    }
    const s = Math.floor(diff / 1000);
    const vals = { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
    for (const k in vals) {
      const txt = k === "d" ? String(vals[k]) : pad(vals[k]);
      if (cd[k].textContent !== txt) {
        cd[k].textContent = txt;
        if (!reduceMotion) { cd[k].classList.remove("tick"); void cd[k].offsetWidth; cd[k].classList.add("tick"); }
      }
    }
    return true;
  }
  if (tick()) { const t = setInterval(() => { if (!tick()) clearInterval(t); }, 1000); }

  /* ---------- Agenda (.ics) ---------- */
  $("#calBtn").addEventListener("click", () => {
    const f = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Kevin et Grâce//Invitation//FR", "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:dot-kevin-grace-20270717@invitation",
      `DTSTAMP:${f(new Date())}`,
      `DTSTART:${f(new Date(target))}`,
      `DTEND:${f(new Date(target + 6 * 3600e3))}`,
      "SUMMARY:Mariage coutumier de Kevin & Grâce (cérémonie de dot)",
      "LOCATION:Cocody Riviera (Villa des Fêtes)\\, Abidjan",
      `DESCRIPTION:Dress code : blanc\\, terracotta\\, marron. Invitation : ${location.href.split("#")[0]}`,
      "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "mariage-kevin-grace.ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  });

  /* ---------- Partage, message, retour en haut ---------- */
  let toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2400);
  }
  async function share() {
    const data = {
      title: "Kevin & Grâce · Mariage coutumier",
      text: "Les familles Kouamé & Yao vous convient au mariage coutumier de Kevin & Grâce, samedi 17 juillet 2027 à 13h, Cocody Riviera (Villa des Fêtes).",
      url: location.href.split("#")[0],
    };
    if (navigator.share) { try { await navigator.share(data); } catch (_) { /* annulé */ } return; }
    try { await navigator.clipboard.writeText(data.url); toast("Lien de l'invitation copié"); }
    catch (_) { toast(data.url); }
  }
  $("#shareBtn").addEventListener("click", share);
  $("#shareBtn2").addEventListener("click", share);
  $("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ---------- Musique de fond ---------- */
  const MUSIC_VOL = 0.5;
  let musicReady = false, fadeRaf = 0;
  if (music.dataset.src) {
    music.src = music.dataset.src;
    musicReady = true;
    musicBtn.hidden = false;
    music.addEventListener("error", () => { musicReady = false; musicBtn.hidden = true; });
  }
  function fadeTo(to, ms, done) {
    cancelAnimationFrame(fadeRaf);
    const from = music.volume, t0 = performance.now();
    const step = (t) => {
      const k = Math.max(0, Math.min(1, (t - t0) / ms));
      music.volume = from + (to - from) * k;
      if (k < 1) fadeRaf = requestAnimationFrame(step); else if (done) done();
    };
    fadeRaf = requestAnimationFrame(step);
  }
  function setMusicState(on) {
    musicBtn.classList.toggle("is-on", on);
    musicBtn.setAttribute("aria-pressed", on ? "true" : "false");
    const label = on ? "Couper la musique" : "Écouter la musique";
    musicBtn.setAttribute("aria-label", label);
    musicBtn.title = label;
  }
  setMusicState(false);
  function playMusic() {
    if (!musicReady || !music.paused) return;
    music.volume = 0;
    music.play().then(() => { setMusicState(true); fadeTo(MUSIC_VOL, 2000); }).catch(() => {});
  }
  function stopMusic() { setMusicState(false); fadeTo(0, 500, () => music.pause()); }
  musicBtn.addEventListener("click", () => {
    musicBtn.dataset.touched = "1";
    if (musicBtn.classList.contains("is-on")) stopMusic(); else playMusic();
  });
  if (intro.hidden && musicReady) {
    const first = (e) => {
      if (e.target.closest && e.target.closest("#musicBtn")) return;
      if (!musicBtn.dataset.touched) playMusic();
    };
    ["pointerdown", "keydown"].forEach((ev) => document.addEventListener(ev, first, { once: true, capture: true }));
  }
})();
