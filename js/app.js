window.RoyalWedding = window.RoyalWedding || {};

window.RoyalWedding.App = (function () {
  let currentLang = "en";
  let toastTimer = null;

  function resolveKey(obj, path) {
    return path.split(".").reduce(function (a, k) {
      return a && a[k] !== undefined ? a[k] : null;
    }, obj);
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el || !msg) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-visible"); }, 2600);
  }

  function renderVenue() {
    const cfg = window.WEDDING_CONFIG;
    const dict = window.RoyalWedding.TRANSLATIONS[currentLang].venue;
    const v = cfg.venue || {};
    const city = (v.cityState && (v.cityState[currentLang] || v.cityState.en)) || cfg.wedding.region[currentLang];

    const nameEl = document.getElementById("venue-name");
    const addrEl = document.getElementById("venue-address");
    const mapLbl = document.getElementById("map-venue-label");
    const mapHint = document.getElementById("map-tap-hint");
    const dirBtn = document.getElementById("btn-directions");
    const scrollSub = document.getElementById("scroll-venue-sub");

    if (v.isConfigured && (v.name[currentLang] || v.name.en)) {
      const vName = v.name[currentLang] || v.name.en;
      const vAddr = (v.address && (v.address[currentLang] || v.address.en)) || city;
      if (nameEl) nameEl.textContent = vName;
      if (addrEl) addrEl.textContent = vAddr;
      if (mapLbl) mapLbl.textContent = vName;
      if (mapHint) mapHint.textContent = dict.tapToOpen;
      if (scrollSub) scrollSub.textContent = vName + " · " + city;
      if (dirBtn) {
        dirBtn.href = v.mapUrl || ("https://maps.google.com/?q=" + encodeURIComponent(vName + " " + vAddr));
        dirBtn.classList.remove("is-disabled");
        dirBtn.querySelectorAll("span")[1].textContent = dict.directionsBtn;
      }
    } else {
      if (nameEl) nameEl.textContent = dict.comingSoonTitle;
      if (addrEl) addrEl.textContent = dict.comingSoonAddress;
      if (mapLbl) mapLbl.textContent = city;
      if (mapHint) mapHint.textContent = dict.tapSoon;
      if (scrollSub) scrollSub.textContent = city;
      if (dirBtn) {
        dirBtn.href = "#";
        dirBtn.classList.add("is-disabled");
        dirBtn.querySelectorAll("span")[1].textContent = dict.directionsSoon;
      }
    }
  }

  function applyConfig() {
    const cfg = window.WEDDING_CONFIG;
    if (!cfg) return;

    document.querySelectorAll("[data-config='monogram']").forEach(function (el) {
      el.textContent = cfg.couple.monogram || "BA";
    });
    document.querySelectorAll("[data-couple='bride']").forEach(function (el) {
      el.textContent = cfg.couple.bride[currentLang] || cfg.couple.bride.en;
    });
    document.querySelectorAll("[data-couple='groom']").forEach(function (el) {
      el.textContent = cfg.couple.groom[currentLang] || cfg.couple.groom.en;
    });

    const bp = document.getElementById("hero-bride-parents");
    const gp = document.getElementById("hero-groom-parents");
    const bpTxt = cfg.couple.brideParents && (cfg.couple.brideParents[currentLang] || cfg.couple.brideParents.en);
    const gpTxt = cfg.couple.groomParents && (cfg.couple.groomParents[currentLang] || cfg.couple.groomParents.en);
    if (bp) { bp.textContent = bpTxt || ""; bp.classList.toggle("hidden", !bpTxt); }
    if (gp) { gp.textContent = gpTxt || ""; gp.classList.toggle("hidden", !gpTxt); }

    const heroBg = document.getElementById("hero-bg-photo");
    if (heroBg && cfg.couple.coupleHeroPhoto) heroBg.src = cfg.couple.coupleHeroPhoto;

    document.querySelectorAll("[data-wedding='weekday']").forEach(function (el) {
      el.textContent = cfg.wedding.weekday[currentLang] || cfg.wedding.weekday.en;
    });
    document.querySelectorAll("[data-wedding='dayNum']").forEach(function (el) {
      el.textContent = cfg.wedding.dayNum || "13";
    });
    document.querySelectorAll("[data-wedding='monthYear']").forEach(function (el) {
      el.textContent = cfg.wedding.monthYear[currentLang] || cfg.wedding.monthYear.en;
    });
    document.querySelectorAll("[data-wedding='displayDate']").forEach(function (el) {
      el.textContent = cfg.wedding.displayDate[currentLang] || cfg.wedding.displayDate.en;
    });
    document.querySelectorAll("[data-wedding='region']").forEach(function (el) {
      el.textContent = cfg.wedding.region[currentLang] || cfg.wedding.region.en;
    });

    const seeYou = document.getElementById("see-you-line");
    if (seeYou) {
      const prefix = window.RoyalWedding.TRANSLATIONS[currentLang].saveDate.seeYouPrefix;
      const wd = cfg.wedding.weekday[currentLang] || cfg.wedding.weekday.en;
      const dd = cfg.wedding.displayDate[currentLang] || cfg.wedding.displayDate.en;
      const dt = (cfg.wedding.displayTime && (cfg.wedding.displayTime[currentLang] || cfg.wedding.displayTime.en)) || "7:00 PM IST";
      seeYou.textContent = prefix + " " + wd + ", " + dd + " · " + dt;
    }
  }

  function applyTranslations() {
    const dict = window.RoyalWedding.TRANSLATIONS[currentLang] || window.RoyalWedding.TRANSLATIONS.en;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const val = resolveKey(dict, el.getAttribute("data-i18n"));
      if (val !== null) {
        if (String(val).indexOf("<br>") !== -1) el.innerHTML = val;
        else el.textContent = val;
      }
    });
    applyConfig();
  }

  function setLanguage(lang) {
    if (!window.RoyalWedding.TRANSLATIONS[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.body.classList.remove("lang-en", "lang-hi", "lang-or");
    document.body.classList.add("lang-" + lang);
    document.querySelectorAll(".lang-pill").forEach(function (btn) {
      const on = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    applyTranslations();
    renderVenue();
    if (window.RoyalWedding.Countdown) window.RoyalWedding.Countdown.render();
    if (window.RoyalWedding.Calendar) window.RoyalWedding.Calendar.render();
    if (window.RoyalWedding.Carousel) {
      window.RoyalWedding.Carousel.renderEvents();
      window.RoyalWedding.Carousel.renderMoments();
    }
  }

  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    els.forEach(function (el) { io.observe(el); });
  }

  function copyAddress() {
    const cfg = window.WEDDING_CONFIG;
    const v = cfg.venue || {};
    const txt = (v.isConfigured && v.name.en)
      ? (v.name.en + ", " + (v.address.en || "") + ", " + (v.cityState.en || "Odisha, India"))
      : "Odisha, India (Exact venue details coming soon)";
    const msg = window.RoyalWedding.TRANSLATIONS[currentLang].venue.copiedToast;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { showToast(msg); }).catch(function () { showToast(msg); });
    } else {
      showToast(msg);
    }
  }

  function shareInvitation() {
    const cfg = window.WEDDING_CONFIG;
    const dict = window.RoyalWedding.TRANSLATIONS[currentLang].toast;
    const title = "Royal Wedding Invitation — " + cfg.couple.bride.en + " & " + cfg.couple.groom.en;
    const text = "You are joyfully invited to the wedding of " + cfg.couple.bride.en + " & " + cfg.couple.groom.en + " on 13 December 2026 in Odisha, India.";
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url }).catch(function () {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { showToast(dict.shareCopied); }).catch(function () { showToast(dict.shareFallback); });
    } else {
      showToast(dict.shareFallback);
    }
  }

  function init() {
    // Language switcher
    document.querySelectorAll(".lang-pill").forEach(function (btn) {
      btn.addEventListener("click", function () { setLanguage(btn.getAttribute("data-lang")); });
    });

    // Music unmuted by default — auto-starts on first user gesture
    let userToggledMusic = false;
    const musicBtn = document.getElementById("btn-music");
    if (musicBtn) {
      musicBtn.addEventListener("click", function () {
        userToggledMusic = true;
        const on = window.RoyalWedding.AudioEngine.toggleMusic();
        musicBtn.classList.toggle("active", on);
        musicBtn.setAttribute("aria-pressed", on ? "true" : "false");
        const dict = window.RoyalWedding.TRANSLATIONS[currentLang].toast;
        showToast(on ? dict.musicOn : dict.musicOff);
      });
    }

    function autoStartMusic(e) {
      if (userToggledMusic || (e.target && e.target.closest("#btn-music"))) return;
      if (window.RoyalWedding.AudioEngine.isMusicEnabled()) {
        cleanupAutoStart();
        return;
      }
      Promise.resolve(window.RoyalWedding.AudioEngine.startMusic()).then(function (started) {
        if (started) {
          cleanupAutoStart();
          if (musicBtn) {
            musicBtn.classList.add("active");
            musicBtn.setAttribute("aria-pressed", "true");
          }
        }
      });
    }

    function cleanupAutoStart() {
      document.removeEventListener("click", autoStartMusic, true);
      document.removeEventListener("touchend", autoStartMusic, true);
      document.removeEventListener("keydown", autoStartMusic, true);
    }

    document.addEventListener("click", autoStartMusic, true);
    document.addEventListener("touchend", autoStartMusic, true);
    document.addEventListener("keydown", autoStartMusic, true);

    const copyBtn = document.getElementById("btn-copy-address");
    if (copyBtn) copyBtn.addEventListener("click", copyAddress);

    const shareBtn = document.getElementById("btn-share");
    if (shareBtn) shareBtn.addEventListener("click", shareInvitation);

    window.RoyalWedding.Effects.init();
    window.RoyalWedding.Envelope.init();
    window.RoyalWedding.Scroll.init();
    window.RoyalWedding.Countdown.init();
    window.RoyalWedding.Calendar.init();
    window.RoyalWedding.Carousel.init();
    initScrollReveal();

    setLanguage((window.WEDDING_CONFIG && window.WEDDING_CONFIG.defaultLanguage) || "en");
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    getLang: function () { return currentLang; },
    setLanguage: setLanguage,
    showToast: showToast
  };
})();
