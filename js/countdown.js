window.RoyalWedding = window.RoyalWedding || {};

window.RoyalWedding.Countdown = (function () {
  let timer = null;
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function render() {
    const cfg = window.WEDDING_CONFIG.wedding;
    const dateISO = cfg.dateISO || "2026-12-13";
    const startTime = cfg.startTimeIST || "00:00";
    const startTs = new Date(dateISO + "T" + startTime + ":00+05:30").getTime();
    const endTs = new Date(dateISO + "T23:59:59+05:30").getTime();
    const now = Date.now();

    const cdWrap = document.getElementById("inline-countdown");
    const celWrap = document.getElementById("cd-celebration");
    const lang = (window.RoyalWedding.App && window.RoyalWedding.App.getLang()) || "en";
    const dict = window.RoyalWedding.TRANSLATIONS[lang].countdown;

    if (now >= startTs) {
      if (cdWrap) cdWrap.classList.add("hidden");
      if (celWrap) celWrap.classList.remove("hidden");
      const tEl = document.getElementById("cd-cel-title");
      const sEl = document.getElementById("cd-cel-sub");
      if (now <= endTs) {
        if (tEl) tEl.textContent = dict.todayTitle;
        if (sEl) sEl.textContent = dict.todaySubtitle;
      } else {
        if (tEl) tEl.textContent = dict.pastTitle;
        if (sEl) sEl.textContent = dict.pastSubtitle;
      }
      return;
    }

    if (cdWrap) cdWrap.classList.remove("hidden");
    if (celWrap) celWrap.classList.add("hidden");

    const totalSec = Math.floor(Math.max(0, startTs - now) / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;

    const dEl = document.getElementById("cd-days");
    const hEl = document.getElementById("cd-hours");
    const mEl = document.getElementById("cd-minutes");
    const sEl = document.getElementById("cd-seconds");
    if (dEl) dEl.textContent = pad(d);
    if (hEl) hEl.textContent = pad(h);
    if (mEl) mEl.textContent = pad(m);
    if (sEl) sEl.textContent = pad(s);
  }

  function init() {
    render();
    if (timer) clearInterval(timer);
    timer = setInterval(render, 1000);
  }

  return { init: init, render: render };
})();
