window.RoyalWedding = window.RoyalWedding || {};

window.RoyalWedding.Scroll = (function () {
  let scrollEl, winEl, parchEl, handleEl, tasselEl;
  let progress = 0;
  let dragging = false;
  let startY = 0;
  let startP = 0;
  let revealed = false;

  function maxH() {
    return parchEl ? Math.max(295, parchEl.scrollHeight + 6) : 310;
  }

  function setProgress(p, smooth) {
    progress = Math.max(0, Math.min(1, p));
    if (!winEl) return;
    winEl.classList.toggle("is-smooth", Boolean(smooth));
    winEl.style.height = Math.round(maxH() * progress) + "px";
    if (handleEl) handleEl.setAttribute("aria-valuenow", String(Math.round(progress * 100)));

    if (progress >= 0.92 && !revealed) {
      revealed = true;
      if (scrollEl) scrollEl.setAttribute("data-open", "true");
      if (window.RoyalWedding.AudioEngine) window.RoyalWedding.AudioEngine.playChime(659.25, 0.7);
      if (window.RoyalWedding.Effects) {
        const rect = scrollEl.getBoundingClientRect();
        window.RoyalWedding.Effects.burst(rect.left + rect.width / 2, rect.top + rect.height * 0.5);
      }
    }
  }

  function openFully() {
    setProgress(1, true);
  }

  function init() {
    scrollEl = document.getElementById("pull-scroll");
    winEl = document.getElementById("pull-window");
    parchEl = document.getElementById("pull-parchment");
    handleEl = document.getElementById("pull-handle");
    tasselEl = document.getElementById("silk-tassel");
    if (!scrollEl || !winEl) return;

    scrollEl.addEventListener("pointerdown", function (e) {
      if (revealed) return;
      dragging = true;
      startY = e.clientY;
      startP = progress;
      if (scrollEl.setPointerCapture) {
        try { scrollEl.setPointerCapture(e.pointerId); } catch (err) {}
      }
    });

    scrollEl.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      const dy = e.clientY - startY;
      setProgress(startP + dy / Math.max(180, maxH()), false);
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      const moved = Math.abs(e.clientY - startY);
      if (moved < 10 || progress >= 0.32) openFully();
      else setProgress(0, true);
    }

    scrollEl.addEventListener("pointerup", endDrag);
    scrollEl.addEventListener("pointercancel", endDrag);

    if (tasselEl) {
      tasselEl.addEventListener("click", function (e) {
        e.stopPropagation();
        openFully();
      });
    }

    if (handleEl) {
      handleEl.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFully();
        }
      });
    }
  }

  return { init: init, openFully: openFully };
})();
