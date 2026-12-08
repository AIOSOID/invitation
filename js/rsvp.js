window.RoyalWedding = window.RoyalWedding || {};

window.RoyalWedding.RSVP = (function () {
  function getCleanPhone() {
    const raw = (window.WEDDING_CONFIG && window.WEDDING_CONFIG.rsvp && window.WEDDING_CONFIG.rsvp.whatsappNumber) || "";
    return String(raw).replace(/[^0-9]/g, "");
  }

  function composeMessage() {
    const form = document.getElementById("rsvp-form");
    const name = (document.getElementById("rsvp-name").value || "").trim();
    const attendance = form.querySelector("input[name='attendance']:checked").value;
    const guests = document.getElementById("rsvp-guests").value || "1";
    const msg = (document.getElementById("rsvp-message").value || "").trim();
    const cfg = window.WEDDING_CONFIG;

    const statusLine = attendance === "accept"
      ? "Attendance: Joyfully Accepts (" + guests + " guest" + (guests === "1" ? "" : "s") + ")"
      : "Attendance: Regretfully Declines";

    const lines = [
      "Royal Wedding RSVP — " + cfg.couple.bride.en + " & " + cfg.couple.groom.en + " (13 December 2026)",
      "Guest Name: " + name,
      statusLine
    ];
    if (msg) lines.push("Blessings / Message: " + msg);
    return lines.join("\n");
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(function () {
        fallbackCopy(text, onDone);
      });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    if (onDone) onDone();
  }

  function updateConfigState() {
    const phone = getCleanPhone();
    const notice = document.getElementById("rsvp-config-notice");
    const waBtn = document.getElementById("btn-rsvp-whatsapp");
    if (!notice || !waBtn) return;

    if (!phone) {
      notice.classList.remove("hidden");
      waBtn.classList.add("is-disabled");
      waBtn.setAttribute("disabled", "disabled");
    } else {
      notice.classList.add("hidden");
      waBtn.classList.remove("is-disabled");
      waBtn.removeAttribute("disabled");
    }
  }

  function init() {
    const form = document.getElementById("rsvp-form");
    const guestsInput = document.getElementById("rsvp-guests");
    const guestsWrap = document.getElementById("rsvp-guests-wrap");
    const decBtn = document.getElementById("guests-dec");
    const incBtn = document.getElementById("guests-inc");
    const copyBtn = document.getElementById("btn-rsvp-copy");
    const statusEl = document.getElementById("rsvp-status");
    if (!form) return;

    updateConfigState();

    // Toggle guest count visibility on decline
    form.querySelectorAll("input[name='attendance']").forEach(function (radio) {
      radio.addEventListener("change", function () {
        if (radio.value === "decline" && radio.checked) {
          guestsWrap.style.opacity = "0.4";
          guestsWrap.style.pointerEvents = "none";
        } else {
          guestsWrap.style.opacity = "1";
          guestsWrap.style.pointerEvents = "auto";
        }
      });
    });

    if (decBtn) {
      decBtn.addEventListener("click", function () {
        const v = Math.max(1, parseInt(guestsInput.value, 10) - 1);
        guestsInput.value = String(v);
      });
    }
    if (incBtn) {
      incBtn.addEventListener("click", function () {
        const v = Math.min(20, parseInt(guestsInput.value, 10) + 1);
        guestsInput.value = String(v);
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const lang = (window.RoyalWedding.App && window.RoyalWedding.App.getLang()) || "en";
      const dict = window.RoyalWedding.TRANSLATIONS[lang].rsvp;
      const nameVal = (document.getElementById("rsvp-name").value || "").trim();

      if (!nameVal) {
        statusEl.style.color = "#8b1d2c";
        statusEl.textContent = dict.nameRequired;
        document.getElementById("rsvp-name").focus();
        return;
      }

      const phone = getCleanPhone();
      if (!phone) return;

      const text = composeMessage();
      const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
      statusEl.style.color = "#165e3d";
      statusEl.textContent = dict.whatsappOpening;
      if (window.RoyalWedding.AudioEngine) window.RoyalWedding.AudioEngine.playChime(659.25, 0.5);
      window.open(url, "_blank", "noopener,noreferrer");
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const lang = (window.RoyalWedding.App && window.RoyalWedding.App.getLang()) || "en";
        const dict = window.RoyalWedding.TRANSLATIONS[lang].rsvp;
        const nameVal = (document.getElementById("rsvp-name").value || "").trim();
        if (!nameVal) {
          statusEl.style.color = "#8b1d2c";
          statusEl.textContent = dict.nameRequired;
          document.getElementById("rsvp-name").focus();
          return;
        }
        copyText(composeMessage(), function () {
          statusEl.style.color = "#165e3d";
          statusEl.textContent = dict.copiedSuccess;
          if (window.RoyalWedding.AudioEngine) window.RoyalWedding.AudioEngine.playChime(783.99, 0.45);
        });
      });
    }
  }

  return { init: init, updateConfigState: updateConfigState };
})();
