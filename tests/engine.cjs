'use strict';

// 运行方式：node --test tests/engine.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
global.window = { innerWidth: 844, innerHeight: 390, Q: { existing: true } };
require('../js/engine.js');
require('../js/vision.js');
const Q = window.Q;

function setup(w = 844, h = 390) {
  const events = [];
  const world = Q.createWorld(kind => events.push(kind));
  world.reset(w, h);
  return { world, events };
}

function near(actual, expected, tolerance = 1e-6) {
  assert.ok(Math.abs(actual - expected) <= tolerance, actual + ' ≠ ' + expected);
}

function run(world, frames = 60, fps = 60) {
  for (let i = 0; i < frames; i++) world.step(1 / fps);
}

// 从绘制尺寸独立计算旋转后的外接框，避免碰撞体本身算错时测试也跟着通过。
function check(world, w, h) {
  const boxes = [];
  for (const t of world.tiles) {
    const s = Math.abs(Math.sin(t.angle)), c = Math.cos(t.angle);
    const rx = world.size * (c + 1.45 * s) / 2;
    const ry = world.size * (s + 1.45 * c) / 2;
    assert.ok(t.z >= 0 && t.z <= 0.20 * world.size);
    assert.ok(t.x >= rx && t.x <= w - rx);
    assert.ok(t.y - t.z >= ry && t.y <= h - ry);
    for (const box of boxes) {
      assert.ok(Math.abs(box.x - t.x) >= box.rx + rx - 1e-5 ||
                Math.abs(box.y - t.y) >= box.ry + ry - 1e-5,
                '牌 ' + box.id + ' 与 ' + t.id + ' 穿透');
    }
    boxes.push({ x: t.x, y: t.y, id: t.id, rx, ry });
  }
}

test('保留已有命名空间，按屏幕尺寸居中排列，空闲时休眠', () => {
  assert.ok(Q.existing);
  const world = Q.createWorld();
  world.reset();
  assert.deepEqual(world.tiles.map(t => t.id), [10, 11, 12, 13, 14]);
  near(world.size, 390 * 0.196);
  near(world.tiles[2].x, 422);
  check(world, 844, 390);
  assert.equal(world.step(1 / 60), false);
  assert.equal(world.grab(0, 0), false);
  assert.equal(world.grab(NaN, 190), false);
  assert.equal(world.held, null);
});

test('390×844 等竖屏五牌铺开 88%，筒子保持圆形，轻点边缘可选，空白不选', () => {
  for (const [w, h] of [[390, 844], [320, 568], [430, 932], [768, 1024]]) {
    const { world } = setup(w, h);
    const { tiles, size } = world;
    check(world, w, h);
    near((tiles[4].x - tiles[0].x + size) / w, .88);
    assert.ok(size >= 48);
    for (const t of tiles) {
      const p = Q.tilePose(t, size, Q.projector(w, h));
      near(Math.hypot(p.a, p.b), size);
      near(Math.hypot(p.c, p.d), size);
      near(p.a*p.c + p.b*p.d, 0);
      assert.equal(world.hitTest(t.x, t.y), t);
      assert.equal(world.hitTest(t.x + .56*size, t.y), t);
      assert.equal(world.hitTest(t.x + .56*size, t.y, false), null);
      assert.equal(world.hitTest(t.x, t.y + .85*size), null);
    }
    assert.equal(world.hitTest((tiles[1].x+tiles[2].x)/2, tiles[2].y), null);
    assert.equal(world.held, null);
    assert.ok(world.grab(tiles[2].x, tiles[2].y));
    run(world, 20);
    near(world.held.z, size * .20);
    near(Q.tilePose(world.held, size).lift, 1);
    world.release();
    run(world);
    near(tiles[2].z, 0);
  }
});

