window.RoyalWedding = window.RoyalWedding || {};

window.RoyalWedding.Scenes = (function () {
  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
  const SCENE_KEYS = ["envelope", "scroll", "countdown", "events", "venue", "calendar", "finale"];
  const MOTIFS = { haldi: "☀", mehendi: "❀", sangeet: "♫", wedding: "✦", reception: "✧" };

  let currentScene = 0;
  let isTransitioning = false;
  let activeCeremonyIdx = 0;
  let touchStartX = 0;
  let touchStartY = 0;

  function getEnabledEvents() {
    const list = (window.WEDDING_CONFIG && window.WEDDING_CONFIG.events) || [];
    return list.filter(function (ev) { return ev.enabled !== false; });
  }

  function updateHud() {
    const chapterEl = document.getElementById("hud-chapter-num");
    const titleEl = document.getElementById("hud-scene-title");
    const prevBtn = document.getElementById("nav-prev");
    const nextBtn = document.getElementById("nav-next");

    if (chapterEl) chapterEl.textContent = ROMAN[currentScene] + " / VII";
    if (titleEl) {
      titleEl.setAttribute("data-i18n", "scenes." + SCENE_KEYS[currentScene]);
      if (window.RoyalWedding.App) window.RoyalWedding.App.applyTranslations();
    }

    document.querySelectorAll(".journey-node").forEach(function (node) {
      const idx = parseInt(node.getAttribute("data-goto"), 10);
      node.classList.toggle("is-active", idx === currentScene);
      node.setAttribute("aria-current", idx === currentScene ? "step" : "false");
    });

    if (prevBtn) prevBtn.disabled = currentScene === 0;
    if (nextBtn) nextBtn.disabled = currentScene === SCENE_KEYS.length - 1;
  }

  function goTo(index, instant) {
    const target = Math.max(0, Math.min(SCENE_KEYS.length - 1, index));
    if (target === currentScene && !instant) return;
    if (isTransitioning && !instant) return;

    const veil = document.getElementById("scene-veil");
    const scenes = document.querySelectorAll(".scene");

    const swap = function () {
      scenes.forEach(function (sec, idx) {
        sec.classList.toggle("is-active", idx === target);
        if (idx === target) sec.scrollTop = 0;
      });
      currentScene = target;
      updateHud();

      // Increase particle density on Grand Finale
      if (window.RoyalWedding.Effects) {
        window.RoyalWedding.Effects.setIntensity(currentScene === 6 ? 1.55 : 1);
      }
    };

    if (instant || !veil) {
      swap();
      return;
    }

    isTransitioning = true;
    if (window.RoyalWedding.AudioEngine) {
      window.RoyalWedding.AudioEngine.playChime(440 + target * 36, 0.32);
    }
    veil.classList.add("is-visible");
    setTimeout(function () {
      swap();
      setTimeout(function () {
        veil.classList.remove("is-visible");
        isTransitioning = false;
      }, 220);
    }, 340);
  }

  // ---- SCENE 4: CEREMONY SHOWCASE ----
  function renderCeremonyTabs() {
    const tabsEl = document.getElementById("ceremony-tabs");
    if (!tabsEl) return;
    const events = getEnabledEvents();
    const lang = (window.RoyalWedding.App && window.RoyalWedding.App.getLang()) || "en";
    const dictItems = window.RoyalWedding.TRANSLATIONS[lang].events.items;

    tabsEl.innerHTML = "";
    events.forEach(function (ev, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ceremony-tab" + (idx === activeCeremonyIdx ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === activeCeremonyIdx ? "true" : "false");
      btn.textContent = (dictItems[ev.id] && dictItems[ev.id].name) || ev.id;
      btn.addEventListener("click", function () { selectCeremony(idx); });
      tabsEl.appendChild(btn);
    });
  }

  function renderCeremonyDetail() {
    const events = getEnabledEvents();
    if (!events.length) return;
    if (activeCeremonyIdx >= events.length) activeCeremonyIdx = 0;

    const ev = events[activeCeremonyIdx];
    const lang = (window.RoyalWedding.App && window.RoyalWedding.App.getLang()) || "en";
    const dict = window.RoyalWedding.TRANSLATIONS[lang].events;
    const itemDict = dict.items[ev.id] || { tag: "", name: ev.id, desc: "" };

    const sceneEl = document.getElementById("scene-3");
    if (sceneEl) {
      sceneEl.classList.remove("theme-haldi", "theme-mehendi", "theme-sangeet", "theme-wedding", "theme-reception");
      sceneEl.classList.add("theme-" + (ev.theme || "wedding"));
    }

    const motifEl = document.getElementById("ceremony-motif");
    const tagEl = document.getElementById("ceremony-tag");
    const nameEl = document.getElementById("ceremony-name");
    const descEl = document.getElementById("ceremony-desc");
    const dateEl = document.getElementById("ceremony-date");
    const timeEl = document.getElementById("ceremony-time");
    const venueEl = document.getElementById("ceremony-venue");
    const countEl = document.getElementById("ceremony-count");

    if (motifEl) motifEl.textContent = MOTIFS[ev.id] || "✦";
    if (tagEl) tagEl.textContent = itemDict.tag;
    if (nameEl) nameEl.textContent = itemDict.name;
    if (descEl) descEl.textContent = itemDict.desc;

    const setField = function (el, valObj) {
      if (!el) return;
      const val = (valObj && (valObj[lang] || valObj.en)) || "";
      if (val) {
        el.textContent = val;
        el.classList.remove("is-placeholder");
      } else {
        el.textContent = dict.tba;
        el.classList.add("is-placeholder");
      }
    };

    setField(dateEl, ev.date);
    setField(timeEl, ev.time);
    setField(venueEl, ev.venue);

    if (countEl) countEl.textContent = (activeCeremonyIdx + 1) + " / " + events.length;
    renderCeremonyTabs();
  }

  function selectCeremony(idx) {
    const events = getEnabledEvents();
    if (!events.length) return;
    const nextIdx = (idx + events.length) % events.length;
    if (nextIdx === activeCeremonyIdx) return;

    const frame = document.querySelector(".ceremony-frame");
    if (frame) frame.classList.add("is-switching");
    if (window.RoyalWedding.AudioEngine) window.RoyalWedding.AudioEngine.playChime(523.25, 0.28);

    setTimeout(function () {
      activeCeremonyIdx = nextIdx;
      renderCeremonyDetail();
      if (frame) frame.classList.remove("is-switching");
    }, 200);
  }

  // ---- SCENE 5: ROYAL VENUE REVEAL ----
  function renderVenue() {
    const cfg = window.WEDDING_CONFIG;
    const lang = (window.RoyalWedding.App && window.RoyalWedding.App.getLang()) || "en";
    const dict = window.RoyalWedding.TRANSLATIONS[lang].venue;
    const v = cfg.venue || {};

    const pill = document.getElementById("venue-status-pill");
    const nameEl = document.getElementById("venue-name");
    const addrEl = document.getElementById("venue-address");
    const cityEl = document.getElementById("venue-city-state");
    const dtEl = document.getElementById("venue-datetime");
    const dirBtn = document.getElementById("btn-directions");
    const mapCap = document.getElementById("map-region-caption");
    const mapSub = document.getElementById("map-sub-caption");

    const cityTxt = (v.cityState && (v.cityState[lang] || v.cityState.en)) || cfg.wedding.region[lang];
    const dtTxt = (v.eventDateTime && (v.eventDateTime[lang] || v.eventDateTime.en)) || cfg.wedding.displayDate[lang];

    if (cityEl) cityEl.textContent = cityTxt;
    if (dtEl) dtEl.textContent = dtTxt;
    if (mapCap) mapCap.textContent = cityTxt;

    if (v.isConfigured && (v.name[lang] || v.name.en)) {
      if (pill) pill.textContent = dict.statusConfirmed;
      if (nameEl) nameEl.textContent = v.name[lang] || v.name.en;
      if (addrEl) addrEl.textContent = (v.address && (v.address[lang] || v.address.en)) || cityTxt;
      if (mapSub) mapSub.textContent = dict.mapSubConfirmed;
      if (dirBtn) {
        dirBtn.href = v.mapUrl || ("https://maps.google.com/?q=" + encodeURIComponent(cityTxt));
        dirBtn.classList.remove("is-disabled");
        dirBtn.querySelector("span").textContent = dict.directionsBtn;
      }
    } else {
      if (pill) pill.textContent = dict.statusSoon;
      if (nameEl) nameEl.textContent = dict.comingSoonTitle;
      if (addrEl) addrEl.textContent = dict.comingSoonAddress;
      if (mapSub) mapSub.textContent = dict.mapSubSoon;
      if (dirBtn) {
        dirBtn.href = "#";
        dirBtn.classList.add("is-disabled");
        dirBtn.querySelector("span").textContent = dict.directionsSoon;
      }
    }
  }

  function init() {
    // Global data-goto buttons
    document.querySelectorAll("[data-goto]").forEach(function (el) {
      el.addEventListener("click", function () {
        const idx = parseInt(el.getAttribute("data-goto"), 10);
        if (!isNaN(idx)) goTo(idx);
      });
    });

    const prevBtn = document.getElementById("nav-prev");
    const nextBtn = document.getElementById("nav-next");
    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(currentScene - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(currentScene + 1); });

    const cPrev = document.getElementById("ceremony-prev");
    const cNext = document.getElementById("ceremony-next");
    if (cPrev) cPrev.addEventListener("click", function () { selectCeremony(activeCeremonyIdx - 1); });
    if (cNext) cNext.addEventListener("click", function () { selectCeremony(activeCeremonyIdx + 1); });

    // Keyboard navigation (ignore when typing in RSVP inputs)
    document.addEventListener("keydown", function (e) {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea") return;
      if (e.key === "ArrowRight") goTo(currentScene + 1);
      if (e.key === "ArrowLeft") goTo(currentScene - 1);
    });

    // Mobile horizontal swipe between scenes (disabled while dragging scroll)
    const stage = document.getElementById("stage");
    if (stage) {
      stage.addEventListener("touchstart", function (e) {
        if (e.target.closest("#royal-scroll")) return;
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      }, { passive: true });

      stage.addEventListener("touchend", function (e) {
        if (e.target.closest("#royal-scroll")) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) goTo(currentScene + 1);
          else goTo(currentScene - 1);
        }
      }, { passive: true });
    }

    renderCeremonyDetail();
    renderVenue();
    updateHud();
  }

  return {
    init: init,
    goTo: goTo,
    getCurrentScene: function () { return currentScene; },
    renderCeremonyDetail: renderCeremonyDetail,
    renderVenue: renderVenue
  };
})();
