(function () {
  'use strict';
  const Q = window.Q = window.Q || {};
  const $ = id => document.getElementById(id);
  const canvas = $('table'), stage = $('stage'), video = $('feed');
  const ctx = canvas.getContext('2d');
  const help = document.querySelector('dialog');
  const corners = [...$('corners').children];
  const art = Q.createArt(), sound = Q.createSound();
  const sandbox=Q.createSandbox(sound.play), classic=Q.createWorld(sound.play);
  const pinch=Q.createPinch(), menu=$('layouts');
  const orientationGuard=Q.createOrientationGuard?.() || {reset(){},sample(){return false;}};
  let world=sandbox, wrist=null, rollPending=false, grip=null;
  const backdrop = document.createElement('canvas');
  const matButton = $('mat');
  let matEnabled = false, matCache = null;
  const clamp = x => Math.max(0, Math.min(1, x));
  const layouts = new Map();
  let w, h, projector, draft = null;
  let dirty = true, grabs = 0, pointer = null, timer;
  // manual 表示触控持牌，抬指后仍可能在等待下一次轻点或移动到落点。
  let manual = null, drop = null;
  let session = 0, stream = null, pending = false, facing = 'environment';
  let tracker = null, tracking = 'off', hand = null, closed = false, lastSeen = 0;
  let sampleErrors = 0;
  let orientationHoldUntil = 0;
  let lastVideoTime = -1, lastVideoWidth = 0, lastVideoHeight = 0;

  function notify(message, ms = 4200) {
    clearTimeout(timer);
    $('toast').textContent = message;
    $('toast').hidden = false;
    timer = setTimeout(() => { $('toast').hidden = true; }, ms);
  }
  function updateStatus() {
    const live = !!stream;
    document.body.classList.toggle('camera', live);
    $('camera').querySelector('span').textContent = pending ? '取消开启' : live ? '关闭相机' : '开启相机';
    $('camera').ariaLabel=$('camera').querySelector('span').textContent;
    $('camera').setAttribute('aria-pressed',String(live));
    $('flip').hidden = !live;
    matButton.hidden = !live || pending;
    $('calibrate').disabled = pending;
    $('stats').classList.toggle('wait', pending || (live && !hand));
    $('mode').textContent = pending ? '连接相机' : !live ? '模拟桌面' :
      tracking === 'loading' ? '加载手势' : tracking === 'failed' ? '手势失败·点按重试' :
      !hand ? '等待单手' : closed ? '单手捏合' : '单手就绪';
    const instruction = $('instruction');
    const t=world.held, name=t && (t.down?'暗牌':Q.names[t.face||t.id]);
    $('turn').hidden=world===classic;
    $('turn').disabled=!t || !!drop;
    $('draw').hidden=world===classic || !['deal','wall'].includes(world.mode);
    $('draw').disabled=!world.next || !!t;
    $('draw').textContent='摸牌 · '+(world.remaining||0);
    instruction.textContent = drop ? '正在放下'+name :
      t ? name+' · '+(pointer?.dragging?'松开放下':world===classic?'点空位放下':manual?'点目标叠放，点原牌归位':'转掌翻转 · 快甩松手抛出') :
      world===classic?'轻点拿牌，再点空位放下 · 也可直接拖动':
      world.cup.time?'摇骰中…':world.cup.result?world.cup.dice.join(' + ')+' = '+world.cup.result+' 点 · 点骰盅再摇':
      '点骰盅摇骰 · 点牌可翻面 · 拖到牌上叠放';
    $('ratio').textContent = hand ? hand.ratio.toFixed(2) : '--';
  }
  function forgetHand() {
    if (!manual) world.release();
    wrist=null;
    grip=null;
    hand = null;
    closed = false;
    pinch.reset();
    updateStatus();
    dirty = true;
  }
  function clearPointer() {
    if (!pointer) return;
    const {id, target} = pointer;
    pointer = null;
    if (target.hasPointerCapture?.(id)) {
      try { target.releasePointerCapture(id); } catch { /* 系统已取消触点 */ }
    }
  }
  function stopInput() {
    clearPointer();
    manual = drop = null;
    canvas.classList.remove('drag', 'ready');
    forgetHand();
  }
  function grab(x, y, t) {
    if (!world.grab(x, y, t)) return false;
    $('count').textContent = ++grabs;
    dirty = true;
    return true;
  }
  function bindGrip(sample,now) {
    const t=world.held;
    if(!t || !sample.frame || !Q.frames) return;
    const rotation=Q.frames.fromTile(Q.tilePose(t,world.size,projector),world.size);
    grip={hand:sample.frame,tile:rotation,rotation,angular:{x:0,y:0,z:0},lastTime:now,
      samples:[{x:sample.x,y:sample.y,time:now}]};
    t.ar={rotation,down:t.down,angular:grip.angular};
  }
  function updateGrip(sample,now) {
    if(!grip || !sample.frame || !world.held) return;
    const F=Q.frames, dt=Math.max(.001,(now-grip.lastTime)/1000);
    const rotation=F.multiply(F.multiply(sample.frame,F.transpose(grip.hand)),grip.tile);
    grip.angular=F.velocity(grip.rotation,rotation,dt);
    const spin=Math.hypot(grip.angular.x,grip.angular.y,grip.angular.z);
    if(spin>16) for(const k of ['x','y','z']) grip.angular[k]*=16/spin;
    grip.rotation=rotation;
    grip.lastTime=now;
    grip.samples.push({x:sample.x,y:sample.y,time:now});
    while(grip.samples.length>2 && now-grip.samples[0].time>120) grip.samples.shift();
    world.held.ar={rotation,down:world.held.down,angular:grip.angular};
  }
  function releaseGrip() {
    const t=world.held;
    if(t && grip && world===sandbox && grip.samples.length>1) {
      const a=grip.samples[0], b=grip.samples.at(-1), dt=(b.time-a.time)/1000;
      const speed=dt>0 ? Math.hypot(b.x-a.x,b.y-a.y)/dt : 0;
      if(dt>.025 && speed>world.size*2.6) {
        const vx=(b.x-a.x)/dt, vy=(b.y-a.y)/dt;
        const p=projector.unmap(b.x,b.y), q=projector.unmap(b.x+vx*.04,b.y+vy*.04);
        let x=(q.x-p.x)/.04, y=(q.y-p.y)/.04;
        const planar=Math.hypot(x,y), cap=world.size*9;
        if(planar>cap) {x*=cap/planar;y*=cap/planar;}
        // 抛出时给一点上扬，牌才会划出弧线而不是贴着桌面滑。
        world.release(false,{x,y,z:world.size*(4.2+Math.min(3.2,speed/world.size*.3)),
          angular:grip.angular});
      } else world.release();
    } else world.release();
    grip=null;
    wrist=null;
  }

  // 不同镜头和横竖屏各自保留本次会话的归一化四角。
  const key = () => (stream ? facing : 'simulation') + (w > h ? '-wide' : '-tall');
  const unit = () => [{x:0,y:0},{x:1,y:0},{x:1,y:1},{x:0,y:1}];
  function project() {
    matCache = null;
    const points = draft || layouts.get(key());
    projector = Q.projector(w, h, points?.map(p => ({ x:p.x*w, y:p.y*h })));
    world.setProjector(projector);
    if (draft) corners.forEach((button, i) => {
      button.style.left = draft[i].x * 100 + '%';
      button.style.top = draft[i].y * 100 + '%';
    });
    dirty = true;
  }
  function fitPreview() {
    stage.style.width = stage.style.height = '';
    if (!draft) return;
    const rect = stage.getBoundingClientRect();
    const scale = Math.min(rect.width / w, rect.height / h);
    stage.style.width = w * scale + 'px';
    stage.style.height = h * scale + 'px';
  }
  function playBox() {
    const header=document.querySelector('header').getBoundingClientRect();
    const top=Math.max(header.bottom,$('stats').getBoundingClientRect().bottom)+5;
    const bottom=document.querySelector('footer').getBoundingClientRect().top-5;
    return {left:header.left,right:header.right,top,bottom:Math.max(top+60,bottom)};
  }
  function resize() {
    // 校准预览会临时缩小 stage，不能把缩略图的尺寸写回物理世界。
    if (draft) {
      const box = document.body.getBoundingClientRect();
      if (!box.width || !box.height) return;
      if ((box.width > box.height) === (w > h)) {
        fitPreview();
        return;
      }
      endCalibration(false);
    }
    const {width, height} = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5, Math.sqrt(4500000 / (width * height)));
    const pw = Math.round(width * dpr), ph = Math.round(height * dpr);
    if (width === w && height === h && pw === canvas.width && ph === canvas.height) return;
    stopInput();
    const rotated = w && ((w > h) !== (width > height));
    const previous = world.tiles.map(t => ({ x:t.x/w, y:t.y/h }));
    w = width;
    h = height;
    canvas.width = pw;
    canvas.height = ph;
    ctx.setTransform(pw/w, 0, 0, ph/h, 0, 0);
    if(world===sandbox) world.resize(w,h,playBox());
    else world.reset(w, h);
    // 地址栏或全屏改变尺寸时，只有在新布局仍能容纳全部牌时才保留位置。
    if (world===classic && !rotated && previous.length === world.tiles.length) {
      const positions = world.tiles.map((t,i) => ({
        x:Math.max(t.minX, Math.min(t.maxX, previous[i].x*w)),
        y:Math.max(t.minY, Math.min(t.maxY, previous[i].y*h))
      }));
      if (positions.every((p,i) => positions.slice(0,i).every((q,j) =>
        Math.abs(p.x-q.x) >= world.tiles[i].rx + world.tiles[j].rx ||
        Math.abs(p.y-q.y) >= world.tiles[i].ry + world.tiles[j].ry))) {
        world.tiles.forEach((t,i) => Object.assign(t, positions[i]));
      }
    }
    backdrop.width = pw;
    backdrop.height = ph;
    const bg = backdrop.getContext('2d', {alpha:false});
    bg.setTransform(pw/w, 0, 0, ph/h, 0, 0);
    art.table(bg, w, h);
    project();
    updateStatus();
  }
  function startCalibration() {
    stopInput();
    $('toast').hidden = true;
    draft = (layouts.get(key()) || unit()).map(p => ({...p}));
    document.body.classList.add('edit');
    $('adjust').hidden = $('corners').hidden = false;
    fitPreview();
    project();
    corners[0].focus({preventScroll:true});
  }
  function endCalibration(save) {
    if (!draft) return;
    if (save) {
      layouts.set(key(), draft);
      orientationHoldUntil = performance.now() + 900;
      orientationGuard.reset();
    }
    clearPointer();
    draft = null;
    document.body.classList.remove('edit');
    $('adjust').hidden = $('corners').hidden = true;
    fitPreview();
    scheduleResize();
    project();
    $('calibrate').focus({preventScroll:true});
    updateStatus();
    if (save) notify('桌面已校准');
  }
  function placeCorner(i, x, y) {
    const test = draft.slice();
    test[i] = {x:clamp(x), y:clamp(y)};
    // 约束为有足够面积的凸四边形，避免投影翻折。
    if (test.every((a,j) => {
      const b = test[(j+1)%4], c = test[(j+2)%4];
      return (b.x-a.x)*(c.y-b.y) - (b.y-a.y)*(c.x-b.x) > .042;
    })) {
      draft = test;
      project();
    }
  }
  corners.forEach((button, i) => {
    button.onkeydown = e => {
      if (!draft || !e.key.startsWith('Arrow')) return;
      e.preventDefault();
      const d = e.shiftKey ? .03 : .005;
      placeCorner(i, draft[i].x + d*((e.key === 'ArrowRight') - (e.key === 'ArrowLeft')),
        draft[i].y + d*((e.key === 'ArrowDown') - (e.key === 'ArrowUp')));
    };
  });
  $('calibrate').onclick = startCalibration;
  $('defaults').onclick = () => { clearPointer(); draft = unit(); project(); };
  $('confirm').onclick = () => endCalibration(true);
  $('cancel').onclick = () => endCalibration(false);

  // 快速拖牌后 Chrome 可能吞掉下一次轻点的合成 click。只接管桌面工具的
  // 单指轻点，先取消浏览器补发的点击，再激活原按钮，避免切换界面后点穿。
  const tableTools = ['calibrate', 'cancel', 'defaults', 'confirm', 'reset','turn','draw'].map($);
  let toolTap = null;
  function cancelToolTap() { toolTap = null; }
  function movedOffTool(t) {
    return t.identifier !== toolTap.identifier ||
      Math.hypot(t.clientX - toolTap.clientX, t.clientY - toolTap.clientY) > 12;
  }
  document.addEventListener('touchstart', e => {
    const button = e.target.closest('button');
    toolTap = e.touches.length === 1 && tableTools.includes(button) && !button.disabled
      ? e.touches[0] : null;
  }, {passive:true});
  document.addEventListener('touchmove', e => {
    if (toolTap && (e.touches.length !== 1 || movedOffTool(e.touches[0]))) cancelToolTap();
  }, {passive:true});
  document.addEventListener('touchcancel', cancelToolTap);
  window.addEventListener('blur', cancelToolTap);
  for (const button of tableTools) {
    button.addEventListener('touchend', e => {
      if (!e.cancelable || e.defaultPrevented) return;
      e.preventDefault();
      const t = e.changedTouches[0];
      const tap = toolTap && !e.touches.length && !movedOffTool(t) &&
        button.contains(document.elementFromPoint(t.clientX, t.clientY));
      cancelToolTap();
      if (tap) button.click();
    }, {passive:false});
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && draft) endCalibration(false);
  });

  function tablePoint(e) {
    const r = canvas.getBoundingClientRect();
    return projector.unmap((e.clientX - r.left) * w / r.width, (e.clientY - r.top) * h / r.height);
  }
  function tileAt(p, touch) {
    return world.hitTest(p.x, p.y, touch);
  }
  function releaseManual() {
    world.release();
    grip = null;
    manual = drop = null;
    canvas.classList.remove('drag');
    updateStatus();
    dirty = true;
  }
  function roll() {
    if(!world.roll?.()) return;
    sound.unlock();
    rollPending=dirty=true;
    updateStatus();
  }
  function press(e, id, touch) {
    if (pointer || !projector || help.open || menu.open) return;
    const target = e.target;
    if (draft) {
      const corner = corners.indexOf(target);
      if (corner >= 0) pointer = {id, target, corner, x:e.clientX, y:e.clientY, origin:draft[corner]};
      return;
    }
    if (target !== canvas) return;
    const p = tablePoint(e);
    if (drop) releaseManual();
    if (!manual && world.overCup?.(p.x,p.y)) {roll(); return;}
    const hit = tileAt(p, touch);
    if (!hit && !manual) return;
    sound.unlock();
    $('toast').hidden = true;
    const same = hit === manual || (manual && world===sandbox &&
      Math.abs(p.x-manual.x)<world.size*.48 && Math.abs(p.y-manual.y)<world.size*.7);
    const stack = manual && hit && !same && world===sandbox;
    if (hit && !same && !stack) {
      if (manual) releaseManual();
      else if (world.held) forgetHand();
      // 固定从牌心抓取，手指落点偏移只应用在直接拖动时。
      if (!grab(hit.x, hit.y, hit)) return;
      manual = world.held;
    }
    pointer = {
      id, target, x:e.clientX, y:e.clientY, slop:touch ? 10 : 4, dragging:false,
      same, place:!hit||stack, stack:stack?hit:null,
      dx:hit&&!stack ? manual.x - p.x : 0, dy:hit&&!stack ? manual.y - p.y : 0
    };
    canvas.classList.add('drag');
    updateStatus();
  }
  function movePointer(e, end) {
    const start = pointer;
    if (draft) {
      const rect = stage.getBoundingClientRect();
      placeCorner(start.corner, start.origin.x + (e.clientX - start.x)/rect.width,
        start.origin.y + (e.clientY - start.y)/rect.height);
      if (end) clearPointer();
      return;
    }
    if (!start.dragging && Math.hypot(e.clientX - start.x, e.clientY - start.y) >= start.slop) {
      start.dragging = true;
      updateStatus();
    }
    if (start.dragging || (end && start.place)) {
      const p = tablePoint(e);
      const dest=start.dragging?null:start.stack;
      const x = dest?dest.x:Math.max(manual.minX??0, Math.min(manual.maxX??w, p.x + start.dx));
      const y = dest?dest.y:Math.max(manual.minY??0, Math.min(manual.maxY??h, p.y + start.dy));
      world.move(x, y);
      if (end) drop = {x, y, elapsed:0, blocked:0, distance:Infinity};
    }
    if (!end) return;
    clearPointer();
    if (!start.dragging && start.same) releaseManual();
    else updateStatus();
  }
  function finishDrop(dt) {
    // 快速滑动时抬指可能早于首个物理帧，给引擎时间追到落点或停在阻挡处。
    const distance = Math.hypot(drop.x - manual.x, drop.y - manual.y);
    drop.elapsed += dt;
    drop.blocked = drop.distance - distance < world.size * .001 ? drop.blocked + dt : 0;
    drop.distance = distance;
    if (world.arrived || distance < .55 || drop.blocked > .12 || drop.elapsed > 1.8) releaseManual();
  }

  if (window.PointerEvent) {
    stage.addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.isPrimary === false || pointer) return;
      press(e, e.pointerId, e.pointerType !== 'mouse');
      if (!pointer) return;
      e.preventDefault();
      // iOS 可能拒绝捕获，仍由 window 接收这根手指的后续事件。
      try { pointer.target.setPointerCapture(e.pointerId); } catch {}
    });
    window.addEventListener('pointermove', e => {
      if (pointer?.id === e.pointerId) movePointer(e, false);
      else if (!draft && !pointer && e.target === canvas && e.pointerType === 'mouse') {
        canvas.classList.toggle('ready', !!tileAt(tablePoint(e), false));
      }
    });
    window.addEventListener('pointerup', e => {
      if (pointer?.id === e.pointerId) movePointer(e, true);
    });
    window.addEventListener('pointercancel', e => {
      if (pointer?.id === e.pointerId) stopInput();
    });
    stage.addEventListener('lostpointercapture', e => {
      if (pointer?.id === e.pointerId && !e.buttons) stopInput();
    });
  } else {
    // 两套事件互斥，避免一次轻点被合成鼠标事件再次处理。
    stage.addEventListener('touchstart', e => {
      e.preventDefault();
      if (pointer || e.touches.length !== 1) return;
      const finger = e.changedTouches[0];
      press(finger, finger.identifier, true);
    }, {passive:false});
    for (const type of ['touchmove', 'touchend', 'touchcancel']) {
      stage.addEventListener(type, e => {
        if (!pointer) return;
        e.preventDefault();
        const finger = Array.from(e.changedTouches).find(t => t.identifier === pointer.id);
        if (type === 'touchcancel' && (finger || !e.touches.length)) stopInput();
        else if (finger) movePointer(finger, type === 'touchend');
      }, {passive:false});
    }
  }
  $('reset').onclick = () => {
    stopInput();
    for(const b of menu.querySelectorAll('[data-mode]'))
      b.setAttribute('aria-current',String(b.dataset.mode===(world.mode||'push')));
    menu.showModal();
  };
  for(const button of menu.querySelectorAll('[data-mode]')) button.onclick=()=>{
    menu.close();
    const mode=button.dataset.mode;
    world=mode==='push'?classic:sandbox;
    rollPending=false;
    $('toast').hidden=true;
    sound.unlock();
    world.reset(w,h,mode,playBox());
    world.setProjector(projector);
    $('count').textContent = grabs = 0;
    sound.play('drop');
    dirty=true;
    updateStatus();
  };
  $('turn').onclick=()=>{
    if(world.flip?.()) { dirty=true;updateStatus(); }
  };
  $('draw').onclick=()=>{
    sound.unlock();
    if(!world.draw?.()) return;
    manual=world.held;
    $('count').textContent=++grabs;
    const {x,y}=world.preview;
    drop={x,y,elapsed:0,blocked:0,distance:Infinity};
    dirty=true;
    updateStatus();
  };
  $('audio').onclick = () => {
    const enabled = sound.toggle();
    $('audio').setAttribute('aria-pressed', String(enabled));
    $('audio').title = enabled ? '关闭音效' : '开启音效';
  };
  $('help').onclick = () => {
    stopInput();
    help.showModal();
  };
  help.onclick = e => {
    if (e.target === help) {
      const r = help.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) help.close();
    }
  };
  function fullscreenState() {
    const active = !!(document.fullscreenElement || document.webkitFullscreenElement);
    $('full').setAttribute('aria-pressed', String(active));
    $('full').title = active ? '退出全屏' : '进入全屏';
    return active;
  }
  $('full').onclick = async () => {
    const root = document.documentElement;
    try {
      if (fullscreenState()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
    } catch { notify('浏览器不支持网页全屏，可在 Safari 中添加到主屏幕后打开'); }
  };
  document.addEventListener('fullscreenchange', fullscreenState);
  document.addEventListener('webkitfullscreenchange', fullscreenState);

  // iOS 要求在用户点击中申请姿态权限；其他浏览器会直接发送已授权的事件。
  function requestOrientationPermission() {
    const type = window.DeviceOrientationEvent;
    if (typeof type?.requestPermission !== 'function') return;
    try { type.requestPermission().catch(() => {}); } catch { /* 拒绝权限时保留原触控玩法 */ }
  }
  window.addEventListener('deviceorientation', e => {
    if (!stream || pending) return;
    const now=performance.now();
    // 启动、校准和旋转屏幕后的短时间内持续重建基准，避免初始姿态跳变误报。
    if (draft || now<orientationHoldUntil) {
      orientationGuard.reset();
      orientationGuard.sample(e);
      return;
    }
    // 只提示可能错位，绝不禁用触控、按钮或手部识别。
    if (orientationGuard.sample(e)) {
      orientationGuard.reset();
      notify('检测到机位变化，牌桌可能错位；需要时可重新校准');
    }
  });

  function stopTracks(source) {
    source?.getTracks().forEach(t => t.stop());
  }
  function disableTracking() {
    const previous = tracker;
    tracker = null;
    tracking = 'off';
    if (previous) {
      try { previous.close(); } catch { /* 已失效的 WASM 实例无需再次关闭 */ }
    }
  }
  function stopCamera() {
    ++session;
    orientationHoldUntil = 0;
    orientationGuard.reset();
    if (draft) endCalibration(false);
    stopInput();
    disableTracking();
    stopTracks(stream);
    stream = null;
    pending = false;
    video.pause();
    video.srcObject = null;
    lastVideoTime = -1;
    // 关相机后不该再残留「机位变化」之类的相机专属提示。
    clearTimeout(timer);
    $('toast').hidden = true;
    updateStatus();
    project();
  }
  let visionError = '';
  function visionFailed(reason) {
    disableTracking();
    tracking = 'failed';
    visionError = reason || '手势识别暂不可用';
    forgetHand();
    updateStatus();
    // 失败原因长显 15 秒，之后点状态栏可随时再看并重试。
    notify(visionError + '（点状态栏可重试）', 15000);
  }
  async function startTracking(token) {
    tracking = 'loading';
    visionError = '';
    sampleErrors = 0;
    updateStatus();
    let expired = false, lastPercent = 0;
    const timeout = setTimeout(() => {
      expired = true;
      if (session === token && tracking === 'loading')
        visionFailed('手势加载超时（已下载 ' + lastPercent + '%），请检查网络后点状态栏重试');
    }, 150000);
    try {
      const model = await Q.createVision(percent => {
        lastPercent = percent;
        if (session === token && !expired && tracking === 'loading')
          $('mode').textContent = '下载模型 ' + percent + '%';
      });
      clearTimeout(timeout);
      if (session !== token || expired) { model.close(); return; }
      tracker = model;
      tracking = 'ready';
      updateStatus();
      notify('手势已就绪：捏合抓牌，转掌翻牌');
    } catch (err) {
      clearTimeout(timeout);
      if (session === token && !expired)
        visionFailed('手势加载失败：' + (err?.message || '未知原因'));
    }
  }
  $('stats').addEventListener('click', () => {
    if (!stream || pending) return;
    if (tracking === 'failed') {
      if (visionError) notify(visionError, 15000);
      startTracking(session);
    } else if (tracking === 'loading') {
      notify('手势模型仍在加载，请稍候', 4200);
    }
  });
  async function startCamera(side, switching = false) {
    if (window.isSecureContext === false) {
      notify('浏览器限制了相机，请用安全链接打开。可直接触屏玩');
      return;
    }
    if (typeof navigator.mediaDevices?.getUserMedia !== 'function') {
      notify('当前浏览器不支持相机，可直接触屏玩');
      return;
    }
    const oldSide = facing;
    stopCamera();
    const token = session;
    pending = true;
    updateStatus();
    try {
      const source = await navigator.mediaDevices.getUserMedia({
        audio:false, video:{
          facingMode: switching ? { exact:side } : { ideal:side },
          width:{ideal:1280}, height:{ideal:720}, frameRate:{ideal:30,max:30}
        }
      });
      if (token !== session || document.hidden) {
        stopTracks(source);
        if (token === session) stopCamera();
        return;
      }
      stream = source;
      const track = source.getVideoTracks()[0];
      facing = track.getSettings?.().facingMode || side;
      track.onended = () => {
        if (token !== session) return;
        stopCamera();
        notify('相机连接已中断，已返回模拟桌面');
      };
      video.srcObject = source;
      await video.play();
      if (token !== session) return;
      pending = false;
      orientationHoldUntil = performance.now() + 1300;
      orientationGuard.reset();
      project();
      startTracking(token);
    } catch (err) {
      if (token !== session) return;
      stopCamera();
      if (switching && err.name !== 'NotAllowedError') {
        notify('无法切换镜头，正在恢复原摄像头');
        return startCamera(oldSide);
      }
      notify(({
        NotAllowedError:'请允许相机访问，或直接触屏玩',
        NotFoundError:'未找到相机，可直接触屏玩',
        NotReadableError:'相机可能被占用，请稍后重试'
      })[err.name] || '相机启动失败，可直接触屏玩');
    }
  }
  $('camera').onclick = () => {
    sound.unlock();
    if (stream || pending) stopCamera();
    else {
      requestOrientationPermission();
      startCamera('environment');
    }
  };
  $('flip').onclick = () => startCamera(facing === 'user' ? 'environment' : 'user', true);

  function setMat(enabled) {
    matEnabled = enabled;
    matButton.setAttribute('aria-pressed', String(enabled));
    matButton.title = enabled ? '隐藏虚拟桌布和木框' : '显示虚拟桌布和木框';
    if (!enabled) matCache = null;
    dirty = true;
  }
  matButton.onclick = () => {
    if (!stream || pending || draft) return;
    setMat(!matEnabled);
    if (!matEnabled) notify('已隐藏虚拟桌布');
    else if (!layouts.has(key())) notify('虚拟桌布已铺满画面，可用「校准桌面」对齐桌边');
    else notify('虚拟桌布已对齐校准区域');
  };
  function drawMat() {
    // 只在开启投影且四角或画布发生变化后重新生成，视频帧直接复用。
    try {
      if (!matCache) matCache = Q.projectMat(backdrop, projector, w, h);
      ctx.save();
      try {
        ctx.globalAlpha = 0.74;
        ctx.drawImage(matCache, 0, 0, w, h);
      } finally {
        ctx.restore();
      }
    } catch {
      setMat(false);
      notify('虚拟桌布加载失败，仍可在实景中抓牌');
    }
  }

  function processHand(sample, now) {
    if (!sample) return;
    if (sample.x < 0 || sample.x > w || sample.y < 0 || sample.y > h) {
      forgetHand();
      return;
    }
    if (hand) {
      const d = Math.hypot(hand.x-sample.x, hand.y-sample.y);
      // 突然跳到远处的识别结果不延续上一次抓取。
      if (d > Math.max(world.size * 1.8, hand.palm * 1.5)) forgetHand();
      else {
        const a = Math.min(.94, .36 + d / world.size * 2);
        sample.x = hand.x + a * (sample.x - hand.x);
        sample.y = hand.y + a * (sample.y - hand.y);
      }
    }
    hand = sample;
    lastSeen = now;
    const before = closed;
    closed = pinch.update(hand.ratio);
    if (!manual) {
      const p = projector.unmap(hand.x, hand.y);
      const points=hand.points;
      const angle=points?Math.atan2(points[9].y-points[0].y,points[9].x-points[0].x):null;
      if (!before && closed) {
        if(world.overCup?.(p.x,p.y)) roll();
        else if(grab(p.x,p.y)) {wrist=angle;bindGrip(hand,now);}
      }
      if (closed && world.held) {
        world.move(p.x,p.y);
        if(grip) updateGrip(hand,now);
        else if(wrist!==null && angle!==null && Math.cos(angle-wrist)<.5 && world.flip?.()) {
          wrist=null;
          updateStatus();
        }
      }
      if (before && !closed) { if(grip) updateGrip(hand,now); releaseGrip(); }
    }
    if (before !== closed || $('mode').textContent === '等待单手') updateStatus();
    else if ($('ratio').textContent !== hand.ratio.toFixed(2)) $('ratio').textContent = hand.ratio.toFixed(2);
    dirty = true;
  }
  function drawHand(view) {
    Q.occludeHand(ctx, view, hand);
    ctx.save();
    ctx.translate(hand.x, hand.y);
    ctx.strokeStyle = closed ? '#99ffbe' : '#ffe5a8';
    ctx.fillStyle = ctx.strokeStyle;
    ctx.shadowColor = '#061d18';
    ctx.shadowBlur = 4;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0,0,closed ? 10 : 15,0,2*Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0,0,2.4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();
  }
  function drawGrid() {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0,0,w,h);
    draft.forEach((p,i) => ctx[i ? 'lineTo' : 'moveTo'](p.x*w, p.y*h));
    ctx.closePath();
    ctx.fillStyle = '#0017129e';
    ctx.fill('evenodd');
    function line(a, b) {
      ctx.moveTo(a.x,a.y);
      ctx.lineTo(b.x,b.y);
    }
    ctx.beginPath();
    for (let i=1;i<4;i++) {
      line(projector.map(w*i/4,0), projector.map(w*i/4,h));
      line(projector.map(0,h*i/4), projector.map(w,h*i/4));
    }
    ctx.strokeStyle = '#fff3c866';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.beginPath();
    draft.forEach((p,i) => ctx[i ? 'lineTo' : 'moveTo'](p.x*w, p.y*h));
    ctx.closePath();
    ctx.strokeStyle = '#ffe2a2';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }
  let previous = null, start = null, frames = 0;
  function tick(now) {
    if (resizePending) {
      resizePending = false;
      resize();
    }
    if (previous !== null && now > previous) {
      const dt = (now - previous) / 1000;
      if (world.step(dt)) dirty = true;
      if(rollPending && !world.cup?.time) {rollPending=false; updateStatus();}
      if (drop) finishDrop(Math.min(dt, 1 / 15));
    }
    let view;
    if (stream && !pending && video.readyState >= 2 && video.videoWidth && video.videoHeight) {
      view = Q.cameraView(video, w, h, facing === 'user');
      if (video.currentTime !== lastVideoTime || video.videoWidth !== lastVideoWidth || video.videoHeight !== lastVideoHeight) {
        dirty = true;
        lastVideoTime = video.currentTime;
        lastVideoWidth = video.videoWidth;
        lastVideoHeight = video.videoHeight;
      }
      if (tracker && !draft && !help.open && !menu.open && !document.hidden && document.hasFocus()) {
        try {
          const sample = tracker.sample(video, view, now);
          sampleErrors = 0;
          if (sample) processHand(sample, now);
          else if (sample === null) pinch.update(NaN); // 缺帧打断连续计数，短暂丢手保留抓取
        } catch (err) {
          // 带出真实错误，且容忍偶发坏帧，连续出错才判失败。
          if (++sampleErrors >= 3) visionFailed('手势检测出错：' + (err?.message || err));
        }
      }
    }
    if (hand && now - lastSeen > 160) forgetHand();
    if (dirty) {
      if (view) {
        view.draw(ctx);
        if (matEnabled && !draft) drawMat();
      } else ctx.drawImage(backdrop,0,0,w,h);
      art.tiles(ctx, world, projector);
      if (draft) drawGrid();
      else if (view && hand) drawHand(view);
      dirty = false;
    }
    if (previous === null) {
      // 桌面和牌面首次绘制完成后才开始计时，排除初始化耗时。
      previous = start = performance.now();
    } else if (now > previous) {
      previous = now;
      frames++;
      if (now - start >= 650) {
        $('fps').textContent = Math.round(frames * 1000 / (now-start));
        frames = 0;
        start = now;
      }
    }
    requestAnimationFrame(tick);
  }
  let resizePending = false;
  function scheduleResize() {
    resizePending = true;
  }
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(scheduleResize);
    observer.observe(document.body);
    observer.observe(canvas);
  }
  window.addEventListener('resize', scheduleResize);
  window.addEventListener('orientationchange', () => {
    orientationHoldUntil=performance.now()+1300;
    orientationGuard.reset();
    scheduleResize();
  });
  window.visualViewport?.addEventListener('resize', scheduleResize);
  window.addEventListener('pageshow', scheduleResize);
  window.addEventListener('blur', stopInput);
  window.addEventListener('pagehide', stopCamera);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (stream || pending) stopCamera();
      else stopInput();
    }
    if (previous !== null) previous = start = performance.now();
    frames = 0;
  });
  resize();
  requestAnimationFrame(tick);
})();
