(function () {
  'use strict';
  const Q = window.Q = window.Q || {};
  // 绒布吸收高频，保留桌板低频和短促的陶瓷余音。
  const profiles = {
    grab: { modes: [[530,.11,.021],[1210,.15,.012],[2400,.07,.009]], noise:.24, decay:.022, filter:.21 },
    hit:  { modes: [[960,.21,.022],[2090,.29,.017],[3620,.22,.012],[5100,.09,.008]], noise:.44, decay:.005, filter:.83 },
    drop: { modes: [[123,.38,.032],[239,.23,.021],[467,.11,.014],[1560,.035,.006]], noise:.32, decay:.008, filter:.085 }
  };
  function synth(ctx, kind) {
    const rate = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, Math.ceil(rate * .23), rate);
    const data = buffer.getChannelData(0);
    const { modes, noise, decay, filter } = profiles[kind];
    let low = 0;
    for (let i = 0; i < data.length; i++) {
      const t = i / rate;
      low += filter * (2 * Math.random() - 1 - low);
      let value = low * noise * Math.exp(-t / decay);
      for (const [hz, gain, tail] of modes) {
        value += gain * Math.exp(-t / tail) * Math.sin(2 * Math.PI * hz * t);
      }
      data[i] = Math.tanh(value * Math.min(1, t * 3500));
    }
    return buffer;
  }
  Q.createSound = function () {
    const Audio = window.AudioContext || window.webkitAudioContext;
    let ctx, master, enabled = true, voiceEnabled = true, voiceReady = false, speaking = false;
    const buffers = {}, voiceQueue = [];
    const synthesis = window.speechSynthesis;
    function pumpVoice() {
      if (!voiceEnabled || !voiceReady || speaking || !synthesis || !voiceQueue.length) return;
      const Utterance = window.SpeechSynthesisUtterance;
      if (!Utterance) return;
      const text = voiceQueue.shift();
      const utterance = new Utterance(text);
      utterance.lang = 'zh-CN'; utterance.rate = .94; utterance.pitch = 1; utterance.volume = .96;
      const voices = synthesis.getVoices?.() || [];
      const voice = voices.find(v => /^zh[-_]CN/i.test(v.lang)) || voices.find(v => /^zh/i.test(v.lang));
      if (voice) utterance.voice = voice;
      speaking = true;
      utterance.onend = utterance.onerror = () => { speaking = false; setTimeout(pumpVoice, 80); };
      try { synthesis.speak(utterance); } catch { speaking = false; }
    }
    function speak(text) {
      if (!voiceEnabled || !text || !synthesis) return;
      voiceQueue.push(String(text));
      if (voiceQueue.length > 8) voiceQueue.splice(0, voiceQueue.length - 8);
      pumpVoice();
    }
    function unlock() {
      voiceReady = true;
      try { synthesis?.resume(); } catch {}
      pumpVoice();
      if (!Audio || !enabled) return;
      try {
        if (!ctx) {
          ctx = new Audio();
          master = ctx.createGain();
          master.gain.value = .67;
          master.connect(ctx.destination);
        }
        if (ctx.state !== 'running') ctx.resume().catch(() => {});
      } catch { enabled = false; }
    }
    function play(kind, intensity = 1, pan = 0) {
      if (!enabled || !ctx || !master || !profiles[kind]) return;
      const buffer = buffers[kind] || (buffers[kind] = synth(ctx, kind));
      const level = Math.max(.06, Math.min(1, Number.isFinite(intensity) ? intensity : 1));
      const stereoPan = Math.max(-1, Math.min(1, Number.isFinite(pan) ? pan : 0));
      function strike(delay, gain, pitch) {
        const voice = ctx.createBufferSource(), volume = ctx.createGain();
        const panner = typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;
        voice.buffer = buffer;
        voice.playbackRate.value = pitch;
        volume.gain.value = gain * level;
        voice.connect(volume);
        if (panner) {
          panner.pan.value = stereoPan * .72;
          volume.connect(panner);
          panner.connect(master);
        } else volume.connect(master);
        voice.start(ctx.currentTime + delay);
      }
      // Small pitch variation keeps repeated impacts from sounding machine-made.
      const pitch = (.93 + .14 * Math.random()) * (1.025 - .035 * level);
      strike(0, 1, pitch);
      if (kind === 'drop') strike(.036, .08, pitch * 1.08);
      if (kind === 'hit') strike(.005, .46, pitch * .94);
    }
    return {
      unlock, play, speak,
      toggleVoice() {
        voiceEnabled = !voiceEnabled;
        if (!voiceEnabled) { voiceQueue.length = 0; try { synthesis?.cancel(); } catch {} speaking = false; }
        else { voiceReady = true; try { synthesis?.resume(); } catch {} pumpVoice(); }
        return voiceEnabled;
      },
      toggle() {
        enabled = !enabled;
        unlock();
        if (master) master.gain.value = enabled ? .67 : 0;
        if (enabled) play('grab');
        return enabled;
      }
    };
  };
})();
