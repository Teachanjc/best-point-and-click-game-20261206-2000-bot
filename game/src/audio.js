export function createAudio() {
  const audio = {
    ctx: null,
    master: null,
    muted: false,
    windOn: false,
    musicOn: false,
  };
  audio.ensure = function () {
    if (audio.ctx) {
      if (audio.ctx.state === "suspended") audio.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audio.ctx = new AC();
    audio.master = audio.ctx.createGain();
    audio.master.gain.value = audio.muted ? 0 : 0.9;
    audio.master.connect(audio.ctx.destination);
  };
  audio.toggleMute = function () {
    audio.muted = !audio.muted;
    if (audio.master) audio.master.gain.value = audio.muted ? 0 : 0.9;
    return audio.muted;
  };
  function tone(freq, dur, type, vol, slideTo, delay) {
    if (!audio.ctx || !audio.master) return;
    const t0 = audio.ctx.currentTime + (delay || 0);
    const o = audio.ctx.createOscillator();
    const g = audio.ctx.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(audio.master);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }
  function noiseBurst(dur, vol, filterFreq) {
    if (!audio.ctx || !audio.master) return;
    const len = Math.floor(audio.ctx.sampleRate * dur);
    const buf = audio.ctx.createBuffer(1, len, audio.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = audio.ctx.createBufferSource();
    src.buffer = buf;
    const f = audio.ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = filterFreq || 1200;
    const g = audio.ctx.createGain();
    g.gain.value = vol || 0.25;
    src.connect(f);
    f.connect(g);
    g.connect(audio.master);
    src.start();
  }
  audio.click = function () {
    tone(660, 0.07, "triangle", 0.15);
  };
  audio.unlock = function () {
    tone(1180, 0.09, "square", 0.1);
    tone(1560, 0.12, "square", 0.1, null, 0.09);
    noiseBurst(0.12, 0.12, 3200);
  };
  audio.ignite = function () {
    noiseBurst(0.5, 0.3, 2600);
    tone(180, 0.6, "sawtooth", 0.06, 420);
  };
  audio.horn = function () {
    tone(146.8, 1.6, "sawtooth", 0.22, 146.8);
    tone(220, 1.6, "sawtooth", 0.14, 220);
    tone(293.7, 1.4, "triangle", 0.1, 293.7, 0.1);
  };
  audio.meow = function () {
    tone(620, 0.45, "sine", 0.2, 940);
    tone(620, 0.3, "sine", 0.12, 500, 0.4);
  };
  audio.turn = function () {
    tone(220, 0.08, "square", 0.08);
    tone(180, 0.08, "square", 0.08, null, 0.09);
    noiseBurst(0.08, 0.08, 900);
  };
  audio.pickup = function () {
    tone(520, 0.08, "triangle", 0.15);
    tone(780, 0.1, "triangle", 0.15, null, 0.08);
  };
  audio.startWind = function () {
    if (!audio.ctx || audio.windOn) return;
    audio.windOn = true;
    const len = audio.ctx.sampleRate * 3;
    const buf = audio.ctx.createBuffer(1, len, audio.ctx.sampleRate);
    const d = buf.getChannelData(0);
    let v = 0;
    for (let i = 0; i < len; i++) {
      v = v * 0.98 + (Math.random() * 2 - 1) * 0.02;
      d[i] = v * 8;
    }
    const src = audio.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const f = audio.ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 420;
    const g = audio.ctx.createGain();
    g.gain.value = 0.12;
    const lfo = audio.ctx.createOscillator();
    lfo.frequency.value = 0.13;
    const lg = audio.ctx.createGain();
    lg.gain.value = 0.06;
    lfo.connect(lg);
    lg.connect(g.gain);
    src.connect(f);
    f.connect(g);
    g.connect(audio.master);
    src.start();
    lfo.start();
  };
  audio.startMusic = function () {
    if (!audio.ctx || audio.musicOn) return;
    audio.musicOn = true;
    const notes = [110, 130.8, 98, 146.8];
    let step = 0;
    function playStep() {
      if (!audio.ctx) return;
      const f = notes[step % notes.length];
      tone(f, 3.4, "sine", 0.05);
      tone(f * 1.5, 3.4, "sine", 0.025, null, 0.4);
      step++;
      setTimeout(playStep, 3400);
    }
    playStep();
  };
  return audio;
}
