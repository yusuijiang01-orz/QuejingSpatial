(function () {
  'use strict';
  const Q = window.Q = window.Q || {};
  // 绒布吸收高频，保留桌板低频和短促的陶瓷余音。
  const profiles = {
    // Short felt friction followed by the faint, bright click of two tile edges.
    grab: { modes: [[430,.07,.028],[980,.13,.017],[2250,.18,.008],[4100,.06,.004]],
      noise:.28,decay:.018,filter:.24,transient:.12,transientDecay:.0035 },
    // A dry edge click with several restrained porcelain/plastic resonances.
    hit:  { modes: [[720,.12,.024],[1480,.28,.014],[2820,.20,.009],[4600,.12,.005]],
      noise:.42,decay:.006,filter:.72,transient:.24,transientDecay:.0022 },
    // Felt absorbs the highs; the body thud remains with a small secondary settle.
    drop: { modes: [[105,.42,.045],[205,.25,.030],[430,.15,.016],[1180,.08,.009],[2800,.025,.005]],
      noise:.30,decay:.012,filter:.12,transient:.10,transientDecay:.004 }
  };
  function synth(ctx, kind) {
    const rate = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, Math.ceil(rate * .23), rate);
    const data = buffer.getChannelData(0);
    const { modes, noise, decay, filter, transient, transientDecay } = profiles[kind];
    const partials = modes.map(([hz,gain,tail])=>({
      hz:hz*(.985+Math.random()*.03),
      gain:gain*(.92+Math.random()*.16),
      tail,phase:Math.random()*Math.PI*2
    }));
    let low = 0;
    for (let i = 0; i < data.length; i++) {
      const t = i / rate, white = 2 * Math.random() - 1;
      low += filter * (white - low);
      // Separate the soft felt/body noise from the brief high-frequency edge transient.
      let value = low * noise * Math.exp(-t / decay) +
        (white-low) * transient * Math.exp(-t / transientDecay);
      for (const p of partials) {
        value += p.gain * Math.exp(-t / p.tail) *
          Math.sin(2 * Math.PI * p.hz * t + p.phase);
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
      // A small bank of slightly different strikes avoids a repeated, identical digital click.
      const bank = buffers[kind] || (buffers[kind] = Array.from({length:6},()=>synth(ctx,kind)));
      const buffer = bank[Math.floor(Math.random()*bank.length)];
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
      if (kind === 'grab') strike(.018, .12, pitch * 1.12);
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
