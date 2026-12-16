// 随机抛牌压力模拟：查找卡死、非有限坐标、歪着停住、瞬移等问题。
const test = require('node:test');
const assert = require('node:assert/strict');
global.window=global;
require('../js/engine.js');
require('../js/sandbox.js');

function seedRandom(seed) {
  let s=seed>>>0;
  return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; };
}

test('随机抛牌后全部落定、躺平、坐标有限',()=>{
  const rnd=seedRandom(20261216);
  const failures=[];
  for(let round=0;round<120;round++) {
    const s=Q.createSandbox();
    s.reset(390+Math.floor(rnd()*500),660+Math.floor(rnd()*140),'deal');
    const size=s.size;
    for(let n=0;n<12;n++) {
      const t=s.tiles[Math.floor(rnd()*s.tiles.length)];
      if(t.flight) continue;
      const top=t.cell&&t.cell.pile.at(-1);
      if(!top) continue;
      s.grab(top.x,top.y,top);
      // 模拟手掌坐标架：随机朝向，附带线速度与角速度。
      const q=()=> rnd()*2-1;
      s.held.ar={
        rotation:[1,0,0,0,1,0,0,0,1],
        down:s.held.down,
        angular:{x:q()*12,y:q()*12,z:q()*12}
      };
      s.release(false,{
        x:q()*size*9, y:q()*size*9, z:rnd()*size*6,
        angular:{x:q()*14,y:q()*14,z:q()*14}
      });
      for(let i=0;i<200;i++) s.step(1/60);
    }
    for(const t of s.tiles) {
      if(t.flight) failures.push(`round${round}: 牌${t.id}仍在飞行`);
      if(t.ar) failures.push(`round${round}: 牌${t.id}仍带三维姿态（歪着）`);
      if(![t.x,t.y,t.z,t.angle,t.floor].every(Number.isFinite))
        failures.push(`round${round}: 牌${t.id}坐标非有限`);
      if(!t.cell) failures.push(`round${round}: 牌${t.id}没有归属桌位`);
      if(t.z!==t.floor) failures.push(`round${round}: 牌${t.id}高度未归位 ${t.z}/${t.floor}`);
      // 落地后必须与桌面成直角，不能歪着停在桌上。
      const quarter=Math.abs(t.angle/(Math.PI/2)-Math.round(t.angle/(Math.PI/2)));
      if(quarter>1e-6) failures.push(`round${round}: 牌${t.id}角度未对齐 ${t.angle.toFixed(3)}`);
    }
    if(s.tiles.length!==144) failures.push(`round${round}: 牌数变成 ${s.tiles.length}`);
  }
  assert.deepEqual(failures.slice(0,12),[],`共 ${failures.length} 处异常`);
});