test('正常透视保留远近和倾角，误校准限制纵横比与剪切，命中跟随实际牌面', () => {
  const { world } = setup(390, 844);
  const t = world.tiles[2], size = world.size;
  const normal = Q.projector(390, 844, [
    {x:40,y:60}, {x:350,y:60}, {x:380,y:780}, {x:10,y:780}
  ]);
  const far = Q.tilePose({...t, angle:0, y:170}, size, normal);
  const close = Q.tilePose({...t, angle:0, y:650}, size, normal);
  assert.ok(far.a < close.a);
  const left = Q.tilePose({...t, angle:0, x:80}, size, normal);
  assert.ok(left.c < 0);
  near(left.d, (normal.map(80,t.y+.615*size).y - normal.map(80,t.y-.615*size).y) / 1.23);
  for (const [width, height, shear, ratio] of [[155,800,140,1.09],[300,165,75,.80]]) {
    const projector = Q.projector(390,844,[
      {x:0,y:0}, {x:width,y:0}, {x:width+shear,y:height}, {x:shear,y:height}
    ]);
    world.setProjector(projector);
    const p = Q.tilePose(t, size, projector);
    const center = projector.map(t.x,t.y);
    near(p.x,center.x);
    near(p.y,center.y);
    const norm = p.a**2 + p.b**2;
    near((p.a*p.d-p.b*p.c)/norm, ratio);
    assert.ok(Math.abs(p.a*p.c+p.b*p.d)/norm <= .16*ratio + 1e-8);
    const point = v => projector.unmap(p.x+p.c*v, p.y+p.d*v);
    const outside = point(.90), inside = point(-.68);
    assert.equal(world.grab(outside.x,outside.y), false);
    assert.ok(world.grab(inside.x,inside.y));
    assert.equal(world.held,t);
    world.release();
  }
});

test('画布被 CSS 拉高时补偿纵轴，抬起后的触点与视觉中心同步', () => {
  const { world } = setup(390, 844);
  const t = world.tiles[1];
  const aspect = 1/1.27;
  world.setProjector(null, aspect);
  world.grab(t.x,t.y);
  run(world, 20);
  const p = Q.tilePose(t,world.size,null,aspect);
  near(Math.hypot(p.c, p.d/aspect), world.size);
  near(Math.hypot(p.a, p.b/aspect), world.size);
  near(p.z/aspect, world.size*.2);
  assert.equal(world.hitTest(p.x,p.y-p.z), t);
  assert.equal(world.hitTest(p.x,p.y-p.z+p.d*.90), null);
});

test('捏合和张开各需连续两帧，阈值相等、无效输入和中间值均打断计数', () => {
  const p = Q.createPinch();
  const sample = list => list.map(value => Number(p.update(value))).join('');
  assert.equal(sample([0.4, 0.42, 0.41, NaN, 0.4, 0.5, 0.3, 0.1]), '00000001');
  assert.equal(sample([0.6, 0.58, 0.7, 0.44, 0.8, 0.9]), '111110');
  assert.equal(sample([0, 0]), '01');
  p.reset();
  assert.equal(sample([0.5, 0.3]), '00');
  p.reset();
  assert.equal(sample([0.1, 0.3]), '01');
});

test('机位姿态保护过滤抖动和偏航跨零，连续明显转动才触发，校准后可重建基准', () => {
  const guard = Q.createOrientationGuard(5, 3);
  const at = (alpha, beta = 35, gamma = -12) => guard.sample({alpha, beta, gamma});
  assert.equal(at(359), false);
  assert.equal(at(1), false);
  assert.equal(at(358), false);
  assert.equal(at(0), false);
  assert.equal(at(6), false);
  assert.equal(at(7), false);
  assert.equal(at(8), true);
  assert.equal(at(NaN), false);
  guard.reset();
  assert.equal(at(100, 60, 30), false);
  assert.equal(at(102, 61, 31), false);
  assert.equal(guard.sample(null), false);
  assert.equal(at(104, 62, 32), false);
});

