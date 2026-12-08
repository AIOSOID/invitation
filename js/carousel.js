window.RoyalWedding = window.RoyalWedding || {};

window.RoyalWedding.Carousel = (function () {
  let evIdx = 0;
  let momIdx = 0;

  function positionCards(cards, activeIdx, spreadPx) {
    const n = cards.length;
    cards.forEach(function (card, i) {
      let diff = i - activeIdx;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;

      const abs = Math.abs(diff);
      const tx = diff * spreadPx;
      const scale = abs === 0 ? 1 : abs === 1 ? 0.84 : 0.7;
      const rot = diff * -6;
      const z = 10 - abs;
      const op = abs === 0 ? 1 : abs === 1 ? 0.62 : 0;

      card.style.transform = "translateX(" + tx + "px) scale(" + scale + ") rotate(" + rot + "deg)";
      card.style.zIndex = String(z);
      card.style.opacity = String(op);
      card.style.filter = abs === 0 ? "none" : "blur(1px)";
      card.style.pointerEvents = abs <= 1 ? "auto" : "none";
    });
  }

  function attachSwipe(el, onPrev, onNext) {
    let sx = 0, sy = 0, down = false;
    el.addEventListener("pointerdown", function (e) {
      down = true;
      sx = e.clientX;
      sy = e.clientY;
    });
    el.addEventListener("pointerup", function (e) {
      if (!down) return;
      down = false;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) onNext();
        else onPrev();
      }
    });
    el.addEventListener("pointercancel", function () { down = false; });
  }

  function renderEvents() {
    const track = document.getElementById("events-track");
    const dots = document.getElementById("events-dots");
    if (!track || !dots) return;

    const lang = (window.RoyalWedding.App && window.RoyalWedding.App.getLang()) || "en";
    const dict = window.RoyalWedding.TRANSLATIONS[lang].events;
    const list = (window.WEDDING_CONFIG.events || []).filter(function (e) { return e.enabled !== false; });
    if (!list.length) return;
    evIdx = (evIdx + list.length) % list.length;

    track.innerHTML = "";
    dots.innerHTML = "";

    const cards = list.map(function (ev, idx) {
      const info = dict.items[ev.id] || { name: ev.id, icon: "✦" };
      const dTxt = (ev.date && (ev.date[lang] || ev.date.en)) || "";
      const tTxt = (ev.time && (ev.time[lang] || ev.time.en)) || "";
      const vTxt = (ev.venue && (ev.venue[lang] || ev.venue.en)) || "";
      const dtCombined = [dTxt, tTxt].filter(Boolean).join(" · ") || dict.tba;
      const dcTxt = (ev.dressCode && (ev.dressCode[lang] || ev.dressCode.en)) || "";

      const card = document.createElement("article");
      card.className = "fest-card theme-" + (ev.theme || "wedding");
      card.innerHTML =
        '<div class="fest-card-top"><div class="fest-icon-badge">' + info.icon + '</div></div>' +
        '<div class="fest-card-body">' +
          '<p class="fest-datetime">' + dtCombined + '</p>' +
          '<h3 class="fest-name">' + info.name + '</h3>' +
          '<p class="fest-venue">' + (vTxt || window.WEDDING_CONFIG.wedding.region[lang]) + '</p>' +
          (dcTxt ? (
            '<div class="fest-dress">' +
              '<span class="dress-swatch" style="background:' + (ev.dressSwatch || "#c89d3c") + '"></span>' +
              '<div class="dress-text"><span class="dress-lbl">' + dict.dressCode + '</span><span class="dress-val">' + dcTxt + '</span></div>' +
            '</div>'
          ) : '') +
        '</div>';

      card.addEventListener("click", function () {
        if (idx !== evIdx) {
          evIdx = idx;
          updateEventsPositions();
        }
      });
      track.appendChild(card);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "car-dot" + (idx === evIdx ? " is-active" : "");
      dot.setAttribute("aria-label", info.name);
      dot.addEventListener("click", function () { evIdx = idx; updateEventsPositions(); });
      dots.appendChild(dot);

      return card;
    });

    function updateEventsPositions() {
      const spread = window.innerWidth < 520 ? 195 : 235;
      positionCards(cards, evIdx, spread);
      dots.querySelectorAll(".car-dot").forEach(function (d, i) {
        d.classList.toggle("is-active", i === evIdx);
      });
    }

    track._update = updateEventsPositions;
    track._count = list.length;
    updateEventsPositions();
  }

  function renderMoments() {
    const track = document.getElementById("moments-track");
    const dots = document.getElementById("moments-dots");
    if (!track || !dots) return;

    const lang = (window.RoyalWedding.App && window.RoyalWedding.App.getLang()) || "en";
    const list = window.WEDDING_CONFIG.moments || [];
    if (!list.length) return;
    momIdx = (momIdx + list.length) % list.length;

    track.innerHTML = "";
    dots.innerHTML = "";

    const cards = list.map(function (m, idx) {
      const cap = (m.caption && (m.caption[lang] || m.caption.en)) || "";
      const card = document.createElement("figure");
      card.className = "moment-arch-card";
      card.innerHTML =
        '<img src="' + m.photo + '" alt="' + cap + '" />' +
        (cap ? '<figcaption class="moment-caption-pill">' + cap + '</figcaption>' : '');

      card.addEventListener("click", function () {
        if (idx !== momIdx) {
          momIdx = idx;
          updateMomentsPositions();
        }
      });
      track.appendChild(card);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "car-dot" + (idx === momIdx ? " is-active" : "");
      dot.setAttribute("aria-label", cap || ("Photo " + (idx + 1)));
      dot.addEventListener("click", function () { momIdx = idx; updateMomentsPositions(); });
      dots.appendChild(dot);

      return card;
    });

    function updateMomentsPositions() {
      const spread = window.innerWidth < 520 ? 155 : 205;
      positionCards(cards, momIdx, spread);
      dots.querySelectorAll(".car-dot").forEach(function (d, i) {
        d.classList.toggle("is-active", i === momIdx);
      });
    }

    track._update = updateMomentsPositions;
    track._count = list.length;
    updateMomentsPositions();
  }

  function init() {
    renderEvents();
    renderMoments();

    const evTrack = document.getElementById("events-track");
    const momTrack = document.getElementById("moments-track");

    function stepEv(delta) {
      const n = (evTrack && evTrack._count) || 1;
      evIdx = (evIdx + delta + n) % n;
      if (evTrack && evTrack._update) evTrack._update();
    }
    function stepMom(delta) {
      const n = (momTrack && momTrack._count) || 1;
      momIdx = (momIdx + delta + n) % n;
      if (momTrack && momTrack._update) momTrack._update();
    }

    if (evTrack) attachSwipe(evTrack, function () { stepEv(-1); }, function () { stepEv(1); });
    if (momTrack) attachSwipe(momTrack, function () { stepMom(-1); }, function () { stepMom(1); });

    const ep = document.getElementById("events-prev");
    const en = document.getElementById("events-next");
    if (ep) ep.addEventListener("click", function () { stepEv(-1); });
    if (en) en.addEventListener("click", function () { stepEv(1); });

    const mp = document.getElementById("moments-prev");
    const mn = document.getElementById("moments-next");
    if (mp) mp.addEventListener("click", function () { stepMom(-1); });
    if (mn) mn.addEventListener("click", function () { stepMom(1); });

    window.addEventListener("resize", function () {
      if (evTrack && evTrack._update) evTrack._update();
      if (momTrack && momTrack._update) momTrack._update();
    });
  }

  return { init: init, renderEvents: renderEvents, renderMoments: renderMoments };
})();
