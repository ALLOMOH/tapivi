/* Tapivi · privacy page: reveal on scroll, with the loader's sounds.
   When the page opens, a soft "open" swoosh plays and each hero line appears
   with a light tick. Cards and sections that slide in later get a quieter tick.
   Respects the site's music switch (localStorage "tv-music" = "off") and the
   browser's autoplay rules (no sound until the visitor has interacted with the site). */
(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  var els = [].slice.call(document.querySelectorAll(".r"));
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    els.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }

  /* ---------- sounds ---------- */
  var sfx = (function () {
    var off = { ready: Promise.resolve(), play: function () {} };
    try { if (localStorage.getItem("tv-music") === "off") return off; } catch (_) {}
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return off;
    var ctx = new AC(), bufs = {};
    var loads = ["open", "letter"].map(function (n) {
      return fetch("assets/audio/sfx/" + n + ".mp3")
        .then(function (r) { return r.arrayBuffer(); })
        .then(function (a) { return new Promise(function (ok, ko) { ctx.decodeAudioData(a, ok, ko); }); })
        .then(function (b) { bufs[n] = b; }, function () {});
    });
    var lastTick = 0;
    function play(n, vol, delay) {
      if (ctx.state !== "running" || !bufs[n]) return;
      var when = ctx.currentTime + (delay || 0);
      if (n === "letter") { // never stack ticks on top of each other
        when = Math.max(when, lastTick + 0.07);
        lastTick = when;
      }
      var s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = bufs[n];
      g.gain.value = vol;
      s.connect(g).connect(ctx.destination);
      s.start(when);
    }
    // try now (allowed when arriving from the home page by a click); otherwise
    // the first touch unlocks sound for what appears next
    var resumed = ctx.state === "running" ? Promise.resolve() : ctx.resume().catch(function () {});
    ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
      addEventListener(ev, function () { if (ctx.state !== "running") ctx.resume(); }, { once: true, passive: true });
    });
    // wait for the sounds, but never hold the page more than 700 ms
    var ready = Promise.race([
      Promise.all(loads.concat([resumed])),
      new Promise(function (r) { setTimeout(r, 700); }),
    ]);
    return { ready: ready, play: play };
  })();

  /* ---------- reveal ---------- */
  var STEP = 0.14; // seconds between hero lines
  var hero = els.filter(function (el) { return el.closest(".hero"); });
  var rest = els.filter(function (el) { return !el.closest(".hero"); });

  sfx.ready.then(function () {
    // page opening: swoosh + one tick per line as it appears
    sfx.play("open", 0.3, 0);
    hero.forEach(function (el, i) {
      var d = 0.12 + i * STEP;
      el.style.transitionDelay = d + "s";
      el.classList.add("is-in");
      sfx.play("letter", 0.18, d + 0.05);
    });

    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, d = el.closest(".cards") ? n * 0.09 : 0;
        el.style.transitionDelay = d + "s";
        el.classList.add("is-in");
        sfx.play("letter", 0.1, d + 0.05);
        io.unobserve(el);
        n++;
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    rest.forEach(function (el) { io.observe(el); });
  });
})();