test('三维坐标架保持正交，跟手旋转与角速度方向一致，姿态平滑不跳到新位置', () => {
  const F=Q.frames, identity=[1,0,0,0,1,0,0,0,1];
  const fromTile=F.fromTile({a:80,b:0,c:0,d:80},80);
  near(fromTile[0],1); near(fromTile[4],1); near(fromTile[8],1);
  const quarter=F.rotate(identity,{x:0,y:0,z:Math.PI/2},1);
  near(quarter[0],0); near(quarter[1],1); near(quarter[3],-1); near(quarter[4],0);
  const angular=F.velocity(identity,quarter,.5);
  near(angular.z,Math.PI); near(angular.x,0); near(angular.y,0);
  const halfway=F.blend(identity,quarter,.5);
  near(halfway[0],Math.cos(Math.PI/4)); near(halfway[1],Math.sin(Math.PI/4));
  const p=Array.from({length:21},()=>({x:0,y:0,z:0}));
  p[0]={x:0,y:100,z:0};p[9]={x:0,y:0,z:0};p[5]={x:50,y:0,z:10};p[17]={x:-50,y:0,z:-10};
  const palm=Q.palmFrame(p);
  for(let a=0;a<3;a++) for(let b=0;b<3;b++) near(F.dot(F.column(palm,a),F.column(palm,b)),a===b?1:0);
});

test('四点透视映射覆盖角点、对角线交点、外部点和反投影', () => {
  const corners = [{ x: 200, y: 50 }, { x: 600, y: 50 },
    { x: 800, y: 350 }, { x: 0, y: 350 }];
  const p = Q.projector(800, 400, corners);
  [[0, 0], [800, 0], [800, 400], [0, 400], [400, 200]].forEach(([x, y], i) => {
    const actual = p.map(x, y);
    const expected = corners[i] || { x: 400, y: 150 };
    near(actual.x, expected.x);
    near(actual.y, expected.y);
  });
  const oblique = Q.projector(800, 400, [{ x: 112, y: 23 }, { x: 653, y: 71 },
    { x: 764, y: 381 }, { x: 18, y: 332 }]);
  for (let x = -40; x <= 840; x += 19) {
    for (let y = -20; y <= 420; y += 31) {
      const pos = oblique.map(x, y);
      const back = oblique.unmap(pos.x, pos.y);
      near(back.x, x);
      near(back.y, y);
    }
  }
});

test('无校准、重复顶点和交叉四边形回退为恒等映射', () => {
  const a = { x: 3, y: 7 }, b = { x: 12, y: 7 };
  const c = { x: 12, y: 10 }, d = { x: 3, y: 10 };
  for (const quad of [null, [], [a, b, c, c], [a, c, b, d], [a, b, c, { x: NaN, y: 5 }]]) {
    const p = Q.projector(844, 390, quad);
    assert.deepEqual(p.map(3, 7), a);
    assert.deepEqual(p.unmap(12, 7), b);
  }
});

test('抓牌保留指尖偏移，拒绝重复抓取，抓起后安全释放且仅落桌一次', () => {
  const { world, events } = setup();
  const t = world.tiles[2], { x, y } = t;
  assert.equal(world.grab(x + 28, y - 34), true);
  assert.equal(world.held, t);
  assert.equal(world.grab(world.tiles[0].x, y), false);
  run(world, 15);
  near(t.x, x);
  near(t.y, y);
  assert.ok(t.z > 0);
  world.move(x + 33, y - 74);
  run(world, 25);
  near(t.x, x + 5);
  near(t.y, y - 40);
  world.release();
  world.release();
  world.move(50, 50);
  assert.equal(world.held, null);
  run(world);
  near(t.z, 0);
  near(t.y, y - 40);
  assert.deepEqual(events, ['grab', 'drop']);
  assert.equal(world.step(1 / 60), false);
});

