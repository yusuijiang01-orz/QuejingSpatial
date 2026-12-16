const test = require('node:test');
const assert = require('node:assert/strict');
global.window=global;
require('../js/engine.js');
require('../js/sandbox.js');
const table=(mode,w=780,h=240)=>{
  const s=Q.createSandbox();
  s.reset(w,h,mode);
  return s;
};
const settle=s=>{for(let i=0;i<45;i++)s.step(1/60);};
function check(s) {
  assert.equal(new Set(s.tiles.map(t=>t.id)).size,s.tiles.length);
  for(const t of s.tiles) {
    assert.equal(t.cell.pile[t.level],t);
    assert.ok(t.level>=0 && t.level<4);
    assert.equal(t.z,t.floor);
    assert.ok(!s.overCup(t.x,t.y));
    const top=t.cell.pile.at(-1);
    assert.equal(s.hitTest(top.x,top.y-top.z).id,top.id);
  }
}
test('整副牌、码墙、四家发牌及横竖屏重排',()=>{
  for(const mode of ['wall','deal','catalog','practice']) {
    for(let w=240;w<1700;w+=50) {
      const s=table(mode,w,450);
      assert.equal(s.tiles.length,({catalog:42,practice:5})[mode]||144);
      if(s.tiles.length===144) {
        for(let face=1;face<=42;face++)
          assert.equal(s.tiles.filter(t=>t.face===face).length,face<=34?4:1);
        assert.equal(s.remaining, mode==='wall'?144:92);
        assert.equal(s.tiles.filter(t=>!t.down).length,mode==='wall'?0:13);
      }
      check(s);
      s.resize(350,660);
      check(s);
    }
  }
});
test('逐张摸空牌墙，无重复取牌、无丢牌',()=>{
  for(const mode of ['deal','wall']) {
    const s=table(mode);
    const seen=new Set();
    while(s.remaining) {
      const t=s.next;
      assert.ok(s.draw());
      assert.equal(s.held,t);
      assert.equal(t.down,false);
      assert.ok(!seen.has(t.id));seen.add(t.id);
      settle(s);assert.ok(s.arrived);s.release();settle(s);
    }
    assert.equal(s.draw(),false);check(s);
  }
});
test('四层叠放上限，顶层翻面，取走后露出下层',()=>{
  const s=table('practice'),[a,b,c,d,e]=s.tiles;
  for(const t of [b,c,d,e]) {
    assert.ok(s.grab(t.x,t.y));
    s.move(a.x,a.y);settle(s);s.release();settle(s);
  }
  assert.deepEqual(a.cell.pile.map(t=>t.id),[1,2,3,4]);
  assert.notEqual(e.cell,a.cell);
  assert.equal(s.grab(a.x,a.y,a),false);
  s.grab(d.x,d.y-d.z);assert.equal(s.held,d);
  s.flip();settle(s);assert.ok(d.down);
  s.move(s.cup.x,s.cup.y);s.release();settle(s);
  assert.equal(a.cell.pile.at(-1),c);check(s);
});
test('空中投掷继承线速度和角速度，翻转后落地滑停且不丢牌、不占多个桌位',()=>{
  for(const mode of ['practice','wall']) {
    const s=table(mode),t=mode==='wall'?s.next:s.tiles[2],remaining=s.remaining;
    assert.ok(s.grab(t.x,t.y,t));
    t.ar={rotation:[1,0,0,0,1,0,0,0,1],down:t.down,angular:{x:0,y:0,z:0}};
    settle(s);
    const start={x:t.x,y:t.y,z:t.z};
    s.release(false,{x:s.size*4,y:-s.size*2,z:s.size*5,angular:{x:7,y:1,z:3}});
    assert.equal(s.held,null);
    assert.equal(t.flight,true);
    assert.equal(t.cell,null);
    assert.equal(s.remaining,mode==='wall'?remaining-1:0);
    const angle=t.ar.rotation[1];
    s.step(1/60);
    assert.notEqual(t.ar.rotation[1],angle);
    assert.ok(Math.hypot(t.x-start.x,t.y-start.y)>0);
    let frames=0;
    while(t.flight && frames++<300) s.step(1/60);
    assert.ok(frames<300,'投掷应在一段时间内停止');
    assert.equal(t.flight,false);
    assert.ok(t.cell.pile.includes(t));
    assert.equal(t.cell.pile.filter(x=>x===t).length,1);
    assert.ok(Number.isFinite(t.x+t.y+t.z+t.angle));
    check(s);
  }
});

test('普通松手仍直接放回桌位，不误触投掷',()=>{
  const s=table('practice'),t=s.tiles[1],c=t.cell;
  s.grab(t.x,t.y,t);
  t.ar={rotation:[1,0,0,0,1,0,0,0,1],down:t.down,angular:{x:0,y:0,z:0}};
  s.release();
  assert.equal(t.flight,false);
  assert.equal(t.cell,c);
  assert.equal(t.ar,null);
  assert.equal(c.pile.at(-1),t);
  settle(s);
  check(s);
});

test('投影命中及骰盅防止重复触发，点数与结果一致',()=>{
  const s=table('catalog');
  s.setProjector(Q.projector(780,240,[{x:80,y:50},{x:630,y:10},{x:740,y:220},{x:10,y:240}]));
  check(s);
  for(let i=0;i<20;i++) {
    assert.ok(s.roll());assert.ok(!s.roll());
    for(let j=0;j<70;j++)s.step(1/60);
    assert.ok(s.cup.dice.every(n=>n>=1&&n<=6));
    assert.equal(s.cup.result,s.cup.dice[0]+s.cup.dice[1]);
  }
});
