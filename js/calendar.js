window.RoyalWedding = window.RoyalWedding || {};

window.RoyalWedding.Calendar = (function () {
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function escapeICS(s) {
    return String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  }

  function getInfo() {
    const cfg = window.WEDDING_CONFIG;
    const lang = (window.RoyalWedding.App && window.RoyalWedding.App.getLang()) || "en";
    const dict = window.RoyalWedding.TRANSLATIONS[lang].calendar;
    const bride = cfg.couple.bride[lang] || cfg.couple.bride.en;
    const groom = cfg.couple.groom[lang] || cfg.couple.groom.en;
    let loc = cfg.wedding.region[lang] || cfg.wedding.region.en;
    if (cfg.venue && cfg.venue.isConfigured && (cfg.venue.name[lang] || cfg.venue.name.en)) {
      loc = (cfg.venue.name[lang] || cfg.venue.name.en) + ", " + (cfg.venue.address[lang] || cfg.venue.address.en || loc);
    }
    return {
      title: dict.eventPrefix + " " + bride + " & " + groom,
      loc: loc,
      dateISO: cfg.wedding.dateISO || "2026-12-13",
      startTime: cfg.wedding.startTimeIST || "",
      endTime: cfg.wedding.endTimeIST || "",
      desc: "With the blessings of our families, we joyfully invite you to celebrate the wedding of " + cfg.couple.bride.en + " & " + cfg.couple.groom.en + "."
    };
  }

  function buildICS() {
    const ev = getInfo();
    const parts = ev.dateISO.split("-");
    const y = parseInt(parts[0], 10), m = parseInt(parts[1], 10), d = parseInt(parts[2], 10);
    const compact = parts.join("");
    const now = new Date();
    const stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) + "T" +
      pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + pad(now.getUTCSeconds()) + "Z";

    let dtStart, dtEnd;
    if (!ev.startTime) {
      const nxt = new Date(Date.UTC(y, m - 1, d + 1));
      const nxtCompact = nxt.getUTCFullYear() + pad(nxt.getUTCMonth() + 1) + pad(nxt.getUTCDate());
      dtStart = "DTSTART;VALUE=DATE:" + compact;
      dtEnd = "DTEND;VALUE=DATE:" + nxtCompact;
    } else {
      const sObj = new Date(ev.dateISO + "T" + ev.startTime + ":00+05:30");
      const eObj = ev.endTime ? new Date(ev.dateISO + "T" + ev.endTime + ":00+05:30") : new Date(sObj.getTime() + 4 * 3600 * 1000);
      const fmt = function (dt) {
        return dt.getUTCFullYear() + pad(dt.getUTCMonth() + 1) + pad(dt.getUTCDate()) + "T" + pad(dt.getUTCHours()) + pad(dt.getUTCMinutes()) + "00Z";
      };
      dtStart = "DTSTART:" + fmt(sObj);
      dtEnd = "DTEND:" + fmt(eObj);
    }

    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Royal Wedding Experience 360//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:royal-wedding-2026-ba@invitation",
      "DTSTAMP:" + stamp,
      dtStart,
      dtEnd,
      "SUMMARY:" + escapeICS(ev.title),
      "DESCRIPTION:" + escapeICS(ev.desc),
      "LOCATION:" + escapeICS(ev.loc),
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
  }

  function googleUrl() {
    const ev = getInfo();
    const parts = ev.dateISO.split("-");
    const y = parseInt(parts[0], 10), m = parseInt(parts[1], 10), d = parseInt(parts[2], 10);
    const compact = parts.join("");
    const nxt = new Date(Date.UTC(y, m - 1, d + 1));
    const nxtCompact = nxt.getUTCFullYear() + pad(nxt.getUTCMonth() + 1) + pad(nxt.getUTCDate());
    return "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(ev.title) +
      "&dates=" + encodeURIComponent(compact + "/" + nxtCompact) +
      "&details=" + encodeURIComponent(ev.desc) +
      "&location=" + encodeURIComponent(ev.loc);
  }

  function downloadICS() {
    const blob = new Blob([buildICS()], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Royal-Wedding-Bishnupriya-Aditya-2026.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    if (window.RoyalWedding.AudioEngine) window.RoyalWedding.AudioEngine.playChime(783.99, 0.5);
    if (window.RoyalWedding.App) {
      const lang = window.RoyalWedding.App.getLang();
      window.RoyalWedding.App.showToast(window.RoyalWedding.TRANSLATIONS[lang].calendar.downloaded);
    }
  }

  function render() {
    const g = document.getElementById("btn-google-cal");
    if (g) g.href = googleUrl();
  }

  function init() {
    render();
    const b1 = document.getElementById("btn-add-cal");
    const b2 = document.getElementById("btn-finale-cal");
    if (b1) b1.addEventListener("click", downloadICS);
    if (b2) b2.addEventListener("click", downloadICS);
  }

  return { init: init, render: render, downloadICS: downloadICS };
})();
