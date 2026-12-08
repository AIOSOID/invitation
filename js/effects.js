window.RoyalWedding = window.RoyalWedding || {};

window.RoyalWedding.Effects = (function () {
  let canvas, ctx, w = 0, h = 0, rafId = null;
  let petals = [];
  let burstPetals = [];
  let reducedMotion = false;

  const COLORS = ["#e89eb0", "#f4c2cd", "#d46a84", "#ebd088", "#c89d3c"];

  function makePetal(randomY) {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -15,
      r: 4 + Math.random() * 4.5,
      vx: (Math.random() - 0.5) * 0.55,
      vy: 0.45 + Math.random() * 0.65,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      alpha: 0.35 + Math.random() * 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    };
  }

  function resize() {
    if (!canvas) return;
    w = window.innerWidth;
    h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function burst(cx, cy) {
    if (reducedMotion) return;
    const ox = typeof cx === "number" ? cx : w * 0.5;
    const oy = typeof cy === "number" ? cy : h * 0.45;
    for (let i = 0; i < 36; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.2 + Math.random() * 4.8;
      burstPetals.push({
        x: ox,
        y: oy,
        r: 4 + Math.random() * 5,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.2,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.14,
        alpha: 0.95,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]
      });
    }
  }

  function draw() {
    if (!ctx || reducedMotion) return;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.x += p.vx + Math.sin(p.rot) * 0.25;
      p.y += p.vy;
      p.rot += p.spin;
      if (p.y > h + 20) { p.y = -15; p.x = Math.random() * w; }
      if (p.x < -20) p.x = w + 15;
      if (p.x > w + 20) p.x = -15;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r * 1.45, p.r * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = burstPetals.length - 1; i >= 0; i--) {
      const b = burstPetals[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.11;
      b.rot += b.spin;
      b.alpha -= 0.014;
      if (b.alpha <= 0) { burstPetals.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = b.alpha;
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, b.r * 1.4, b.r * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    rafId = requestAnimationFrame(draw);
  }

  function init() {
    canvas = document.getElementById("petal-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resize();
    const count = window.innerWidth < 640 ? 18 : 30;
    petals = [];
    for (let i = 0; i < count; i++) petals.push(makePetal(true));

    window.addEventListener("resize", resize);
    if (!reducedMotion) rafId = requestAnimationFrame(draw);
  }

  return { init: init, burst: burst };
})();
