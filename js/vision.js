(function () {
  'use strict';
  const Q = window.Q = window.Q || {};
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  // 画面填满视口。预览、关键点和遮挡层使用完全相同的裁切与镜像。
  Q.cameraView = function (video, w, h, mirror) {
    const scale = Math.max(w / video.videoWidth, h / video.videoHeight);
    const width = video.videoWidth * scale, height = video.videoHeight * scale;
    const left = (w - width) / 2, top = (h - height) / 2;
    return {
      width, height,
      draw(ctx) {
        ctx.save();
        if (mirror) {
          ctx.translate(w, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(video, left, top, width, height);
        ctx.restore();
      },
      point(p) {
        return { x: left + (mirror ? 1 - p.x : p.x) * width, y: top + p.y * height };
      }
    };
  };

  // 用食指根、小指根、腕和中指根建立手掌的三维坐标架。
  // z 来自模型关键点，属于相对深度，不是摄像头的真实世界坐标。
  Q.palmFrame = function (p) {
    const F=Q.frames, sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z});
    const x=F.normal(sub(p[5],p[17]));
    const across=F.cross(x,F.normal(sub(p[9],p[0])));
    if(Math.hypot(across.x,across.y,across.z)<1e-6) return null;
    const z=F.normal(across), y=F.normal(F.cross(z,x));
    return F.make(x,y,z);
  };

  // 先用带进度回调的 fetch 预下载大文件（服务器已允许缓存），
  // 再交给 MediaPipe 从缓存创建检测器，避免状态栏无限停留在“加载手势”。
  Q.createVision = async function (onProgress, numHands=1) {
    const root = new URL('vendor/', document.baseURI);
    let simd=false;
    try {
      simd=WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]));
    } catch { /* 老引擎按非 SIMD 处理 */ }
    const taskURL=new URL('hand_landmarker.task',root).href;
    const wasmURL=kind=>new URL('wasm/vision_wasm_'+kind+'internal.wasm',root).href;
    const sizes={task:7819105, simd:9600000, nosimd:9450000};
    let done=0, total=0;
    async function preload(list) {
      // 浏览器可能用缓存的 gzip 响应答复 HEAD 而丢失 content-length，
      // 此时用已知的未压缩大小兜底，保证进度百分比可用。
      const totals=await Promise.all(list.map(async ([u,fb])=>{
        try {
          const r=await fetch(u,{method:'HEAD'});
          return Number(r.headers.get('content-length'))||fb;
        } catch { return fb; }
      }));
      total+=totals.reduce((a,b)=>a+b,0);
      for(const [u] of list) {
        const response=await fetch(u);
        if(!response.ok) throw new Error('下载失败 HTTP '+response.status+'：'+u.split('/').pop());
        const reader=response.body?.getReader();
        if(reader) {
          for(;;) {
            const {done:finished,value}=await reader.read();
            if(finished) break;
            done+=value.byteLength;
            if(total>0) onProgress?.(Math.min(99,Math.round(done/total*100)));
          }
        } else { await response.arrayBuffer(); }
      }
    }
    await preload([[taskURL,sizes.task],[wasmURL(simd?'':'nosimd_'),simd?sizes.simd:sizes.nosimd]]);
    onProgress?.(100);
    let bundle;
    try { bundle = await import('../vendor/vision_bundle.mjs'); }
    catch (e) { throw new Error('识别模块加载失败：'+(e?.message||e)); }
    const { FilesetResolver, HandLandmarker } = bundle;
    let files;
    try { files = await FilesetResolver.forVisionTasks(new URL('wasm', root).href); }
    catch (e) { throw new Error('WASM 初始化失败：'+(e?.message||e)); }
    const options = {
      baseOptions: { modelAssetPath: taskURL },
      runningMode: 'VIDEO', numHands,
      minHandDetectionConfidence: .55, minHandPresenceConfidence: .5,
      minTrackingConfidence: .55
    };
    let detector = null, firstError = null;
    try { detector = await HandLandmarker.createFromOptions(files, options); }
    catch (e) { firstError = e; }
    if (!detector && simd) {
      // 部分 Safari 版本对 SIMD 版 WASM 兼容差，强制非 SIMD 重试一次。
      try {
        await preload([[wasmURL('nosimd_'),sizes.nosimd]]);
        onProgress?.(100);
        detector = await HandLandmarker.createFromOptions({
          ...files,
          wasmLoaderPath: new URL('wasm/vision_wasm_nosimd_internal.js', root).href,
          wasmBinaryPath: wasmURL('nosimd_')
        }, options);
      } catch {
        throw new Error('检测器创建失败（含降级重试）：'+(firstError?.message||firstError));
      }
    } else if (!detector) {
      throw new Error('检测器创建失败：'+(firstError?.message||firstError));
    }
    const frame = document.createElement('canvas');
    const ctx = frame.getContext('2d', { alpha: false });
    let next = 0, lastTime = -1, interval = 36, lastFrame = null;
    return {
      // undefined 表示没有新样本，null 表示新样本里未发现可用的手。
      sample(video, view, now) {
        if (now < next || video.currentTime === lastTime) return;
        lastTime = video.currentTime;
        const scale = Math.min(1, 640 / Math.max(video.videoWidth, video.videoHeight));
        const w = Math.round(video.videoWidth * scale), h = Math.round(video.videoHeight * scale);
        if (frame.width !== w || frame.height !== h) {
          frame.width = w;
          frame.height = h;
        }
        const start = performance.now();
        ctx.drawImage(video, 0, 0, w, h);
        const result = detector.detectForVideo(frame, start);
        const cost = performance.now() - start;
        interval = .76 * interval + .24 * Math.min(110, Math.max(33, cost * 1.65));
        next = now + interval;
        if(numHands===2)return result.landmarks.map((points,i)=>({points,side:result.handedness?.[i]?.[0]?.categoryName,world:result.worldLandmarks?.[i]}));const raw = result.landmarks[0];
        if (!raw || raw.length !== 21) { lastFrame=null; return null; }
        const points = raw.map(view.point);
        const palm = (distance(points[5], points[17]) + distance(points[0], points[9])) / 2;
        const thumb = points[4], index = points[8];
        const ratio = distance(thumb, index) / palm;
        if (palm < 12 || !Number.isFinite(ratio)) { lastFrame=null; return null; }
        const spatial=raw.map(p=>({x:p.x*view.width,y:p.y*view.height,z:(p.z||0)*view.width}));
        // 不可命名为 frame：会遮蔽外层画布 frame，触发暂时性死区错误。
        let pose=Q.palmFrame(spatial);
        if(pose && lastFrame) pose=Q.frames.blend(lastFrame,pose,.52);
        lastFrame=pose;
        return {
          points, palm, ratio, frame: pose,
          x: (thumb.x + index.x) / 2, y: (thumb.y + index.y) / 2
        };
      },
      close() { detector.close(); }
    };
  };

  // 五根手指的锥形指节和掌心组成同向子路径，交叠处不会被镂空。
  Q.occludeHand = function (ctx, view, hand) {
    const { points: p, palm } = hand;
    const path = new Path2D();
    function disk(a, r) {
      path.moveTo(a.x + r, a.y);
      path.arc(a.x, a.y, r, 0, 2 * Math.PI);
    }
    function segment(a, b, r, s) {
      const n = Math.max(.001, distance(a, b));
      const u = (b.y - a.y) / n, v = (a.x - b.x) / n;
      path.moveTo(a.x + u * r, a.y + v * r);
      path.lineTo(b.x + u * s, b.y + v * s);
      path.lineTo(b.x - u * s, b.y - v * s);
      path.lineTo(a.x - u * r, a.y - v * r);
      path.closePath();
      disk(b, s);
    }
    const center = { x: (p[0].x + p[9].x) * .5, y: (p[0].y + p[9].y) * .5 };
    segment(p[0], center, .28 * palm, .44 * palm);
    for (let f = 0; f < 5; f++) {
      const base = 1 + 4 * f;
      const r = palm * [.148, .112, .116, .108, .096][f];
      segment(center, p[base], .37 * palm, r * 1.25);
      segment(p[base], p[base + 1], r * 1.25, r);
      segment(p[base + 1], p[base + 2], r, r * .88);
      segment(p[base + 2], p[base + 3], r * .88, r * .76);
    }
    ctx.save();
    ctx.clip(path);
    view.draw(ctx);
    ctx.restore();
  };
})();

