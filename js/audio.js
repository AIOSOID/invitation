window.RoyalWedding = window.RoyalWedding || {};

window.RoyalWedding.AudioEngine = (function () {
  let ctx = null;
  let musicEnabled = false;
  let drone = null;
  let customAudio = null;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume().catch(function () {});
    return ctx;
  }

function startMusic() {
    const cfg = (window.WEDDING_CONFIG && window.WEDDING_CONFIG.audio) || {};
    const vol = typeof cfg.defaultVolume === "number" ? cfg.defaultVolume : 0.36;

    if (cfg.customMusicUrl) {
      if (!customAudio) {
        customAudio = new Audio(cfg.customMusicUrl);
        customAudio.loop = true;
        customAudio.preload = "auto";
        customAudio.volume = vol;
      }
      const playPromise = customAudio.play();
      if (playPromise !== undefined) {
        return playPromise.then(function () {
          musicEnabled = true;
          return true;
        }).catch(function () {
          musicEnabled = false;
          return false;
        });
      }
      musicEnabled = true;
      return Promise.resolve(true);
    }

    const c = ensureCtx();
    if (!c) return Promise.resolve(false);
    stopDrone();

    const master = c.createGain();
    master.gain.setValueAtTime(0.0001, c.currentTime);
    master.gain.exponentialRampToValueAtTime(Math.max(0.035, vol * 0.2), c.currentTime + 1.6);

    const filter = c.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(520, c.currentTime);
    filter.connect(master);
    master.connect(c.destination);

    const freqs = [138.59, 207.65, 277.18, 415.30];
    const oscs = freqs.map(function (f, i) {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = i % 2 === 0 ? "triangle" : "sine";
      o.frequency.setValueAtTime(f, c.currentTime);
      g.gain.setValueAtTime(i === 0 ? 0.35 : 0.16 / (i + 0.5), c.currentTime);
      o.connect(g);
      g.connect(filter);
      o.start();
      return o;
    });

    const lfo = c.createOscillator();
    const lfoGain = c.createGain();
    lfo.frequency.setValueAtTime(0.14, c.currentTime);
    lfoGain.gain.setValueAtTime(120, c.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    drone = { master: master, oscs: oscs, lfo: lfo };
    musicEnabled = true;
    return Promise.resolve(true);
  }

  function stopDrone() {
    if (drone && ctx) {
      try {
        const now = ctx.currentTime;
        drone.master.gain.cancelScheduledValues(now);
        drone.master.gain.setValueAtTime(Math.max(0.0001, drone.master.gain.value), now);
        drone.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        const old = drone;
        setTimeout(function () {
          old.oscs.forEach(function (o) { try { o.stop(); } catch (e) {} });
          try { old.lfo.stop(); } catch (e) {}
        }, 500);
      } catch (e) {}
      drone = null;
    }
  }

  function stopMusic() {
    if (customAudio) customAudio.pause();
    stopDrone();
    musicEnabled = false;
  }

  function toggleMusic() {
    if (musicEnabled) stopMusic();
    else startMusic();
    return musicEnabled;
  }

  function playChime(freq, dur) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(freq || 587.33, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.07, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + (dur || 0.5));
    o.connect(g);
    g.connect(c.destination);
    o.start(now);
    o.stop(now + (dur || 0.5) + 0.05);
  }

  function playWaxCrack() {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const len = Math.floor(c.sampleRate * 0.16);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.2));
    const src = c.createBufferSource();
    src.buffer = buf;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1400, now);
    const g = c.createGain();
    g.gain.setValueAtTime(0.22, now);
    src.connect(bp);
    bp.connect(g);
    g.connect(c.destination);
    src.start(now);
    setTimeout(function () { playChime(554.37, 0.65); }, 100);
    setTimeout(function () { playChime(830.61, 0.8); }, 220);
  }

  return {
    startMusic: startMusic,
    stopMusic: stopMusic,
    toggleMusic: toggleMusic,
    isMusicEnabled: function () { return musicEnabled; },
    playChime: playChime,
    playWaxCrack: playWaxCrack
  };
})();
