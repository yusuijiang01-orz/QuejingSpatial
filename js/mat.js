(function(){
  'use strict';
  const Q=window.Q=window.Q||{};

  Q.projectMat = function (backdrop, projector, w, h) {
    const W = backdrop.width, H = backdrop.height;
    if (!projector || !W || !H || !(w > 0 && h > 0)) return backdrop;

    // 分别换算两轴，兼容设备像素尺寸取整后的差异。
    function corner(x, y) {
      const p = projector.map(x, y);
      return { x: p.x * W / w, y: p.y * H / h };
    }
    const p = corner(0, 0), q = corner(w, 0), r = corner(w, h), s = corner(0, h);
    if (Math.max(Math.abs(p.x), Math.abs(p.y), Math.abs(q.x - W), Math.abs(q.y),
        Math.abs(r.x - W), Math.abs(r.y - H), Math.abs(s.x), Math.abs(s.y - H)) < 1e-7)
      return backdrop;

    // 与 engine.js 相同的单位正方形单应矩阵，在画布像素坐标中求逆。
    const ux = q.x - r.x, uy = q.y - r.y, vx = s.x - r.x, vy = s.y - r.y;
    const dx = p.x - q.x + r.x - s.x, dy = p.y - q.y + r.y - s.y;
    const det = ux * vy - uy * vx;
    if (!det) return backdrop;
    const g = (dx * vy - dy * vx) / det, k = (ux * dy - uy * dx) / det;
    const a = (q.x - p.x) * (1 + g), b = (s.x - p.x) * (1 + k);
    const c = (q.y - p.y) * (1 + g), d = (s.y - p.y) * (1 + k);
    const area = a * d - b * c;
    if (!Number.isFinite(area) || !area) return backdrop;

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const left = Math.max(0, Math.floor(Math.min(p.x, q.x, r.x, s.x)));
    const top = Math.max(0, Math.floor(Math.min(p.y, q.y, r.y, s.y)));
    const right = Math.min(W, Math.ceil(Math.max(p.x, q.x, r.x, s.x)));
    const bottom = Math.min(H, Math.ceil(Math.max(p.y, q.y, r.y, s.y)));
    if (right <= left || bottom <= top) return canvas;

    const bg = backdrop.getContext('2d');
    const opaque = bg.getContextAttributes?.().alpha === false;
    const src = bg.getImageData(0, 0, W, H).data;
    const ctx = canvas.getContext('2d');
    const image = ctx.createImageData(right - left, bottom - top);
    const dst = image.data;

    // 每行从第一个像素中心开始，沿 x 增量更新齐次坐标 (u, v, z)。
    const X = left + 0.5 - p.x;
    const du = d / area, dv = -c / area, dz = -g * du - k * dv;
    // 容纳逐列累加的舍入误差，保留中心恰好落在边线上的像素。
    const eps = 1e-10;
    let out = 0;
    for (let y = top; y < bottom; y++) {
      const Y = y + 0.5 - p.y;
      let u = (d * X - b * Y) / area, v = (a * Y - c * X) / area;
      let z = 1 - g * u - k * v;
      for (let x = left; x < right; x++, out += 4, u += du, v += dv, z += dz) {
        if (z <= 0 || u < -eps || v < -eps || u > z + eps || v > z + eps) continue;
        const inv = 1 / z;
        const sx = Math.max(0, Math.min(W - 1, u * inv * W - 0.5));
        const sy = Math.max(0, Math.min(H - 1, v * inv * H - 0.5));
        const ix = Math.floor(sx), iy = Math.floor(sy);
        const fx = sx - ix, fy = sy - iy;
        const i = (iy * W + ix) * 4, j = ix + 1 < W ? i + 4 : i;
        const m = iy + 1 < H ? i + W * 4 : i, n = m + (j - i);
        let w0 = (1 - fx) * (1 - fy), w1 = fx * (1 - fy);
        let w2 = (1 - fx) * fy, w3 = fx * fy;
        // 不透明桌布省去预乘。含透明像素时按覆盖率混色，避免暗边。
        if (opaque) {
          dst[out + 3] = 255;
        } else {
          w0 *= src[i + 3];
          w1 *= src[j + 3];
          w2 *= src[m + 3];
          w3 *= src[n + 3];
          const alpha = w0 + w1 + w2 + w3;
          if (!alpha) continue;
          dst[out + 3] = alpha;
          const scale = 1 / alpha;
          w0 *= scale;
          w1 *= scale;
          w2 *= scale;
          w3 *= scale;
        }
        for (let ch = 0; ch < 3; ch++) {
          dst[out + ch] = src[i + ch] * w0 + src[j + ch] * w1 +
                          src[m + ch] * w2 + src[n + ch] * w3;
        }
      }
    }
    ctx.putImageData(image, left, top);
    return canvas;
  };
})();
