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
    let gestureUnlocked = false, voiceGuard = 0;
    const buffers = {}, voiceQueue = [];
    // Real recordings of resin game pieces (same material family as mahjong
    // tiles), courtesy of Taira Komori's free sound library. They were struck
    // on a hard board, so they get reshaped into a "soft felt contact" before
    // playback; synthesis below only covers the moment before decoding ends.
    const samples = {}, sampleLoading = { done: false };
    const sampleFiles = {
      // 抓牌也换掉：原来那颗是棋子敲硬板，起音太尖，听起来就是甩骰子。
      grab: ['a_Go_stone'],
      hit: ['Shogi1','Shogi2','Shogi3','Shogi4','Shogi5'],
      // 围棋落子声是这批里最闷的一颗，最接近麻将牌砸在绒布上的质感。
      drop: ['a_Go_stone']
    };
    // 绒布会吃掉高频。录音原本是硬板上的脆响（听起来像丢骰子），
    // 这里按"软接触"重塑频谱：低通砍掉脆亮、抬低频找回厚度，
    // 再叠一小段桌面回响，最后统一响度，避免三颗采样音量忽大忽小。
    const feltCfg = {
      grab: { lp: 700, q: .7, low: 6, high: -16, wet: .03, pad: .1, attack: .004 },
      hit: { lp: 760, q: .75, low: 8, high: -17, wet: .08, pad: .12, attack: .002 },
      // 高档麻将桌是毛毡/绒布面：能量几乎全在 100~500Hz，1kHz 以上应该听不见。
      drop: { lp: 520, q: .62, low: 10, high: -22, wet: .07, pad: .13, attack: .0012 }
    };
    const TARGET_HEAD = .7;
    function noiseIR(Ctx, rate, seconds) {
      const len = Math.max(1, Math.ceil(rate * seconds));
      const buffer = Ctx.createBuffer(2, len, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = buffer.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const t = i / len, white = 2 * Math.random() - 1;
          lp += .26 * (white - lp);
          data[i] = lp * Math.pow(1 - t, 3.2);
        }
      }
      return buffer;
    }
    async function reshape(buffer, kind) {
      const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!Ctx) return buffer;
      const c = feltCfg[kind];
      const rate = buffer.sampleRate;
      const off = new Ctx(2, buffer.length + Math.ceil(rate * c.pad), rate);
      const src = off.createBufferSource(); src.buffer = buffer;
      const lp = off.createBiquadFilter(), lp2 = off.createBiquadFilter();
      const shelfLow = off.createBiquadFilter(), shelfHigh = off.createBiquadFilter();
      // 两级低通级联 = 24dB/oct，单级 12dB 挡不住 1kHz 的石板感。
      lp.type = 'lowpass'; lp.frequency.value = c.lp; lp.Q.value = c.q;
      lp2.type = 'lowpass'; lp2.frequency.value = Math.min(16000, c.lp * 1.25); lp2.Q.value = .5;
      shelfLow.type = 'lowshelf'; shelfLow.frequency.value = 190; shelfLow.gain.value = c.low;
      shelfHigh.type = 'highshelf'; shelfHigh.frequency.value = 2000; shelfHigh.gain.value = c.high;
      src.connect(lp); lp.connect(lp2); lp2.connect(shelfLow); shelfLow.connect(shelfHigh);
      const dry = off.createGain(), send = off.createGain(), conv = off.createConvolver(), wet = off.createGain();
      dry.gain.value = 1; send.gain.value = c.wet;
      conv.buffer = noiseIR(off, rate, .21); wet.gain.value = 1;
      shelfHigh.connect(dry); dry.connect(off.destination);
      shelfHigh.connect(send); send.connect(conv); conv.connect(wet); wet.connect(off.destination);
      src.start(0);
      const out = await off.startRendering();
      // 数字录音从 0 毫秒直接爆响，这种"瞬时 attack"就是骰子感的来源。
      // 真牌有 1~3ms 的接触建立过程，补一段极短淡入，听感立刻从"点击"变成"撞击"。
      const fade = Math.max(1, Math.round(rate * (c.attack || .0015)));
      for (let ch = 0; ch < out.numberOfChannels; ch++) {
        const data = out.getChannelData(ch);
        for (let i = 0; i < fade && i < data.length; i++) data[i] *= i / fade;
      }
      // 按"撞击瞬间"(前 80ms) 的峰值统一响度：原始采样越脆，滤波后能量掉得越狠，
      // 不补就会一颗响一颗哑；尾巴长短不同则不参与比较。
      const headLen = Math.min(out.length, Math.ceil(rate * .08));
      let headPeak = 0, allPeak = 0;
      for (let ch = 0; ch < out.numberOfChannels; ch++) {
        const data = out.getChannelData(ch);
        for (let i = 0; i < data.length; i++) {
          const v = Math.abs(data[i]);
          if (v > allPeak) allPeak = v;
          if (i < headLen && v > headPeak) headPeak = v;
        }
      }
      let gain = headPeak > 1e-6 ? TARGET_HEAD / headPeak : 1;
      if (allPeak * gain > .97) gain = .97 / allPeak;
      for (let ch = 0; ch < out.numberOfChannels; ch++) {
        const data = out.getChannelData(ch);
        for (let i = 0; i < data.length; i++) data[i] *= gain;
      }
      return out;
    }
    function loadSamples() {
      if (sampleLoading.done || !ctx) return;
      sampleLoading.done = true;
      for (const [kind, names] of Object.entries(sampleFiles)) {
        samples[kind] = [];
        for (const name of names) {
          fetch('assets/sound/' + name + '.mp3')
            .then(r => r.arrayBuffer())
            .then(b => ctx.decodeAudioData(b))
            .then(buf => reshape(buf, kind).catch(() => buf))
            .then(buf => { if (buf) samples[kind].push(buf); })
            .catch(() => {});
        }
      }
    }
    const synthesis = window.speechSynthesis;
    // 挑一个中文嗓子。列表还没加载时返回 null，但调用方不会因此停下——
    // 只靠 utter.lang 让引擎自己选，比死等 voiceschanged 可靠得多。
    function pickVoice() {
      let voices = [];
      try { voices = synthesis.getVoices?.() || []; } catch {}
      if (!voices.length) return null;
      return voices.find(v => /^zh[-_]?(CN|Hans)/i.test(v.lang))
        || voices.find(v => /^zh[-_]?(TW|HK|Hant)/i.test(v.lang))
        || voices.find(v => /^zh/i.test(v.lang)) || null;
    }
    function pumpVoice() {
      if (!voiceEnabled || !voiceReady || speaking) return;
      if (!synthesis || !window.SpeechSynthesisUtterance) return;
      if (!voiceQueue.length) return;
      const text = voiceQueue.shift();
      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN'; utterance.rate = 1.05; utterance.pitch = 1; utterance.volume = 1;
      const voice = pickVoice();
      if (voice) utterance.voice = voice;
      speaking = true;
      let retried = 0;
      const settle = () => {
        clearTimeout(voiceGuard);
        if (!speaking) return;
        speaking = false; setTimeout(pumpVoice, 60);
      };
      utterance.onend = settle;
      utterance.onerror = () => {
        // 有些引擎在语音列表就绪前会静默失败，把这一句放回队首再试。
        const missing = !pickVoice();
        settle();
        if (missing && retried < 2) { retried++; voiceQueue.unshift(text); setTimeout(pumpVoice, 280); }
      };
      // 没有任何回调的引擎兜底，否则队列会永久堵死。
      voiceGuard = setTimeout(() => { try { synthesis.cancel(); } catch {} settle(); }, 5000);
      try { synthesis.resume(); } catch {}
      try { synthesis.speak(utterance); } catch { settle(); }
    }
    function speak(text) {
      if (!voiceEnabled || !text || !synthesis) return;
      voiceQueue.push(String(text));
      if (voiceQueue.length > 4) voiceQueue.splice(0, voiceQueue.length - 4);
      pumpVoice();
    }
    function unlock() {
      voiceReady = true;
      try { synthesis?.resume(); } catch {}
      // iOS Safari only allows speechSynthesis after a speak() issued inside a
      // user gesture. Fire one silent utterance here so later timer-driven
      // calls are permitted.
      if (!gestureUnlocked && synthesis && window.SpeechSynthesisUtterance) {
        gestureUnlocked = true;
        try {
          // 必须是真的中文音节：标点或纯空格会被引擎跳过，等于没解锁音频会话。
          const primer = new window.SpeechSynthesisUtterance('一');
          primer.lang = 'zh-CN'; primer.volume = .001; primer.rate = 2;
          synthesis.speak(primer);
        } catch {}
      }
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
        loadSamples();
      } catch { enabled = false; }
    }
    function play(kind, intensity = 1, pan = 0) {
      if (!enabled || !ctx || !master || !profiles[kind]) return;
      const real = samples[kind] && samples[kind].length ? samples[kind] : null;
      // A small bank of slightly different strikes avoids a repeated, identical digital click.
      const bank = real || buffers[kind] || (buffers[kind] = Array.from({length:6},()=>synth(ctx,kind)));
      const buffer = bank[Math.floor(Math.random() * bank.length)];
      // 抓牌本来就比落牌轻，不给衰减会显得牌被"砸"出来。
      const trim = kind === 'grab' ? .55 : 1;
      const level = Math.max(.06, Math.min(1, Number.isFinite(intensity) ? intensity : 1)) * trim;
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
      // 录音里没有"体重"，补一层很低的闷响，牌砸在厚桌布上才有那种顿感。
      function thump(delay, gain, hz, dur) {
        const osc = ctx.createOscillator(), env = ctx.createGain();
        const t0 = ctx.currentTime + delay, span = dur || .1;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(hz, t0);
        osc.frequency.exponentialRampToValueAtTime(hz * .6, t0 + span * .8);
        env.gain.setValueAtTime(.0001, t0);
        env.gain.exponentialRampToValueAtTime(Math.max(.0002, gain * level), t0 + .005);
        env.gain.exponentialRampToValueAtTime(.0001, t0 + span);
        osc.connect(env); env.connect(master);
        osc.start(t0); osc.stop(t0 + span + .02);
      }
      // Small pitch variation keeps repeated impacts from sounding machine-made.
      const pitch = (.94 + .12 * Math.random()) * (1.025 - .035 * level);
      // 落牌以低频闷响为主体，录音只负责"这是一张牌"的质感。
      const mainGain = kind === 'drop' ? .4 : kind === 'hit' ? .55 : .6;
      strike(0, mainGain, pitch);
      if (kind === 'drop') thump(0, .62, 66 + Math.random() * 10, .075);
      if (kind === 'hit') thump(0, .38, 88 + Math.random() * 14, .085);
    }
    return {
      unlock, play, speak,
      // 一键自检：在点击手势里直接开口，用来区分"设备没中文语音"和"代码没播"。
      testVoice() {
        voiceEnabled = true; voiceReady = true;
        try { synthesis?.resume(); } catch {}
        voiceQueue.length = 0; speaking = false;
        speak('语音测试，北风');
        return !!pickVoice();
      },
      toggleVoice() {
        voiceEnabled = !voiceEnabled;
        if (!voiceEnabled) { voiceQueue.length = 0; try { synthesis?.cancel(); } catch {} speaking = false; }
        else { voiceReady = true; try { synthesis?.resume(); } catch {} pumpVoice(); speak('语音已开启，北风'); }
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