test('快速跨牌连推，两侧桌边均能阻挡，牌序稳定，持续挤压不会重复播放碰撞声', () => {
  for (const sign of [-1, 1]) {
    const { world, events } = setup();
    const t = world.tiles[sign === 1 ? 0 : 4];
    const last = world.tiles[sign === 1 ? 4 : 0];
    const start = last.x;
    world.grab(t.x, t.y);
    world.move(sign * 1e8, t.y);
    for (let i = 0; i < 24; i++) {
      world.step(i === 0 ? 10 : 1 / 30);
      check(world, 844, 390);
      for (let j = 1; j < 5; j++) assert.ok(world.tiles[j].x > world.tiles[j - 1].x);
    }
    assert.ok(sign * (last.x - start) > world.size);
    assert.ok(events.includes('hit'));
    const count = events.length;
    run(world);
    assert.equal(events.length, count);
    assert.equal(world.step(1 / 60), false);
    world.release();
    run(world);
    assert.equal(world.step(1 / 60), false);
  }
});

test('纵向挤压在上下操作栏前停止，横向滑出后可继续移动', () => {
  for (const sign of [-1, 1]) {
    const { world } = setup();
    const t = world.tiles[2], other = world.tiles[3];
    // 先在同一列放两张牌，再将其中一张推到边缘。
    t.y = 185 - sign * 57;
    other.y = 185 + sign * 57;
    other.x = t.x;
    check(world, 844, 390);
    world.grab(t.x, t.y);
    world.move(t.x, sign * 900);
    run(world, 20);
    check(world, 844, 390);
    const blockedY = t.y;
    const limit = other.y;
    assert.ok(limit - 0.725 * world.size >= 60);
    assert.ok(limit + 0.725 * world.size <= 390 - 72);
    assert.ok(sign * (limit - blockedY) >= 1.45 * world.size);
    world.move(t.x + 90, sign * 900);
    for (let i = 0; i < 30; i++) {
      world.step(1 / 60);
      check(world, 844, 390);
    }
    assert.ok(sign * (t.y - blockedY) > world.size);
    near(other.y, limit);
    near(t.x, other.x + 90);
  }
});

test('突然丢手后惯性位移受限，改变帧率不影响落桌和休眠', () => {
  for (const fps of [24, 30, 60, 90, 120]) {
    const { world } = setup();
    const t = world.tiles[4];
    world.grab(t.x, t.y);
    world.move(1e9, t.y);
    world.step(1 / fps);
    const start = t.x;
    world.release();
    run(world, fps, fps);
    assert.ok(t.x > start && t.x - start < world.size * 0.23);
    assert.equal(t.z, 0);
    assert.equal(world.step(1 / fps), false);
  }
});

test('异常帧时间与非有限坐标不会污染状态，重置取消抓取及运动', () => {
  const { world } = setup();
  const t = world.tiles[2];
  world.grab(t.x, t.y);
  world.move(Infinity, NaN);
  for (const dt of [NaN, Infinity, 0, -1]) assert.equal(world.step(dt), false);
  world.step(1 / 60);
  near(t.x, 422);
  world.reset(390, 844);
  check(world, 390, 844);
  assert.equal(world.held, null);
  assert.equal(world.step(0.01), false);
});

test('固定种子模拟五分钟，反复快拖、丢手、落桌中再抓及掉帧', () => {
  let seed = 937;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (const [w, h] of [[844, 390], [1024, 768], [390, 844]]) {
    const { world } = setup(w, h);
    for (let i = 0; i < 6000; i++) {
      if (i % 17 === 0) {
        const t = world.tiles[Math.floor(random() * 5)];
        assert.ok(world.grab(t.x, t.y - t.z));
        assert.equal(world.held, t);
      }
      if (i % 4 === 0) world.move((random() * 1.5 - 0.25) * w, (random() * 1.5 - 0.25) * h);
      if (i % 17 === 14) world.release();
      world.step(i % 109 === 0 ? 0.25 : 1 / 60);
      check(world, w, h);
    }
    world.release();
    run(world);
    assert.equal(world.step(1 / 60), false);
  }
});
