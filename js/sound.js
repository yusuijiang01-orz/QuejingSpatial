(function () {
  'use strict';
  const Q = window.Q = window.Q || {};
  // 短促的接触噪声叠加树脂牌身的非谐振动，落桌时增加桌板低频和一次轻微回弹。
  const profiles = {
    grab: { modes: [[530,.11,.021],[1210,.15,.012],[2400,.07,.009]], noise:.24, decay:.022, filter:.21 },
    hit:  { modes: [[960,.21,.022],[2090,.29,.017],[3620,.22,.012],[5100,.09,.008]], noise:.44, decay:.005, filter:.83 },
    drop: { modes: [[146,.34,.036],[324,.16,.023],[924,.18,.013],[1970,.13,.009]], noise:.45, decay:.009, filter:.45 }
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
    let ctx, master, enabled = true;
    const buffers = {};
    function unlock() {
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
    function play(kind) {
      if (!enabled || !ctx || !master || !profiles[kind]) return;
      const buffer = buffers[kind] || (buffers[kind] = synth(ctx, kind));
      function strike(delay, gain, pitch) {
        const voice = ctx.createBufferSource(), volume = ctx.createGain();
        voice.buffer = buffer;
        voice.playbackRate.value = pitch;
        volume.gain.value = gain;
        voice.connect(volume);
        volume.connect(master);
        voice.start(ctx.currentTime + delay);
      }
      const pitch = .956 + .088 * Math.random();
      strike(0, 1, pitch);
      if (kind === 'drop') strike(.042, .21, pitch * 1.08);
      if (kind === 'hit') strike(.005, .46, pitch * .94);
    }
    return {
      unlock, play,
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
