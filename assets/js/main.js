/* Tapvite · Tap. Open. Celebrate. */
(() => {
  "use strict";

  /* =========================================================
     SETTINGS: edit these lines
     ========================================================= */
  const CONFIG = {
    // WhatsApp number in international format, digits only (e.g. "2250700000000").
    whatsapp: "",
    // Prices shown on the plans. Leave empty to show "Sur devis / On quote".
    prices: { essentiel: "", premium: "", prestige: "" },
  };

  const MODELS = [
    {
      slug: "lanternes", name: "Nuit de Lanternes", lang: "EN",
      bg: "linear-gradient(180deg,#c98a45,#f6e3c6)", env: "#5b1626", seal: "#e2b257",
      swatches: ["#5b1626", "#c98a45", "#e2b257", "#fff8ec"],
      tags: { fr: ["Nikah", "Musulman"], en: ["Nikah", "Muslim"] },
      desc: {
        fr: "Coucher de soleil doré, lanternes qui se balancent comme de vrais pendules, croissants et étoiles qui fuient le doigt. Programme sur trois jours.",
        en: "Golden sunset, lanterns that swing like real pendulums, crescents and stars that shy away from your finger. Three-day programme.",
      },
    },
    {
      slug: "velours-bordeaux", name: "Velours Bordeaux", lang: "FR",
      bg: "linear-gradient(160deg,#5a1119,#24050a)", env: "#7a1d24", seal: "#e0b04e",
      swatches: ["#3d0a10", "#7a1d24", "#e0b04e", "#fff6e3"],
      tags: { fr: ["Mariage musulman", "Programme"], en: ["Muslim wedding", "Programme"] },
      desc: {
        fr: "Velours bordeaux et or, Bismillah, frise du programme qui se remplit au défilement, invocation pour les mariés. Les cœurs suivent la souris.",
        en: "Burgundy velvet and gold, Bismillah, a programme timeline that fills as you scroll, a du'a for the couple. Hearts follow the mouse.",
      },
    },
    {
      slug: "kente-royal", name: "Kente Royal", lang: "FR",
      bg: "linear-gradient(180deg,#f8efe1,#d9a36b)", env: "#5b3a1e", seal: "#d4a017",
      swatches: ["#5b3a1e", "#c0582f", "#d4a017", "#fbf8f2"],
      tags: { fr: ["Dot", "Coutumier"], en: ["Dowry", "Traditional"] },
      desc: {
        fr: "Bande kente, cadeaux, alliances et cartes qui jaillissent au moindre mouvement, citation qui s'écrit mot à mot, dress code interactif.",
        en: "Kente band, gifts, rings and cards bursting out with every move, a quote that writes itself word by word, interactive dress code.",
      },
    },
    {
      slug: "terre-cuite", name: "Terre Cuite", lang: "FR",
      bg: "linear-gradient(180deg,#f6e6cf,#e7b98f)", env: "#c0582f", seal: "#b8862f",
      swatches: ["#c0582f", "#e8b47a", "#b8862f", "#fdf7ee"],
      tags: { fr: ["Fiançailles", "Coutumier"], en: ["Engagement", "Traditional"] },
      desc: {
        fr: "Ivoire et terre cuite, fleurs dessinées à la main, cœurs qui montent doucement, compte à rebours et ajout au calendrier.",
        en: "Ivory and terracotta, hand-drawn flowers, softly rising hearts, countdown and add-to-calendar.",
      },
    },
  ];

  const I18N = {
    fr: {},
    en: {
      "nav.models": "Templates", "nav.how": "How it works", "nav.plans": "Plans",
      "cta.order": "Order", "cta.models": "See the templates", "cta.wa": "Chat on WhatsApp", "cta.pick": "Choose",
      "cta.thisModel": "I want this design", "cta.demo": "Live demo", "cta.demoShort": "Demo", "cta.choose": "Choose it",
      "hero.kicker": "Digital invitations · worldwide",
      "hero.t1": "Invitations", "hero.t2": "that open", "hero.t3": "like magic.",
      "hero.lead": "Your invitation becomes an animated website: an envelope to tap, music, the programme, directions and a countdown. One link to share on WhatsApp, and your guests, wherever they are, feel the moment.",
      "facts.delivery": "delivery", "facts.link": "link to share", "facts.music": "music & animations",
      "env.names": "Your names here", "env.sub": "You are invited", "env.hint": "Tap the envelope", "env.aria": "Open the envelope",
      "models.eyebrow": "01 · Templates", "models.t1": "Choose your", "models.t2": "world",
      "models.lead": "Each template is a real animated website. Open the demo, tap the envelope, move your mouse or finger: this is exactly what your guests will see.",
      "custom.title": "Made to measure", "custom.desc": "Send us your poster or your idea: we create a one-of-a-kind invitation in your colours.", "custom.tags": "Any event",
      "custom.visual": "Your poster,<br>your idea",
      "how.eyebrow": "02 · How it works", "how.t1": "From your poster", "how.t2": "to your link",
      "how.s1.t": "Choose", "how.s1.p": "A template from the gallery, or simply send your poster: we take it from there.",
      "how.s2.t": "Send your details", "how.s2.p": "Names, dates, places, photo, contacts… straight on WhatsApp.",
      "how.s3.t": "We build, you approve", "how.s3.p": "You get a preview and we fine-tune the details with you.",
      "how.s4.t": "Share", "how.s4.p": "Your link and a QR code to print on your cards. Your guests just tap.",
      "plans.eyebrow": "03 · Plans", "plans.t1": "A plan for", "plans.t2": "every celebration", "plans.popular": "Most popular",
      "plan.e1": "Animated envelope to open", "plan.e2": "One page: names, date, venue", "plan.e3": "Background music", "plan.e4": "Google Maps directions", "plan.e5": "Countdown",
      "plan.p0": "Everything in Essentiel, plus:", "plan.p1": "Multi-day programme", "plan.p2": "Interactive animations (mouse & touch)", "plan.p3": "Couple photo, dress code", "plan.p4": "Add to calendar & sharing", "plan.p5": "Printable QR code",
      "plan.x0": "Everything in Premium, plus:", "plan.x1": "100% custom design", "plan.x2": "Bilingual (e.g. English / French)", "plan.x3": "RSVP", "plan.x4": "Photo gallery", "plan.x5": "Express delivery",
      "plans.note": "Wedding, dowry, nikah, engagement, naming ceremony, birthday, opening, tribute… tell us your event.",
      "order.eyebrow": "04 · Order", "order.t1": "Let's talk about", "order.t2": "your celebration",
      "order.lead": "Fill in these few lines: your message opens straight in WhatsApp, ready to send. We reply quickly.",
      "order.note": "No account to create, no online payment: everything happens in the chat.",
      "f.name": "Your first name", "f.event": "Type of event", "f.model": "Template", "f.plan": "Plan", "f.date": "Event date", "f.city": "City / country", "f.msg": "A word about your project (optional)", "f.send": "Send on WhatsApp",
      "ev.wedding": "Wedding", "ev.nikah": "Muslim wedding (Nikah)", "ev.dot": "Traditional wedding / Dowry", "ev.engage": "Engagement", "ev.baptism": "Naming ceremony", "ev.birthday": "Birthday", "ev.tribute": "Tribute / Funeral", "ev.other": "Other",
      "faq.eyebrow": "05 · Questions", "faq.t1": "You may be", "faq.t2": "wondering…",
      "faq.q1": "Do my guests need to install an app?", "faq.a1": "No. It's a simple link that opens on phone, tablet or computer, anywhere in the world.",
      "faq.q2": "How long until I get my invitation?", "faq.a2": "Usually 24 to 72 hours after we receive all your details. Faster with express delivery.",
      "faq.q3": "Can you start from my own poster?", "faq.a3": "Yes, it's our speciality: send your poster and we carry over its colours, text and style.",
      "faq.q4": "What about the music?", "faq.a4": "We pick a royalty-free melody that suits your event with you: gentle, joyful, traditional or spiritual.",
      "faq.q5": "How does payment work?", "faq.a5": "We discuss it on WhatsApp: mobile money, bank transfer or another method depending on your country.",
      "footer.by": "Designed and built by",
      "status.demos": "demos", "status.theme": "colour", "status.lang": "language",
      "viewer.full": "Open full screen", "viewer.close": "Close", "themes.label": "Site colour",
      "price.quote": "On quote", "price.from": "from",
      "toast.noNumber": "WhatsApp number not set yet", "toast.name": "Please enter your first name",
      "msg.hello": "Hello Tapvite! 👋", "msg.name": "My name is", "msg.event": "Event", "msg.model": "Template", "msg.plan": "Plan", "msg.date": "Date", "msg.city": "City", "msg.more": "Details", "msg.custom": "Made to measure",
      "section.home": "home",
    },
  };
  // French is written in the HTML; keep a copy so we can switch back
  const FR_EXTRA = {
    "cta.demo": "Démo en direct", "cta.demoShort": "Démo", "cta.choose": "Le choisir",
    "custom.title": "Sur mesure", "custom.desc": "Envoyez-nous votre affiche ou votre idée : on crée une invitation unique, à vos couleurs.", "custom.tags": "Tout événement",
    "custom.visual": "Votre affiche,<br>votre idée",
    "price.quote": "Sur devis", "price.from": "dès",
    "toast.noNumber": "Numéro WhatsApp pas encore configuré", "toast.name": "Indiquez votre prénom",
    "msg.hello": "Bonjour Tapvite ! 👋", "msg.name": "Je m'appelle", "msg.event": "Événement", "msg.model": "Modèle", "msg.plan": "Formule", "msg.date": "Date", "msg.city": "Ville", "msg.more": "Détails", "msg.custom": "Sur mesure",
    "section.home": "accueil",
  };

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  let lang = "fr";
  const t = (key) => (lang === "en" ? I18N.en[key] : I18N.fr[key] ?? FR_EXTRA[key]) ?? FR_EXTRA[key] ?? key;

  /* ---------- Model cards ---------- */
  const modelsEl = $("#models");
  function renderModels() {
    modelsEl.innerHTML = MODELS.map((m, i) => `
      <article class="model r" style="--d:${(i % 3) * 0.1}s">
        <div class="model__visual" style="--bg:${m.bg};--env:${m.env};--seal:${m.seal}" data-open="${m.slug}" role="button" tabindex="0" aria-label="${t("cta.demo")} · ${m.name}">
          <img src="modeles/${m.slug}/assets/img/couple.svg" alt="" loading="lazy">
          <span class="model__env"></span>
          <span class="model__num">0${i + 1} · ${m.lang}</span>
          <span class="model__play"><svg><use href="#i-eye"/></svg>${t("cta.demo")}</span>
        </div>
        <div class="model__body">
          <div class="model__tags">${m.tags[lang].map((x) => `<span>${x}</span>`).join("")}</div>
          <h3 class="model__name">${m.name}</h3>
          <p class="model__desc">${m.desc[lang]}</p>
          <div class="model__swatches">${m.swatches.map((c) => `<i style="background:${c}"></i>`).join("")}</div>
          <div class="model__actions">
            <button class="btn btn--ghost" type="button" data-open="${m.slug}"><svg><use href="#i-eye"/></svg>${t("cta.demoShort")}</button>
            <a class="btn" href="#commander" data-pick-model="${m.slug}">${t("cta.choose")}<svg><use href="#i-arrow"/></svg></a>
          </div>
        </div>
      </article>`).join("") + `
      <article class="model model--custom r" style="--d:.1s">
        <div class="model__visual"><b>${t("custom.visual")}</b></div>
        <div class="model__body">
          <div class="model__tags"><span>${t("custom.tags")}</span></div>
          <h3 class="model__name">${t("custom.title")}</h3>
          <p class="model__desc">${t("custom.desc")}</p>
          <div class="model__actions"><a class="btn btn--wa" href="#commander" data-pick-model="sur-mesure"><svg><use href="#i-wa"/></svg>${t("cta.choose")}</a></div>
        </div>
      </article>`;
    const sel = $("#modelSelect");
    const cur = sel.value;
    sel.innerHTML = MODELS.map((m) => `<option value="${m.slug}">${m.name}</option>`).join("") + `<option value="sur-mesure">${t("custom.title")}</option>`;
    if (cur) sel.value = cur;
    observe($$(".model.r", modelsEl));
  }

  /* ---------- Language ---------- */
  const htmlFR = new Map();
  $$("[data-i18n]").forEach((el) => htmlFR.set(el, el.innerHTML));
  const ariaFR = new Map();
  $$("[data-i18n-aria]").forEach((el) => ariaFR.set(el, el.getAttribute("aria-label")));
  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    $$("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      el.innerHTML = l === "en" && I18N.en[k] ? I18N.en[k] : htmlFR.get(el);
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const k = el.dataset.i18nAria;
      el.setAttribute("aria-label", l === "en" && I18N.en[k] ? I18N.en[k] : ariaFR.get(el));
    });
    $("#langBtn span").textContent = l === "en" ? "FR" : "EN";
    $("#langBtn").setAttribute("aria-label", l === "en" ? "Passer en français" : "Switch to English");
    $("#statusLang").textContent = l.toUpperCase();
    renderPrices();
    renderModels();
    try { localStorage.setItem("tv-lang", l); } catch (_) {}
  }
  $("#langBtn").addEventListener("click", () => setLang(lang === "fr" ? "en" : "fr"));

  function renderPrices() {
    $$("[data-price]").forEach((el) => {
      const p = CONFIG.prices[el.dataset.price];
      el.textContent = p ? `${t("price.from")} ${p}` : t("price.quote");
    });
  }

  /* ---------- Theme (same palette as the developer's portfolio) ---------- */
  const THEMES = ["orange", "blue", "red", "green"];
  function setTheme(name) {
    document.documentElement.dataset.theme = name;
    $$(".theme-dot").forEach((d) => d.classList.toggle("is-on", d.dataset.setTheme === name));
    accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    try { localStorage.setItem("tv-theme", name); } catch (_) {}
  }
  $$(".theme-dot").forEach((d) => d.addEventListener("click", () => setTheme(d.dataset.setTheme)));

  /* =========================================================
     Background: little hearts, envelopes and sparkles that drift
     and get pushed by the pointer
     ========================================================= */
  const canvas = $("#sky");
  const ctx = canvas.getContext("2d");
  const HEART = new Path2D("M12 21.2s-7.6-4.6-9.7-9.3C.8 8.5 3 4.4 6.7 4.4c2.1 0 3.6 1.2 4.4 2.7.2.3.5.3.7 0 .8-1.5 2.3-2.7 4.4-2.7 3.7 0 5.9 4.1 4.4 7.5-2.1 4.7-8.6 9.3-8.6 9.3z");
  let W = 0, H = 0, DPR = 1, accent = "#ff6a1a";
  const parts = [];
  const pointer = { x: -9999, y: -9999, active: false, lastEmit: 0 };
  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
  }
  function make(p, start) {
    const r = Math.random();
    p.type = r < 0.5 ? "heart" : r < 0.75 ? "env" : "spark";
    p.size = p.type === "env" ? rand(12, 20) : rand(7, 15);
    p.tint = Math.random() < 0.6 ? "accent" : "plum";
    p.alpha = rand(0.12, 0.35);
    p.x = start ? rand(0, W) : rand(-20, W + 20);
    p.y = start ? rand(0, H) : H + 30;
    p.vx = rand(-0.15, 0.15); p.vy = -rand(0.15, 0.5);
    p.fx = 0; p.fy = 0; p.g = 0;
    p.rot = rand(-0.4, 0.4); p.vr = rand(-0.006, 0.006);
    p.ph = rand(0, 6.28); p.life = Infinity; p.age = 0;
    return p;
  }
  function burst(x, y, n) {
    for (let i = 0; i < n; i++) {
      const p = make({}, false);
      const a = rand(-Math.PI, 0), s = rand(2, 8);
      p.x = x; p.y = y; p.vx = 0; p.vy = 0;
      p.fx = Math.cos(a) * s; p.fy = Math.sin(a) * s;
      p.g = 0.1; p.alpha = rand(0.7, 1); p.tint = Math.random() < 0.75 ? "accent" : "plum";
      p.size = rand(9, 18); p.vr = rand(-0.1, 0.1);
      p.life = rand(90, 150);
      parts.push(p);
    }
  }
  function draw(p) {
    ctx.fillStyle = p.tint === "accent" ? accent : "#5a2560";
    if (p.type === "heart") {
      const s = p.size / 24; ctx.scale(s, s); ctx.translate(-12, -12.5); ctx.fill(HEART);
    } else if (p.type === "env") {
      const w = p.size, h = w * 0.68;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-w / 2, -h / 2, w, h, 2) : ctx.rect(-w / 2, -h / 2, w, h); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(0, h * 0.1); ctx.lineTo(w / 2, -h / 2); ctx.stroke();
    } else {
      const r = p.size / 2;
      ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(0, 0, r, 0); ctx.quadraticCurveTo(0, 0, 0, r); ctx.quadraticCurveTo(0, 0, -r, 0); ctx.quadraticCurveTo(0, 0, 0, -r); ctx.fill();
    }
  }
  let ambient = 0;
  function frame(now) {
    const dt = Math.min((now - last) / 16.67, 3); last = now;
    const tt = now * 0.001;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.age += dt;
      if (pointer.active) {
        const dx = p.x - pointer.x, dy = p.y - pointer.y, d = Math.hypot(dx, dy) || 1;
        if (d < 130) { const k = Math.pow(1 - d / 130, 2) * 1.6; p.fx += (dx / d) * k * dt; p.fy += (dy / d) * k * dt; }
      }
      p.fy += p.g * dt;
      const damp = Math.pow(p.g ? 0.975 : 0.94, dt);
      p.fx *= damp; p.fy *= p.g ? Math.pow(0.99, dt) : damp;
      p.x += (p.vx + Math.sin(tt * 0.8 + p.ph) * 0.25 + p.fx) * dt;
      p.y += (p.vy + p.fy) * dt;
      p.rot += p.vr * dt;
      let a = p.alpha;
      if (p.life !== Infinity) {
        const k = p.age / p.life;
        if (k >= 1) { parts.splice(i, 1); continue; }
        a *= 1 - Math.max(0, (k - 0.6) / 0.4);
      } else if (p.y < -30 || p.x < -40 || p.x > W + 40) make(p, false);
      ctx.save(); ctx.globalAlpha = a; ctx.translate(p.x, p.y); ctx.rotate(p.rot); draw(p); ctx.restore();
    }
    stepEnv(dt, tt);
    if (running) requestAnimationFrame(frame);
  }
  let last = performance.now(), running = false;
  function start() { if (running || reduceMotion) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
  document.addEventListener("visibilitychange", () => { if (document.hidden) running = false; else start(); });
  resize();
  window.addEventListener("resize", resize);
  ambient = W < 640 ? 14 : 26;
  for (let i = 0; i < ambient; i++) parts.push(make({}, true));

  /* ---------- Hero envelope: springy tilt, opens and closes on tap ---------- */
  const heroEnv = $("#heroEnv");
  const env = { rx: 0, ry: 0, vx: 0, vy: 0, tx: 0, ty: 0, y: 0 };
  function stepEnv(dt, tt) {
    const k = 0.05, damp = Math.pow(0.86, dt);
    env.vx = (env.vx + (env.tx - env.rx) * k * dt) * damp;
    env.vy = (env.vy + (env.ty - env.ry) * k * dt) * damp;
    env.rx += env.vx * dt; env.ry += env.vy * dt;
    env.y = Math.sin(tt * 1.2) * 6;
    heroEnv.style.transform = `translateY(${env.y.toFixed(2)}px) perspective(900px) rotateX(${env.rx.toFixed(2)}deg) rotateY(${env.ry.toFixed(2)}deg)`;
  }
  heroEnv.addEventListener("click", () => {
    const open = heroEnv.classList.toggle("is-open");
    if (open && !reduceMotion) {
      const r = heroEnv.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height * 0.5, 34);
    }
  });

  function onMove(e) {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
    const r = heroEnv.getBoundingClientRect();
    if (r.bottom > 0 && r.top < H) {
      env.ty = clamp((e.clientX - (r.left + r.width / 2)) / r.width, -1, 1) * 16;
      env.tx = -clamp((e.clientY - (r.top + r.height / 2)) / r.height, -1, 1) * 12;
    }
  }
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", (e) => {
    onMove(e);
    if (reduceMotion || e.target.closest("a, button, input, select, textarea, summary, label, [data-open], .viewer")) return;
    burst(e.clientX, e.clientY, 12);
  }, { passive: true });
  const leave = () => { pointer.active = false; env.tx = env.ty = 0; };
  document.addEventListener("pointerleave", leave);
  window.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") setTimeout(leave, 500); }, { passive: true });

  /* ---------- Reveals ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }) : null;
  function observe(els) { els.forEach((el) => (io ? io.observe(el) : el.classList.add("is-in"))); }
  $$(".steps .step").forEach((el, i) => el.style.setProperty("--d", `${i * 0.1}s`));
  $$(".plans .plan").forEach((el, i) => el.style.setProperty("--d", `${i * 0.1}s`));

  /* ---------- Header state, active section, status bar ---------- */
  const top = $("#top");
  const sections = ["modeles", "etapes", "formules", "commander", "faq"].map((id) => document.getElementById(id));
  const navLinks = $$(".nav a");
  function onScroll() {
    top.classList.toggle("is-stuck", window.scrollY > 10);
    let current = null;
    sections.forEach((s) => { if (s.getBoundingClientRect().top < H * 0.4) current = s; });
    navLinks.forEach((a) => a.classList.toggle("is-active", current && a.getAttribute("href") === `#${current.id}`));
    $("#statusSection").textContent = current ? current.id : t("section.home");
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Live preview in a phone ---------- */
  const viewer = $("#viewer"), frameEl = $("#viewerFrame");
  let lastFocus = null, viewerSlug = "";
  function openViewer(slug) {
    const m = MODELS.find((x) => x.slug === slug);
    if (!m) return;
    viewerSlug = slug;
    lastFocus = document.activeElement;
    $("#viewerTitle").textContent = m.name;
    $("#viewerOpen").href = `modeles/${slug}/`;
    frameEl.src = `modeles/${slug}/`;
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
    $("#statusMode").textContent = "PREVIEW";
    $(".viewer__icon[data-close]").focus();
  }
  function closeViewer() {
    viewer.hidden = true;
    frameEl.src = "about:blank";
    document.body.style.overflow = "";
    $("#statusMode").textContent = "NORMAL";
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) { openViewer(o.dataset.open); return; }
    if (e.target.closest("[data-close]")) closeViewer();
    const pm = e.target.closest("[data-pick-model]");
    if (pm) $("#modelSelect").value = pm.dataset.pickModel;
    const pp = e.target.closest("[data-pick-plan]");
    if (pp) $("#planSelect").value = pp.dataset.pickPlan;
    const btn = e.target.closest(".btn");
    if (btn && !reduceMotion) {
      const r = btn.getBoundingClientRect(), size = Math.max(r.width, r.height);
      const span = document.createElement("span");
      span.className = "ripple";
      span.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
      btn.appendChild(span);
      setTimeout(() => span.remove(), 700);
    }
  });
  $("#viewerOrder").addEventListener("click", () => { $("#modelSelect").value = viewerSlug; closeViewer(); });
  modelsEl.addEventListener("keydown", (e) => {
    const o = e.target.closest(".model__visual[data-open]");
    if (o && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openViewer(o.dataset.open); }
  });

  /* ---------- Order form -> WhatsApp ---------- */
  const form = $("#orderForm");
  let toastTimer = 0;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg; el.classList.add("is-on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("is-on"), 2800);
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const name = (f.get("name") || "").trim();
    const nameField = form.elements.name.closest(".field");
    nameField.classList.toggle("is-error", !name);
    if (!name) { toast(t("toast.name")); form.elements.name.focus(); return; }
    const modelSel = $("#modelSelect");
    const evSel = form.elements.event;
    const lines = [
      t("msg.hello"),
      `${t("msg.name")} ${name}.`,
      `• ${t("msg.event")} : ${evSel.options[evSel.selectedIndex].text}`,
      `• ${t("msg.model")} : ${modelSel.options[modelSel.selectedIndex].text}`,
      `• ${t("msg.plan")} : ${f.get("plan")}`,
    ];
    if (f.get("date")) lines.push(`• ${t("msg.date")} : ${new Date(f.get("date") + "T12:00").toLocaleDateString(lang === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric" })}`);
    if (f.get("city")) lines.push(`• ${t("msg.city")} : ${f.get("city").trim()}`);
    if (f.get("msg")) lines.push(`• ${t("msg.more")} : ${f.get("msg").trim()}`);
    const text = encodeURIComponent(lines.join("\n"));
    if (!CONFIG.whatsapp) { toast(t("toast.noNumber")); return; }
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${text}`, "_blank", "noopener");
  });

  /* ---------- Keyboard shortcuts (editor style) ---------- */
  document.addEventListener("keydown", (e) => {
    if ((e.target.closest && e.target.closest("input, select, textarea")) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape" && !viewer.hidden) { closeViewer(); return; }
    if (/^[1-4]$/.test(e.key)) { openViewer(MODELS[+e.key - 1].slug); return; }
    if (e.key === "t") { const i = THEMES.indexOf(document.documentElement.dataset.theme); setTheme(THEMES[(i + 1) % THEMES.length]); }
    if (e.key === "l") setLang(lang === "fr" ? "en" : "fr");
    if (e.key === "w") { closeViewer(); location.hash = "commander"; }
  });

  /* ---------- Start ---------- */
  let savedTheme = "orange", savedLang = null;
  try { savedTheme = localStorage.getItem("tv-theme") || "orange"; savedLang = localStorage.getItem("tv-lang"); } catch (_) {}
  setTheme(THEMES.includes(savedTheme) ? savedTheme : "orange");
  const qLang = new URLSearchParams(location.search).get("lang");
  setLang(qLang === "en" || qLang === "fr" ? qLang : savedLang === "en" ? "en" : "fr");
  observe($$(".r"));
  const qModel = new URLSearchParams(location.search).get("modele");
  if (qModel && [...$("#modelSelect").options].some((o) => o.value === qModel)) $("#modelSelect").value = qModel;
  onScroll();
  start();
})();
