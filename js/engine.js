(function () {
  'use strict';
  const Q = window.Q = window.Q || {};
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const valid = (x, y) => Number.isFinite(x) && Number.isFinite(y);
  const liftRatio = 0.20;

  Q.createPinch = function () {
    let closed = false, streak = 0;
    return {
      update(ratio) {
        const crossing = Number.isFinite(ratio) && ratio >= 0 &&
          (closed ? ratio > 0.58 : ratio < 0.42);
        streak = crossing ? streak + 1 : 0;
        if (streak === 2) {
          closed = !closed;
          streak = 0;
        }
        return closed;
      },
      reset() {
        closed = false;
        streak = 0;
      }
    };
  };

  // 单位正方形到凸四边形的单应矩阵。局部原点取左上角，减少平移误差。
  Q.projector = function (w, h, quad) {
    const identity = (x, y) => ({ x, y });
    const fallback = { map: identity, unmap: identity };
    if (!valid(w, h) || w <= 0 || h <= 0 || !Array.isArray(quad) ||
        quad.length !== 4 || !quad.every(p => p && valid(p.x, p.y))) return fallback;
    const [p, q, r, s] = quad;
    const { x: ox, y: oy } = p;
    const cross = (ax, ay, bx, by) => ax * by - ay * bx;
    // 拒绝自交、逆序和退化的校准，避免把无效坐标传给物理引擎。
    for (let i = 0; i < 4; i++) {
      const a = quad[i], b = quad[(i + 1) % 4], c = quad[(i + 2) % 4];
      if (!(cross(b.x - a.x, b.y - a.y, c.x - b.x, c.y - b.y) > 1e-6)) return fallback;
    }
    const ux = q.x - r.x, uy = q.y - r.y, vx = s.x - r.x, vy = s.y - r.y;
    const dx = ox - q.x + r.x - s.x, dy = oy - q.y + r.y - s.y;
    const det = cross(ux, uy, vx, vy);
    const g = cross(dx, dy, vx, vy) / det, k = cross(ux, uy, dx, dy) / det;
    const a = (q.x - ox) * (1 + g), b = (s.x - ox) * (1 + k);
    const c = (q.y - oy) * (1 + g), d = (s.y - oy) * (1 + k);
    const area = a * d - b * c;
    if (!Number.isFinite(area) || Math.abs(area) < 1e-9) return fallback;
    return {
      map(x, y) {
        const u = x / w, v = y / h, z = 1 + g * u + k * v;
        if (Math.abs(z) < 1e-9) return identity(x, y);
        return { x: ox + (a * u + b * v) / z, y: oy + (c * u + d * v) / z };
      },
      unmap(x, y) {
        const X = x - ox, Y = y - oy;
        const u = (d * X - b * Y) / area, v = (a * Y - c * X) / area;
        const z = 1 - g * u - k * v;
        if (Math.abs(z) < 1e-9) return identity(x, y);
        return { x: w * u / z, y: h * v / z };
      }
    };
  };

  // 比较设备的相对姿态，连续越过阈值才报告机位转动，过滤单帧传感器抖动。
  // 它不能测量纯平移，也不能替代真正的空间锚定。
  Q.createOrientationGuard = function (limit = 5, needed = 3) {
    let base = null, strikes = 0;
    const radians = x => x * Math.PI / 180;
    function rotation(e) {
      const a = radians(e.alpha), b = radians(e.beta), g = radians(e.gamma);
      const cA = Math.cos(a), sA = Math.sin(a), cB = Math.cos(b), sB = Math.sin(b);
      const cG = Math.cos(g), sG = Math.sin(g);
      // 设备姿态的 Z-X-Y 旋转矩阵。
      return [
        cA * cG - sA * sB * sG, -sA * cB, cA * sG + sA * sB * cG,
        sA * cG + cA * sB * sG, cA * cB, sA * sG - cA * sB * cG,
        -cB * sG, sB, cB * cG
      ];
    }
    return {
      reset() { base = null; strikes = 0; },
      sample(e) {
        if (![e?.alpha, e?.beta, e?.gamma].every(Number.isFinite)) { strikes = 0; return false; }
        const current = rotation(e);
        if (!base) { base = current; return false; }
        const trace = base.reduce((sum, value, i) => sum + value * current[i], 0);
        const angle = Math.acos(Math.max(-1, Math.min(1, (trace - 1) / 2))) * 180 / Math.PI;
        strikes = angle > limit ? strikes + 1 : 0;
        return strikes >= needed;
      }
    };
  };

  // 牌面绘制和触点反算共享同一局部变换。桌垫和牌中心仍按原单应矩阵投影。
  Q.tilePose = function (t, w, projector, aspect = 1) {
    const co = Math.cos(t.angle || 0) * w, si = Math.sin(t.angle || 0) * w;
    let x = t.x, y = t.y, a = co, b = si, c = -si, d = co;
    if (projector) {
      const p = projector.map(x, y);
      const left = projector.map(x - co/2, y - si/2), right = projector.map(x + co/2, y + si/2);
      const top = projector.map(x + si*.615, y - co*.615), bottom = projector.map(x - si*.615, y + co*.615);
      x = p.x;
      y = p.y;
      a = right.x - left.x;
      b = right.y - left.y;
      // 将纵轴分解为垂直分量与沿牌宽的剪切分量，保留正常透视的远近变化。
      const u = (bottom.x - top.x) / 1.23, v = (bottom.y - top.y) / 1.23;
      const norm = a*a + b*b;
      if (norm > 1e-12) {
        const ratio = clamp((a*v - b*u) / norm, .80, 1.09);
        const skew = clamp((a*u + b*v) / norm, -.16 * ratio, .16 * ratio);
        c = a*skew - b*ratio;
        d = b*skew + a*ratio;
      }
    }
    const height = Math.max(0, t.z || 0);
    const vertical = Math.hypot(c, d);
    const lift = clamp(height / (w * liftRatio), 0, 1);
    // 移动端地址栏伸缩时，CSS 显示高度可能暂时与画布逻辑高度不一致。
    return { x, y, a, b:b*aspect, c, d:d*aspect, z:height*vertical/w*aspect,
      id:t.id, lift, scale:Math.max(Math.hypot(a,b), vertical) };
  };

  // 轻量三维旋转工具。矩阵按列存储：局部 X/Y/Z 轴分别是 0/1/2 列。
  Q.frames = (() => {
    const dot = (a,b) => a.x*b.x + a.y*b.y + a.z*b.z;
    const cross = (a,b) => ({x:a.y*b.z-a.z*b.y, y:a.z*b.x-a.x*b.z, z:a.x*b.y-a.y*b.x});
    const normal = v => {
      const n = Math.hypot(v.x,v.y,v.z);
      return n > 1e-8 ? {x:v.x/n,y:v.y/n,z:v.z/n} : {x:0,y:0,z:0};
    };
    const column = (m,i) => ({x:m[i*3],y:m[i*3+1],z:m[i*3+2]});
    const make = (x,y,z) => [x.x,y.x,z.x,x.y,y.y,z.y,x.z,y.z,z.z];
    function multiply(a,b) {
      const out = new Array(9);
      for(let c=0;c<3;c++) for(let r=0;r<3;r++)
        out[c*3+r] = a[r]*b[c*3] + a[3+r]*b[c*3+1] + a[6+r]*b[c*3+2];
      return out;
    }
    function transpose(m) {
      return [m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]];
    }
    function orthonormal(x,y) {
      x=normal(x);
      y=normal({x:y.x-dot(x,y)*x.x,y:y.y-dot(x,y)*x.y,z:y.z-dot(x,y)*x.z});
      return make(x,y,cross(x,y));
    }
    function axisAngle(axis,angle) {
      axis=normal(axis);
      if(!angle || !Number.isFinite(angle)) return [1,0,0,0,1,0,0,0,1];
      const {x,y,z}=axis,c=Math.cos(angle),s=Math.sin(angle),k=1-c;
      return [c+x*x*k,y*x*k+z*s,z*x*k-y*s,
        x*y*k-z*s,c+y*y*k,z*y*k+x*s,
        x*z*k+y*s,y*z*k-x*s,c+z*z*k];
    }
    function fromTile(pose,size) {
      return orthonormal(
        {x:pose.a/size,y:pose.b/size,z:0},
        {x:pose.c/size,y:pose.d/size,z:0}
      );
    }
    function velocity(previous,current,dt) {
      const r=multiply(current,transpose(previous));
      const angle=Math.acos(Math.max(-1,Math.min(1,(r[0]+r[4]+r[8]-1)/2)));
      if(!Number.isFinite(dt) || dt<=0 || angle>Math.PI-.02) return {x:0,y:0,z:0};
      const scale=angle<1e-4 ? .5/dt : angle/(2*Math.sin(angle)*dt);
      return {x:(r[5]-r[7])*scale,y:(r[6]-r[2])*scale,z:(r[1]-r[3])*scale};
    }
    function rotate(frame,angular,dt) {
      const angle=Math.hypot(angular.x,angular.y,angular.z)*dt;
      return multiply(axisAngle(angular,angle),frame);
    }
    function blend(previous,current,amount) {
      return rotate(previous,velocity(previous,current,1),amount);
    }
    return {dot,cross,normal,column,make,multiply,transpose,orthonormal,fromTile,velocity,rotate,blend};
  })();

  Q.createWorld = function (sound = () => {}) {
    const tiles = [];
    let size = 0, held = null, offsetX, offsetY, targetX, targetY;
    let hitDelay = 0;
    let projector, aspect = 1;
    function setProjector(current, correction = 1) {
      projector = current;
      aspect = correction;
    }
    const angles = [-0.022, 0.013, -0.006, 0.019, -0.016];
    const stagger = [0.022, -0.019, 0.007, -0.026, 0.012];

    function reset(w = window.innerWidth, h = window.innerHeight) {
      if (!valid(w, h) || w <= 0 || h <= 0) return;
      held = null;
      setProjector(null);
      hitDelay = 0;
      tiles.length = 0;
      const portrait = h >= w;
      size = Math.min(w * (portrait ? 0.153 : 0.113), h * 0.196);
      const pitch = portrait ? (0.88 * w - size) / 4 : Math.min(1.26 * size, 0.134 * w);
      const margin = Math.min(w * 0.035, 36);
      const top = Math.min(h * 0.17, 78), bottom = Math.min(h * 0.20, 92);
      angles.forEach((angle, i) => {
        // 固定小偏角的外接矩形，覆盖牌身和侧面。抬起也保留桌面占位。
        const c = Math.cos(angle), s = Math.abs(Math.sin(angle));
        const rx = size * (0.5 * c + 0.725 * s);
        const ry = size * (0.725 * c + 0.5 * s);
        tiles.push({
          id: i + 10, x: w / 2 + (i - 2) * pitch, y: h * 0.49 + stagger[i] * size,
          z: 0, angle, rx, ry, vx: 0, vy: 0, vz: 0,
          minX: margin + rx, maxX: w - margin - rx,
          minY: top + ry + liftRatio * size, maxY: h - bottom - ry
        });
      });
    }

    function hitTest(x, y, touch = true) {
      if (!valid(x, y)) return null;
      // 调用方传入桌面坐标。回到画面后用牌自身的逆变换命中，避免误校准放大热区。
      const point = projector ? projector.map(x, y) : { x, y };
      let best = Infinity, hit = null;
      for (const t of tiles) {
        const p = Q.tilePose(t, size, projector, aspect);
        const dx = point.x - p.x, dy = point.y - p.y + p.z;
        const det = p.a*p.d - p.b*p.c;
        if (!(det > 1e-9)) continue;
        const u = Math.abs((p.d*dx - p.c*dy) / det);
        const v = Math.abs((p.a*dy - p.b*dx) / det);
        // 到圆角牌身的距离。指尖容错随牌宽变化，真实牌面优先于邻牌扩展区。
        const edge = Math.hypot(Math.max(0, u - .396), Math.max(0, v - .621)) - .104;
        if (edge > Math.min(touch ? .08 : .04, 8 / p.scale)) continue;
        const score = edge > 0 ? 1 + edge : u*u + v*v;
        if (score < best) {
          best = score;
          hit = t;
        }
      }
      return hit;
    }

    function grab(x, y) {
      if (held) return false;
      held = hitTest(x, y);
      if (!held) return false;
      offsetX = held.x - x;
      offsetY = held.y - y;
      targetX = held.x;
      targetY = held.y;
      held.vx = held.vy = held.vz = 0;
      hitDelay = 0;
      sound('grab');
      return true;
    }

    function move(x, y) {
      if (!held || !valid(x, y)) return;
      targetX = clamp(x + offsetX, held.minX, held.maxX);
      targetY = clamp(y + offsetY, held.minY, held.maxY);
    }

    function release() {
      if (!held) return;
      // 仅继承实际位移产生的速度，手丢失或撞墙时也不会追向旧目标。
      const speed = Math.hypot(held.vx, held.vy);
      const factor = Math.min(0.32, speed ? 1.85 * size / speed : 0);
      held.vx *= factor;
      held.vy *= factor;
      held.vz = 0;
      held = null;
    }

    // 沿单轴扫掠。按前后顺序传播接触所需的最短行程，再按整条链
    // 到边界的剩余空间限制本次移动。没有穿透后的反向纠正或挤墙抖动。
    function sweep(tile, horizontal, delta, dt) {
      if (!delta) return 0;
      const axis = horizontal ? 'x' : 'y', other = horizontal ? 'y' : 'x';
      const radius = horizontal ? 'rx' : 'ry', side = horizontal ? 'ry' : 'rx';
      const sign = Math.sign(delta);
      const edge = horizontal ? (sign > 0 ? 'maxX' : 'minX') : (sign > 0 ? 'maxY' : 'minY');
      const order = tiles.filter(t => t === tile || sign * (t[axis] - tile[axis]) > 0);
      order.sort((a, b) => sign * (a[axis] - b[axis]));
      const gaps = [0];
      let travel = Math.abs(delta);
      for (let i = 0; i < order.length; i++) {
        const t = order[i];
        if (i) gaps[i] = Infinity;
        for (let j = 0; j < i; j++) {
          const prev = order[j];
          if (Math.abs(prev[other] - t[other]) >= prev[side] + t[side] - size * 1e-8) continue;
          const gap = sign * (t[axis] - prev[axis]) - t[radius] - prev[radius];
          gaps[i] = Math.min(gaps[i], gaps[j] + Math.max(0, gap));
        }
        const room = t === held && t !== tile ? 0 : sign * (t[edge] - t[axis]);
        travel = Math.min(travel, gaps[i] + Math.max(0, room));
      }
      for (let i = 0; i < order.length; i++) {
        const t = order[i];
        const distance = travel - gaps[i];
        if (distance <= 0) continue;
        t[axis] += sign * distance;
        if (i) {
          // 台面摩擦吸收连推冲量，松手后由抓取牌的惯性继续推动。
          if (horizontal) t.vx = 0;
          else t.vy = 0;
          if (hitDelay <= 0 && distance > size * dt * 0.22) {
            hitDelay = 0.12;
            sound('hit');
          }
        }
      }
      return sign * travel;
    }

    function follow(t, dt) {
      const dx = targetX - t.x, dy = targetY - t.y;
      const distance = Math.hypot(dx, dy);
      const gain = distance < size * 0.001 ? 1 :
        Math.min(1 - Math.exp(-42 * dt), 18 * size * dt / distance);
      t.vx = sweep(t, true, dx * gain, dt) / dt;
      t.vy = sweep(t, false, dy * gain, dt) / dt;
      const lift = size * liftRatio;
      if (lift - t.z < size * 0.001) t.z = lift;
      else t.z += (lift - t.z) * (1 - Math.exp(-32 * dt));
    }

    function settle(t, dt) {
      if (t.z > 0) {
        t.vz -= 19 * size * dt;
        t.z = Math.max(0, t.z + t.vz * dt);
        if (t.z === 0) {
          t.vz = 0;
          sound('drop');
        }
      }
      const damping = Math.exp(-(t.z > 0 ? 10 : 23) * dt);
      const dx = sweep(t, true, t.vx * dt, dt);
      const dy = sweep(t, false, t.vy * dt, dt);
      t.vx = dx / dt * damping;
      t.vy = dy / dt * damping;
      if (Math.hypot(t.vx, t.vy) < size * 0.012) t.vx = t.vy = 0;
    }

    function step(dt) {
      if (!Number.isFinite(dt) || dt <= 0 || !tiles.length) return false;
      // 从后台恢复时截断长帧。短子步也限制对角线运动的折线误差。
      const elapsed = Math.min(dt, 1 / 15);
      const steps = Math.ceil(elapsed * 120);
      const tick = elapsed / steps;
      let changed = false;
      for (let i = 0; i < steps; i++) {
        hitDelay = Math.max(0, hitDelay - tick);
        for (const t of tiles) {
          if (t !== held && !t.z && !t.vx && !t.vy) continue;
          const { x, y, z } = t;
          if (t === held) follow(t, tick);
          else settle(t, tick);
          if (x !== t.x || y !== t.y || z !== t.z) changed = true;
        }
      }
      return changed;
    }

    return {
      tiles, reset, grab, move, release, step, setProjector, hitTest,
      get held() { return held; },
      get size() { return size; }
    };
  };
})();
