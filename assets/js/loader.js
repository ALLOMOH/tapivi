/* Tapivi · loading intro.
   The logo animates (CSS), then the overlay opens from the centre with a
   wavy edge while rings roll outwards, revealing the site underneath.
   main.js waits for window.TV_READY before starting the hero animations. */
(function () {
  var root = document.documentElement;
  var el = document.getElementById("loader");
  var skip = !el || matchMedia("(prefers-reduced-motion: reduce)").matches || /[?&]rec=1/.test(location.search);
  var resolveReady;
  window.TV_READY = new Promise(function (r) { resolveReady = r; });
  if (skip) {
    if (el) el.classList.add("is-gone");
    resolveReady();
    return;
  }

  root.classList.add("is-loading");
  var INTRO = 2300; // logo animation length (ms)
  var MAX_WAIT = 4500; // never block longer than this, even on a slow network
  var OPEN = 1150; // wave reveal length (ms)
  var t0 = performance.now();

  /* ---------- Sound design, synced to the CSS timeline ----------
     Browsers only allow sound once the visitor has interacted with the site
     (or for sites they visit often). We try right away; if it's blocked, the
     first touch/click during the intro unlocks the remaining sounds.
     Respects the site's music switch (localStorage "tv-music" = "off"). */
  // cue sheet (ms after start) matching the CSS animation delays
  var CUES = [
    ["drop", 200, 0.35], ["land", 760, 0.55], ["smile", 820, 0.4], ["rays", 1250, 0.35],
    ["letter", 1380, 0.22], ["letter", 1460, 0.2], ["letter", 1540, 0.2], ["letter", 1620, 0.2], ["letter", 1700, 0.22], ["letter", 1780, 0.2],
  ];
  var sfx = (function () {
    var muted = false;
    try { muted = localStorage.getItem("tv-music") === "off"; } catch (_) {}
    var AC = window.AudioContext || window.webkitAudioContext;
    if (muted || !AC) return { play: function () {} };
    var ctx = new AC();
    var bufs = {};
    var scheduled = false;
    var BASE = "assets/audio/sfx/";
    var loads = ["drop", "land", "smile", "rays", "letter", "open"].map(function (n) {
      return fetch(BASE + n + ".mp3")
        .then(function (r) { return r.arrayBuffer(); })
        .then(function (a) { return new Promise(function (ok, ko) { ctx.decodeAudioData(a, ok, ko); }); })
        .then(function (b) { bufs[n] = b; })
        .catch(function () {});
    });
    function voice(n, vol, when) {
      if (!bufs[n]) return;
      var s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = bufs[n];
      g.gain.value = vol;
      s.connect(g).connect(ctx.destination);
      s.start(when);
    }
    // Schedule the remaining cues on the audio clock (exact, even if the page is busy)
    function schedule() {
      if (scheduled || ctx.state !== "running") return;
      scheduled = true;
      var elapsed = performance.now() - t0;
      CUES.forEach(function (c) {
        // too late for this one? (the drop whoosh can start late: the heart falls for ~0.6 s)
        if (c[1] < elapsed - (c[0] === "drop" ? 450 : 120)) return;
        voice(c[0], c[2], ctx.currentTime + Math.max(0, c[1] - elapsed) / 1000);
      });
    }
    var ready = Promise.all(loads);
    function unlock() {
      var p = ctx.state === "running" ? Promise.resolve() : ctx.resume();
      Promise.all([p, ready]).then(schedule, function () {});
    }
    unlock();
    // A finger that only scrolls does not count as a tap for browsers, so keep
    // listening until a real tap/click/key opens the sound (then stop).
    var EVS = ["pointerup", "touchend", "click", "keydown", "mousedown"];
    function onGesture() {
      if (ctx.state === "running") { EVS.forEach(function (ev) { removeEventListener(ev, onGesture, true); }); return; }
      try { var s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0); } catch (_) {}
      unlock();
    }
    EVS.forEach(function (ev) { addEventListener(ev, onGesture, { capture: true, passive: true }); });
    return { play: function (n, vol) { if (ctx.state === "running") voice(n, vol, ctx.currentTime); } };
  })();

  // even-odd polygon: the whole screen, minus a wobbly circle in the centre
  function wavyHole(R, phase, amp) {
    var w = innerWidth, h = innerHeight, cx = w / 2, cy = h / 2;
    var pts = ["0 0", w + "px 0", w + "px " + h + "px", "0 " + h + "px", "0 0"];
    var N = 96;
    for (var i = 0; i <= N; i++) {
      var a = (i / N) * Math.PI * 2;
      var r = Math.max(0, R + amp * Math.sin(a * 5 + phase) + amp * 0.5 * Math.sin(a * 3 - phase * 1.3));
      pts.push((cx + Math.cos(a) * r).toFixed(1) + "px " + (cy + Math.sin(a) * r).toFixed(1) + "px");
    }
    pts.push("0 0");
    return "polygon(evenodd, " + pts.join(", ") + ")";
  }

  function finish() {
    el.classList.add("is-gone");
    root.classList.remove("is-loading");
  }

  function open() {
    if (el.classList.contains("is-out")) return;
    el.classList.add("is-out");
    sfx.play("open", 0.45);
    resolveReady();
    var start = performance.now();
    var far = Math.hypot(innerWidth, innerHeight) / 2 + 80;
    function step(now) {
      var k = Math.min(1, (now - start) / OPEN);
      var e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; // easeInOutCubic
      var R = e * far;
      // soft waves that grow with the circle (no star shape while it is small)
      var amp = Math.min(22, R * 0.07) * Math.sin(Math.PI * Math.min(1, k * 1.1));
      el.style.clipPath = wavyHole(R, now / 120, amp);
      if (k < 1) requestAnimationFrame(step);
      else finish();
    }
    requestAnimationFrame(step);
  }

  function whenReady() {
    setTimeout(open, Math.max(0, INTRO - (performance.now() - t0)));
  }
  if (document.readyState === "complete") whenReady();
  else addEventListener("load", whenReady, { once: true });
  setTimeout(open, MAX_WAIT);
})();
