window.RoyalWedding = window.RoyalWedding || {};

window.RoyalWedding.Envelope = (function () {
  let opened = false;

  function typeText(el, fullText, speedMs, done) {
    if (!el) { if (done) done(); return; }
    el.textContent = "";
    el.classList.add("is-typing");
    let i = 0;
    const iv = setInterval(function () {
      i++;
      el.textContent = fullText.slice(0, i);
      if (i >= fullText.length) {
        clearInterval(iv);
        el.classList.remove("is-typing");
        if (done) done();
      }
    }, speedMs || 55);
  }

  function runHeroTypewriter() {
    const brideEl = document.getElementById("hero-bride-name");
    const groomEl = document.getElementById("hero-groom-name");
    const ampEl = document.querySelector(".hero-amp");
    const inviteEl = document.querySelector(".hero-invite-line");
    const scrollCue = document.querySelector(".hero-scroll-cue");

    if (!brideEl || !groomEl) return;
    const brideTxt = brideEl.textContent.trim();
    const groomTxt = groomEl.textContent.trim();

    brideEl.textContent = "";
    groomEl.textContent = "";
    if (ampEl) ampEl.style.opacity = "0";
    if (inviteEl) inviteEl.style.opacity = "0";
    if (scrollCue) scrollCue.style.opacity = "0";

    typeText(brideEl, brideTxt, 55, function () {
      if (ampEl) {
        ampEl.style.transition = "opacity 0.45s ease";
        ampEl.style.opacity = "1";
      }
      setTimeout(function () {
        typeText(groomEl, groomTxt, 55, function () {
          if (inviteEl) {
            inviteEl.style.transition = "opacity 0.7s ease";
            inviteEl.style.opacity = "1";
          }
          if (scrollCue) {
            scrollCue.style.transition = "opacity 0.7s ease";
            scrollCue.style.opacity = "1";
          }
        });
      }, 220);
    });
  }

  function openEnvelope() {
    if (opened) return;
    opened = true;

    const overlay = document.getElementById("envelope-overlay");
    const shell = document.getElementById("env-shell");
    const vellum = document.getElementById("vellum-card");
    const ganesha = document.getElementById("ganesha-stage");
    const hint = document.getElementById("env-hint");

    if (window.RoyalWedding.AudioEngine) {
      window.RoyalWedding.AudioEngine.playWaxCrack();
    }
    if (hint) hint.classList.add("is-hidden");

    // 00:00.5 — Top flap lifts upward carrying the oval wax seal
    if (shell) shell.classList.add("flap-lifting");

    // 00:01.0 — Outer petal flaps part to reveal the embossed card + sheer organza bow
    setTimeout(function () {
      if (shell) shell.classList.add("flaps-parted");
    }, 620);

    // 00:01.6 — Sheer bow unties and ribbon glides outward
    setTimeout(function () {
      if (shell) shell.classList.add("is-gone");
      if (vellum) vellum.classList.add("ribbon-untied");
      if (window.RoyalWedding.AudioEngine) window.RoyalWedding.AudioEngine.playChime(659.25, 0.55);
    }, 1280);

    // 00:02.1 — Vellum curtains part in the center
    setTimeout(function () {
      if (vellum) vellum.classList.add("curtain-open");
    }, 1820);

    // 00:02.8 — Embossed frame fades to the soft blush Ganesha screen (00:03.0)
    setTimeout(function () {
      if (vellum) vellum.classList.add("is-fadeout");
      if (ganesha) ganesha.classList.add("is-active");
    }, 2450);

    // 00:03.5 — Ganesha rises into the Hero Arch crest, overlay dismisses, typewriter begins
    setTimeout(function () {
      if (ganesha) ganesha.classList.add("is-rising");
    }, 3250);

    setTimeout(function () {
      if (overlay) overlay.classList.add("is-dismissed");
      document.body.classList.remove("is-locked");
      if (window.RoyalWedding.Effects) {
        window.RoyalWedding.Effects.burst(window.innerWidth * 0.5, window.innerHeight * 0.32);
      }
      runHeroTypewriter();
    }, 3650);
  }

  function init() {
    const seal = document.getElementById("wax-seal-btn");
    if (seal) seal.addEventListener("click", openEnvelope);
  }

  return { init: init, open: openEnvelope };
})();
