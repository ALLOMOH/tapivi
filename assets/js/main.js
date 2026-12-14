/* Tapivi · Tap. Open. Celebrate. */
(() => {
  "use strict";

  /* =========================================================
     SETTINGS: edit these lines
     ========================================================= */
  const CONFIG = {
    // WhatsApp number in international format, digits only.
    whatsapp: "2250704750954",
    // Starting prices in FCFA ("dès ..."). "code" is the source-code option added on top of a plan.
    prices: { essentiel: 28000, premium: 60000, prestige: 80000, code: 10000, domain: 10000 },
  };
  const EVENTS = {
    fr: ["Mariage", "Nikah", "Dot", "Fiançailles", "Baptême", "Anniversaire", "Hommage", "Inauguration", "Gala", "Remise de diplôme"],
    en: ["Wedding", "Nikah", "Dowry", "Engagement", "Naming day", "Birthday", "Tribute", "Opening", "Gala", "Graduation"],
  };

  // Cards show modeles/<slug>/assets/img/couple.svg, or the file named in `cover`.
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
    {
      slug: "rose-ecarlate", name: "Rose Écarlate", lang: "FR", cover: "couverture.webp",
      bg: "linear-gradient(180deg,#fffdf7,#f3d596)", env: "#b00712", seal: "#e9b428",
      swatches: ["#c0050e", "#5a040b", "#e9b428", "#fef6e6"],
      tags: { fr: ["Mariage", "Carte animée"], en: ["Wedding", "Animated card"] },
      desc: {
        fr: "Enveloppe rouge fleurie et bagues en or, carte qui sort et tourne à 360°, textes qui s'écrivent ligne après ligne, pluie de pétales au son de la kora.",
        en: "Red envelope with roses and gold rings, a card that slides out and spins a full 360°, text writing itself line by line, falling petals to the sound of the kora.",
      },
    },
  ];

  const I18N = {
    fr: {},
    en: {
      "nav.models": "Templates", "nav.why": "Why us", "nav.plans": "Pricing",
      "cta.order": "Order", "cta.models": "See the templates", "cta.wa": "Order on WhatsApp",
      "cta.pickE": "Choose Essentiel", "cta.pickP": "Choose Premium", "cta.pickX": "Choose Prestige",
      "cta.thisModel": "I want this design", "cta.demo": "Live demo", "cta.demoShort": "Demo", "cta.choose": "Choose it",
      "hero.photoAlt": "A newlywed couple laughing with joy as they discover their invitation on a phone", "hero.bubble": "\u201cIt's our invitation!\u201d",
      "why.photoAlt": "A guest bursting with joy as she opens her invitation on her phone",
      "hero.t1": "Don't send them", "hero.t2": "a picture.", "hero.t3": "Send a feeling.",
      "hero.lead": "Tapivi turns your poster into a living invitation: an envelope to tap, music that starts, hearts that fly… and every detail of your celebration at their fingertips. One link on WhatsApp, and every guest says \u201cwow\u201d.",
      "facts.delivery": "to delivery", "facts.app": "app to install",
      "env.names": "Your names here", "env.sub": "You are invited", "env.hint": "Tap the envelope!", "env.aria": "Open the envelope",
      "why.eyebrow": "01 · Why Tapivi", "why.t1": "Everything your paper card", "why.t2": "will never do.",
      "why.c1.t": "The \u201cwow\u201d from the very first second", "why.c1.p": "Guests tap the envelope, the seal pops, the card rises. You don't scroll through a Tapivi: you live it.",
      "why.c2.t": "Music that feels like you", "why.c2.p": "Gentle, joyful or spiritual: it starts when the envelope opens and sets the mood.",
      "why.c3.t": "Nobody gets lost", "why.c3.p": "Directions open in Google Maps with one tap. No more \u201cwhere are you?\u201d calls.",
      "why.c4.t": "Nobody forgets the big day", "why.c4.p": "A live countdown and add-to-calendar in a single tap.",
      "why.c5.t": "One link, the whole world", "why.c5.p": "Family in Abidjan, Paris or Montreal feels the same emotion at the same moment.",
      "why.c6.t": "Zero paper, always up to date", "why.c6.p": "Time changed? Venue moved? We update it and every guest has the right info.",
      "models.eyebrow": "02 · Templates", "models.t1": "Choose your", "models.t2": "world.",
      "models.lead": "These aren't mock-ups: they're real websites. Open a demo, tap the envelope, play with it. This is exactly what your guests will experience.",
      "custom.title": "Made to measure", "custom.desc": "Your poster sets the tone: we design a one-of-a-kind invitation in your colours.", "custom.tags": "Any event",
      "custom.visual": "Your poster,<br>your world",
      "how.eyebrow": "03 · How it works", "how.t1": "From your poster", "how.t2": "to your website, in 4 steps.",
      "how.s1.t": "Send your poster", "how.s1.p": "It's essential: it gives us your colours, your text and your style.", "how.s1.b": "Required",
      "how.s2.t": "Pick a template and plan", "how.s2.p": "Or let us advise you on WhatsApp based on your event and budget.",
      "how.s3.t": "We build, you approve", "how.s3.p": "You get a private preview and we fine-tune every detail with you.",
      "how.s4.t": "Share it, they're amazed", "how.s4.p": "Your link is ready: WhatsApp, Facebook, TikTok… Your guests just tap.",
      "plans.eyebrow": "04 · Pricing", "plans.t1": "Clear prices.", "plans.t2": "Memories that last.", "plans.popular": "Most popular",
      "plan.e.pitch": "To announce simply, with style.", "plan.p.pitch": "For couples who want to leave a mark.", "plan.x.pitch": "The full experience, 100% you.",
      "plan.e1": "Animated envelope to open", "plan.e2": "Names, date, time and venue", "plan.e3": "Background music", "plan.e4": "One-tap directions", "plan.e5": "Countdown",
      "plan.p0": "Everything in Essentiel, plus:", "plan.p1": "Multi-day programme", "plan.p2": "Animations that follow your finger", "plan.p3": "Couple photo and dress code", "plan.p4": "Add to calendar and sharing", "plan.p5": "One-tap contacts (call, WhatsApp)",
      "plan.x0": "Everything in Premium, plus:", "plan.x1": "100% custom design", "plan.x2": "Bilingual website", "plan.x3": "Guest RSVP", "plan.x4": "Photo gallery", "plan.x5": "Express delivery",
      "extra.host.t": "Hosting and maintenance included", "extra.host.p": "Your website stays online and we look after it. Nothing to manage: you just enjoy your celebration.",
      "extra.domain.t": "Custom domain option", "extra.domain.p": "An address with your names, like <b>awa-and-kofi.com</b>, easier to remember and share. Without this option, your website is online on a Tapivi address, at the normal price.",
      "f.domain": "I want my own domain name (+{domain} FCFA)", "est.total": "Estimated total", "est.domain": "Custom domain", "est.code": "Source code",
      "faq.q6": "Can I have an address with my name?", "faq.a6": "Yes, with the domain option (+{domain} FCFA): your website opens on an address like awa-and-kofi.com. Without it, it stays online on a Tapivi address at no extra cost.",
      "msg.domain": "Custom domain option: yes", "msg.total": "Estimated total",
      "extra.code.t": "Source code option", "extra.code.p": "Prefer to host your website yourself? We hand over all the code. Example: Prestige + source code = {pxc} FCFA.",
      "order.eyebrow": "05 · Order", "order.t1": "Your celebration deserves", "order.t2": "more than a picture.",
      "order.lead": "Fill in these few lines: your message opens in WhatsApp, ready to send. We reply quickly.",
      "order.note": "<b>Your poster is required.</b> Send it in the WhatsApp chat right after your message: without it, we can't build your website.",
      "f.name": "Your first name", "f.event": "Your event", "f.model": "Template", "f.plan": "Plan", "f.date": "Event date", "f.city": "City / country", "f.code": "I also want the source code (+{code} FCFA)", "f.msg": "A word about your project (optional)", "f.send": "Send on WhatsApp", "f.privacy": "Nothing is stored on this site: your message opens in WhatsApp and is only sent when you tap Send. <a href=\"confidentialite.html\">Privacy</a>",
      "ev.wedding": "Wedding", "ev.nikah": "Muslim wedding (Nikah)", "ev.dot": "Traditional wedding / Dowry", "ev.engage": "Engagement", "ev.baptism": "Naming ceremony", "ev.birthday": "Birthday", "ev.tribute": "Tribute / Funeral", "ev.other": "Other",
      "faq.eyebrow": "06 · Questions", "faq.t1": "You may be", "faq.t2": "wondering…",
      "faq.q0": "Why is my poster required?", "faq.a0": "Because your website is its continuation: we carry over its colours, text, photos and style. No poster, no website true to your celebration.",
      "faq.q1": "Do my guests need to install an app?", "faq.a1": "No. It's a simple link that opens on phone, tablet or computer, anywhere in the world.",
      "faq.q2": "How soon do I get my website?", "faq.a2": "Usually 24 to 72 hours after we receive your poster and all your details. Faster with express delivery.",
      "faq.q3": "Who takes care of hosting?", "faq.a3": "We do. Hosting and maintenance are included. If you'd rather get the source code and host it yourself, that's available as an option (+{code} FCFA).",
      "faq.q4": "What about the music?", "faq.a4": "We pick a royalty-free melody that suits your event with you: gentle, joyful, traditional or spiritual.",
      "faq.q5": "How does payment work?", "faq.a5": "We discuss it on WhatsApp: mobile money, bank transfer or another method depending on your country.",
      "final.t1": "Ready to make them say", "final.t2": "\u201cwow\u201d?", "final.p": "Send your poster today, share your link tomorrow.",
      "footer.music": "Music:", "music.label": "Music", "music.on": "Turn the music on", "music.off": "Turn the music off",
      "footer.by": "Designed and built by", "footer.privacy": "Privacy", "footer.rights": "All rights reserved. Templates, text and code are protected: copying or reselling is prohibited.",
      "status.demos": "demos", "status.theme": "colour", "status.lang": "language",
      "viewer.full": "Open full screen", "viewer.close": "Close", "themes.label": "Site colour",
      "price.from": "from",
      "toast.noNumber": "WhatsApp number not set yet", "toast.name": "Please enter your first name",
      "msg.hello": "Hello Tapivi! 👋", "msg.name": "My name is", "msg.event": "Event", "msg.model": "Template", "msg.plan": "Plan", "msg.date": "Date", "msg.city": "City", "msg.more": "Details", "msg.custom": "Made to measure",
      "msg.code": "Source code option: yes", "msg.poster": "📎 I'm sending my poster right after this message.",
      "section.home": "home",
    },
  };
  // French is written in the HTML; keep a copy so we can switch back
  const FR_EXTRA = {
    "cta.demo": "Démo en direct", "cta.demoShort": "Démo", "cta.choose": "Le choisir",
    "custom.title": "Sur mesure", "custom.desc": "Votre affiche donne le ton : on crée une invitation unique, à vos couleurs.", "custom.tags": "Tout événement",
    "custom.visual": "Votre affiche,<br>votre univers",
    "est.domain": "Nom de domaine", "est.code": "Code source", "msg.domain": "Option nom de domaine : oui", "msg.total": "Total estimé",
    "msg.code": "Option code source : oui", "msg.poster": "📎 Je vous envoie mon affiche juste après ce message.",
    "toast.noNumber": "Numéro WhatsApp pas encore configuré", "toast.name": "Indiquez votre prénom",
    "msg.hello": "Bonjour Tapivi ! 👋", "msg.name": "Je m'appelle", "msg.event": "Événement", "msg.model": "Modèle", "msg.plan": "Formule", "msg.date": "Date", "msg.city": "Ville", "msg.more": "Détails", "msg.custom": "Sur mesure",
    "section.home": "accueil", "price.from": "dès",
    "music.label": "Musique", "music.on": "Activer la musique", "music.off": "Couper la musique",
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
      <article class="model r" style="--d:${(i % 3) * 0.12}s">
        <div class="model__visual" style="--bg:${m.bg};--env:${m.env};--seal:${m.seal}" data-open="${m.slug}" role="button" tabindex="0" aria-label="${t("cta.demo")} · ${m.name}">
          <img src="modeles/${m.slug}/assets/img/${m.cover ?? "couple.svg"}" alt="" loading="lazy">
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
  const altFR = new Map();
  $$("[data-i18n-alt]").forEach((el) => altFR.set(el, el.alt));
  const ariaFR = new Map();
  $$("[data-i18n-aria]").forEach((el) => ariaFR.set(el, el.getAttribute("aria-label")));
  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    $$("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      el.innerHTML = fill(l === "en" && I18N.en[k] ? I18N.en[k] : htmlFR.get(el));
    });
    splitTitles();
    renderMarquee();
    $$("[data-i18n-alt]").forEach((el) => {
      const k = el.dataset.i18nAlt;
      el.alt = l === "en" && I18N.en[k] ? I18N.en[k] : altFR.get(el);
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
    music.ui();
    renderEstimate();
    try { localStorage.setItem("tv-lang", l); } catch (_) {}
  }
  $("#langBtn").addEventListener("click", () => setLang(lang === "fr" ? "en" : "fr"));

  /* ---------- Prices: formatted, and counted up when they appear ---------- */
  const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  const fill = (html) => html
    .replace(/\{code\}/g, fmt(CONFIG.prices.code))
    .replace(/\{domain\}/g, fmt(CONFIG.prices.domain))
    .replace(/\{pxc\}/g, fmt(CONFIG.prices.prestige + CONFIG.prices.code));
  const counted = new WeakSet();
  function renderPrices() {
    $$("[data-count]").forEach((el) => {
      el.textContent = fmt(counted.has(el) || reduceMotion || !ioCount ? CONFIG.prices[el.dataset.count] : 0);
    });
  }
  function countUp(el) {
    if (counted.has(el)) return;
    counted.add(el);
    const to = CONFIG.prices[el.dataset.count];
    if (reduceMotion) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (now) => {
      const k = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt(Math.round((to * e) / 500) * 500);
      if (k < 1) requestAnimationFrame(tick); else el.textContent = fmt(to);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Split titles into words that rise one after the other ---------- */
  function splitTitles() {
    $$("[data-split]").forEach((title) => {
      let i = 0;
      $$(".line", title).forEach((line) => {
        const words = line.textContent.trim().split(/\s+/);
        line.innerHTML = words.map((w) => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(" ");
      });
    });
  }

  /* ---------- Marquee of events ---------- */
  function renderMarquee() {
    const heart = `<svg><use href="#heart"/></svg>`;
    const row = EVENTS[lang].map((e, i) => `<span>${i % 3 === 1 ? `<em>${e}</em>` : e}${heart}</span>`).join("");
    $("#marquee").innerHTML = row + row;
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
    stepMagnets(dt);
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
  const ioCount = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { setTimeout(() => countUp(en.target), 250); ioCount.unobserve(en.target); } });
  }, { threshold: 0.6 }) : null;
  $$("[data-count]").forEach((el) => (ioCount ? ioCount.observe(el) : countUp(el)));
  [".steps .step", ".plans .plan", ".bento .cell", ".extras .extra", ".faq details"].forEach((sel) =>
    $$(sel).forEach((el, i) => el.style.setProperty("--d", `${(i % 4) * 0.09}s`)));

  /* ---------- Model cards tilt toward the pointer ---------- */
  if (finePointer && !reduceMotion) {
    modelsEl.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".model");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--ty", `${(((e.clientX - r.left) / r.width) - 0.5) * 7}deg`);
      card.style.setProperty("--tx", `${(0.5 - (e.clientY - r.top) / r.height) * 7}deg`);
    });
    modelsEl.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".model");
      if (card && !card.contains(e.relatedTarget)) { card.style.removeProperty("--tx"); card.style.removeProperty("--ty"); }
    });

    /* Spotlight that follows the cursor on cards */
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".plan, .cell, .extra, .step");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--gx", `${e.clientX - r.left}px`);
      card.style.setProperty("--gy", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  /* ---------- Magnetic buttons: they lean toward the cursor and follow it ---------- */
  const magnet = { x: -9999, y: -9999, on: finePointer && !reduceMotion };
  if (magnet.on) {
    document.addEventListener("pointermove", (e) => { magnet.x = e.clientX; magnet.y = e.clientY; }, { passive: true });
    document.addEventListener("pointerleave", () => { magnet.x = magnet.y = -9999; });
  }
  function stepMagnets(dt) {
    if (!magnet.on) return;
    $$(".btn--magnet").forEach((b) => {
      const m = b._m || (b._m = { x: 0, y: 0, vx: 0, vy: 0 });
      const r = b.getBoundingClientRect();
      if (r.bottom < -50 || r.top > H + 50) return;
      const cx = r.left + r.width / 2 - m.x, cy = r.top + r.height / 2 - m.y;
      const dx = magnet.x - cx, dy = magnet.y - cy;
      const reach = Math.max(r.width, r.height) / 2 + 80;
      const near = Math.hypot(dx / (r.width / 2 + 80), dy / (r.height / 2 + 80)) < 1 && Math.hypot(dx, dy) < reach + r.width / 2;
      const tx = near ? clamp(dx * 0.4, -38, 38) : 0, ty = near ? clamp(dy * 0.5, -26, 26) : 0;
      // spring: a little overshoot so it feels alive
      m.vx = (m.vx + (tx - m.x) * 0.12 * dt) * Math.pow(0.78, dt);
      m.vy = (m.vy + (ty - m.y) * 0.12 * dt) * Math.pow(0.78, dt);
      m.x += m.vx * dt; m.y += m.vy * dt;
      if (Math.abs(m.x) < 0.05 && Math.abs(m.y) < 0.05 && !near) { if (b._live) { b.style.removeProperty("--mx"); b.style.removeProperty("--my"); b._live = false; } m.x = m.y = m.vx = m.vy = 0; return; }
      b._live = true;
      b.style.setProperty("--mx", `${m.x.toFixed(2)}px`);
      b.style.setProperty("--my", `${m.y.toFixed(2)}px`);
      b.classList.toggle("is-near", near);
    });
  }

  /* ---------- Header state, active section, status bar ---------- */
  const top = $("#top");
  const sections = ["pourquoi", "modeles", "etapes", "formules", "commander", "faq"].map((id) => document.getElementById(id));
  const progressEl = $("#progress"), stepsWrap = $(".steps-wrap"), stepsFill = $("#stepsFill"), stepEls = $$(".steps .step");
  const navLinks = $$(".nav a");
  function onScroll() {
    top.classList.toggle("is-stuck", window.scrollY > 10);
    let current = null;
    sections.forEach((s) => { if (s.getBoundingClientRect().top < H * 0.4) current = s; });
    navLinks.forEach((a) => a.classList.toggle("is-active", current && a.getAttribute("href") === `#${current.id}`));
    $("#statusSection").textContent = current ? current.id : t("section.home");
    const max = document.documentElement.scrollHeight - H;
    progressEl.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max, 0, 1) : 0})`;
    const r = stepsWrap.getBoundingClientRect();
    const p = clamp((H * 0.85 - r.top) / (r.height + H * 0.35), 0, 1);
    stepsFill.style.setProperty("--p", p.toFixed(3));
    stepEls.forEach((el, i) => el.classList.toggle("is-lit", p >= (i + 0.5) / stepEls.length));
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
    fitPhone();
    $("#statusMode").textContent = "PREVIEW";
    music.hold(true);
    $(".viewer__icon[data-close]").focus();
  }
  // The demo renders at a real phone width (390 px) and is scaled to fit the mock-up,
  // so the layout inside never gets squeezed.
  const PHONE_W = 390;
  function fitPhone() {
    if (viewer.hidden) return;
    const screen = $("#phoneScreen");
    const w = screen.clientWidth, h = screen.clientHeight;
    const s = w / PHONE_W;
    frameEl.style.height = `${h / s}px`;
    frameEl.style.transform = `scale(${s})`;
  }
  window.addEventListener("resize", fitPhone);
  function closeViewer() {
    viewer.hidden = true;
    frameEl.src = "about:blank";
    document.body.style.overflow = "";
    $("#statusMode").textContent = "NORMAL";
    music.hold(false);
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
    if (f.get("domain")) lines.push(`• ${t("msg.domain")} (+${fmt(CONFIG.prices.domain)} FCFA)`);
    if (f.get("code")) lines.push(`• ${t("msg.code")} (+${fmt(CONFIG.prices.code)} FCFA)`);
    lines.push(`• ${t("msg.total")} : ${t("price.from")} ${fmt(estimate().total)} FCFA`);
    if (f.get("msg")) lines.push(`• ${t("msg.more")} : ${f.get("msg").trim()}`);
    lines.push("", t("msg.poster"));
    const text = encodeURIComponent(lines.join("\n"));
    if (!CONFIG.whatsapp) { toast(t("toast.noNumber")); return; }
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${text}`, "_blank", "noopener");
  });

  /* =========================================================
     Background music: a calm jazz loop. It fades in as soon as the
     loading intro opens. If the browser blocks sound until a gesture,
     it starts on the first real tap, click or key instead.
     It pauses while a demo (which has its own music) is open.
     ========================================================= */
  const music = (() => {
    const audio = $("#bgm"), btn = $("#musicBtn");
    const VOLUME = 0.32;
    let wanted = true, on = false, held = false, fadeRaf = 0;
    try { wanted = localStorage.getItem("tv-music") !== "off"; } catch (_) {}
    function fade(to, ms, done) {
      cancelAnimationFrame(fadeRaf);
      const from = audio.volume, t0 = performance.now();
      const step = (now) => {
        const k = clamp((now - t0) / ms, 0, 1);
        audio.volume = clamp(from + (to - from) * k, 0, 1);
        if (k < 1) fadeRaf = requestAnimationFrame(step); else if (done) done();
      };
      fadeRaf = requestAnimationFrame(step);
    }
    function ui() {
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", t(on ? "music.off" : "music.on"));
      $("#musicLabel").textContent = t("music.label");
    }
    function play() {
      if (on || held) return;
      on = true; ui();
      audio.volume = 0;
      const p = audio.play();
      const ok = () => { if (held) audio.pause(); else fade(VOLUME, 2500); };
      if (p && p.then) p.then(ok).catch(() => { on = false; ui(); }); else ok();
    }
    function stop() {
      if (!on) return;
      on = false; ui();
      fade(0, 600, () => audio.pause());
    }
    function save() { try { localStorage.setItem("tv-music", wanted ? "on" : "off"); } catch (_) {} }
    btn.addEventListener("click", () => {
      wanted = !on; save();
      if (wanted) play(); else stop();
    });
    // Start right after the loading intro, unless the visitor turned it off before
    (window.TV_READY || Promise.resolve()).then(() => setTimeout(() => { if (wanted) play(); }, 400));
    // Blocked by the browser? A finger that only scrolls does not count as a tap,
    // so keep listening until a real gesture actually starts it.
    const GESTURES = ["pointerup", "touchend", "click", "keydown", "mousedown"];
    const first = (e) => {
      if (e.target.closest && e.target.closest("#musicBtn")) return;
      if (on || !wanted) { GESTURES.forEach((ev) => window.removeEventListener(ev, first, true)); return; }
      play();
    };
    GESTURES.forEach((ev) => window.addEventListener(ev, first, { capture: true, passive: true }));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) audio.pause();
      else if (on && !held) audio.play().catch(() => {});
    });
    return {
      ui,
      toggle() { btn.click(); },
      hold(h) {
        held = h;
        if (h && on) { fade(0, 400, () => audio.pause()); }
        else if (!h && on) { audio.play().then(() => fade(VOLUME, 1500)).catch(() => {}); }
      },
    };
  })();

  /* ---------- Live price estimate in the order form ---------- */
  function estimate() {
    const plan = form.elements.plan.value;
    const rows = [[plan, CONFIG.prices[plan.toLowerCase()] || 0]];
    if (form.elements.domain.checked) rows.push([t("est.domain"), CONFIG.prices.domain]);
    if (form.elements.code.checked) rows.push([t("est.code"), CONFIG.prices.code]);
    return { rows, total: rows.reduce((a, r) => a + r[1], 0) };
  }
  let shownTotal = 0, totalRaf = 0;
  function renderEstimate() {
    const { rows, total } = estimate();
    $("#estimateRows").innerHTML = rows.map(([n, v], i) => `<p class="estimate__row" style="--i:${i}"><span>${i ? "+ " : ""}${n}</span><b>${fmt(v)}</b></p>`).join("");
    cancelAnimationFrame(totalRaf);
    const from = shownTotal, t0 = performance.now();
    const el = $("#estimateTotal");
    const tick = (now) => {
      const k = reduceMotion ? 1 : clamp((now - t0) / 600, 0, 1), e = 1 - Math.pow(1 - k, 3);
      shownTotal = Math.round(from + (total - from) * e);
      el.textContent = fmt(shownTotal);
      if (k < 1) totalRaf = requestAnimationFrame(tick);
    };
    totalRaf = requestAnimationFrame(tick);
    el.parentElement.classList.remove("is-bump"); void el.offsetWidth; el.parentElement.classList.add("is-bump");
  }
  form.addEventListener("change", (e) => { if (e.target.matches("[name=plan], [name=domain], [name=code]")) renderEstimate(); });
  document.addEventListener("click", (e) => { if (e.target.closest("[data-pick-plan]")) setTimeout(renderEstimate, 0); });

  /* ---------- Keyboard shortcuts (editor style) ---------- */
  document.addEventListener("keydown", (e) => {
    if ((e.target.closest && e.target.closest("input, select, textarea")) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape" && !viewer.hidden) { closeViewer(); return; }
    if (/^[1-5]$/.test(e.key)) { openViewer(MODELS[+e.key - 1].slug); return; }
    if (e.key === "t") { const i = THEMES.indexOf(document.documentElement.dataset.theme); setTheme(THEMES[(i + 1) % THEMES.length]); }
    if (e.key === "l") setLang(lang === "fr" ? "en" : "fr");
    if (e.key === "m") music.toggle();
    if (e.key === "w") { closeViewer(); location.hash = "commander"; }
  });

  /* ---------- Start ---------- */
  let savedTheme = "orange", savedLang = null;
  try { savedTheme = localStorage.getItem("tv-theme") || "orange"; savedLang = localStorage.getItem("tv-lang"); } catch (_) {}
  setTheme(THEMES.includes(savedTheme) ? savedTheme : "orange");
  const qLang = new URLSearchParams(location.search).get("lang");
  setLang(qLang === "en" || qLang === "fr" ? qLang : savedLang === "en" ? "en" : "fr");
  $$(".hero .r").forEach((el, i) => el.style.setProperty("--d", `${0.45 + i * 0.12}s`));
  // entrance animations start when the loader opens (see loader.js)
  (window.TV_READY || Promise.resolve()).then(() => {
    observe($$(".r"));
    observe($$("[data-split]").filter((el) => !el.closest(".hero")));
    observe($$(".section__head"));
    requestAnimationFrame(() => $(".hero__title").classList.add("is-in"));
  });
  const qModel = new URLSearchParams(location.search).get("modele");
  if (qModel && [...$("#modelSelect").options].some((o) => o.value === qModel)) $("#modelSelect").value = qModel;
  $("#year").textContent = new Date().getFullYear();
  music.ui();
  renderEstimate();
  onScroll();
  start();
})();
