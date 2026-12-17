(function () {
  'use strict';
  const Q = window.Q;
  const numbers = [...'一二三四五六七八九'];
  Q.names = ['', ...['万','筒','条'].flatMap(s => numbers.map(n => n+s)),
    '东风','南风','西风','北风','红中','发财','白板', ...'梅兰竹菊春夏秋冬'];
  const depth = .205, limit = 4;
  const distance = (a,b) => (a.x-b.x)**2 + (a.y-b.y)**2;
  function shuffle(list) {
    for (let i=list.length-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [list[i],list[j]] = [list[j],list[i]];
    }
    return list;
  }

  // 每张牌有独立序号。牌垛从下往上存放，动画期间也先预留落点。
  Q.createSandbox = function (sound = () => {}) {
    const tiles = [], cup = {dice:[1,4], time:0, result:0};
    let cells, cols, rows, size, projection, aspect=1, held=null, mode='deal';
    let source, target, offset, next, preview, wall=[], serial, bounds;
    function geometry(w,h,box) {
      const {left=0,right=w,top=0,bottom=h} = box || {};
      const width=right-left, height=bottom-top;
      const options = mode==='catalog' ? [[12,5],[9,7],[7,9],[6,11]] :
        mode==='practice' ? [[5,4],[7,3]] : [[30,7],[24,9],[19,12],[15,17],[14,21]];
      const scale = ([x,y]) => Math.min(width/(x+.3),height/(y*1.62+.62));
      [cols,rows] = options.sort((a,b)=>scale(b)-scale(a))[0];
      size = Math.max(1,scale([cols,rows]));
      const dx = Math.min(1.17*size,width/(cols+.15));
      const dy = Math.min(1.86*size,height/(rows+.38));
      cup.x = (left+right)/2;
      cup.y = (top+bottom)/2 + size*.16;
      cup.r = Math.min(size*(mode==='practice' ? .78 : mode==='catalog' ? 1.13 : 1.55),height*.153);
      cells=[];
      for (let j=0;j<rows;j++) for (let i=0;i<cols;i++) {
        const x=cup.x+(i-(cols-1)/2)*dx, y=cup.y+(j-(rows-1)/2)*dy;
        const gap=Math.hypot(Math.max(0,Math.abs(x-cup.x)-.51*size),
          Math.max(0,Math.abs(y-cup.y)-.84*size));
        if (gap>cup.r) cells.push({i,j,x,y,pile:[],edge:Math.min(i,j,cols-1-i,rows-1-j)});
      }
      bounds={minX:Math.min(...cells.map(c=>c.x))-size*.4,
        maxX:Math.max(...cells.map(c=>c.x))+size*.4,
        minY:Math.min(...cells.map(c=>c.y))-size*.6,
        maxY:Math.max(...cells.map(c=>c.y))+size*.6};
    }
    function nearest(list,p,accept) {
      let answer=null, best=Infinity;
      for(const c of list) {
        const d=distance(c,p);
        if(d<best && accept(c)) { best=d; answer=c; }
      }
      return answer;
    }
    function seat(t,c,instant) {
      t.cell=c;
      t.level=c.pile.length;
      c.pile.push(t);
      t.x=c.x; t.y=c.y;
      t.floor=t.level*size*depth;
      t.z=instant ? t.floor : Math.max(t.z,t.floor+.24*size);
      t.vx=t.vy=t.vz=0;
      t.flight=t.grounded=false;
      t.ar=null;
      t.flightTime=t.bounces=0;
    }
    function add(c,face,down,inWall=false) {
      const t={id:++serial, face,down,angle:0,turn:0,inWall};
      tiles.push(t);
      seat(t,c,true);
      return t;
    }
    function reset(w,h,layout='deal',box) {
      mode=layout;
      held=preview=next=null;
      wall=[]; tiles.length=serial=0;
      cup.result=cup.time=0;
      geometry(w,h,box);
      const deck=Array.from({length:42},(_,i)=>i+1);
      if(mode==='catalog'||mode==='practice') {
        const amount=mode==='practice'?5:42;
        // 对称地从上、下边向中间摆，牌面按行阅读。
        const chosen=cells.slice().sort((a,b)=>Math.abs(b.j-(rows-1)/2)-Math.abs(a.j-(rows-1)/2)
          || Math.abs(a.i-(cols-1)/2)-Math.abs(b.i-(cols-1)/2)).slice(0,amount);
        if(mode==='practice') chosen.splice(0,amount,...cells.filter(c=>c.j===rows-1)
          .sort((a,b)=>Math.abs(a.i-(cols-1)/2)-Math.abs(b.i-(cols-1)/2)).slice(0,amount));
        chosen.sort((a,b)=>a.j-b.j||a.i-b.i).forEach((c,i)=>add(c,deck[i],false));
        return;
      }
      for(let i=0;i<3;i++) deck.push(...deck.slice(0,34));
      shuffle(deck);
      // 四家轮流取四张，三轮后各取一张。花牌也保留在手，供自由摆放。
      if(mode==='deal') {
        const places=[];
        for(const row of [rows-1,0]) {
          const start=Math.floor((cols-13)/2);
          places.push(cells.filter(c=>c.j===row && c.i>=start && c.i<start+13));
        }
        for(const sign of [-1,1]) {
          places.push(cells.filter(c=>c.j>0 && c.j<rows-1)
            .sort((a,b)=>sign*(b.i-a.i)||a.j-b.j).slice(0,13));
        }
        for(let round=0;round<4;round++) {
          for(const side of [0,2,1,3]) for(let k=0;k<(round===3?1:4);k++) {
            add(places[side][round*4+k],deck.pop(),side!==0);
          }
        }
      }
      // 适配长方形手机屏幕，沿空位的外圈顺时针码双层墙。
      const empty=cells.filter(c=>!c.pile.length);
      const angle=c=>Math.atan2(c.y-cup.y,c.x-cup.x);
      for(const c of empty.sort((a,b)=>a.edge-b.edge||angle(a)-angle(b))) {
        if(!deck.length) break;
        const bottom=add(c,deck.pop(),true,true);
        wall.push(add(c,deck.pop(),true,true),bottom);
      }
      markNext();
    }
    function resize(w,h,box) {
      if(!cells) return reset(w,h,mode,box);
      release();
      for(const t of tiles) if(t.flight) {
        const c=nearest(cells,t,c=>c.pile.length<limit) || nearest(cells,t,()=>true);
        seat(t,c,true);
      }
      const old=cells, nx=cols, ny=rows;
      geometry(w,h,box);
      for(const c of old) if(c.pile.length) {
        const i=Math.round(c.i*(cols-1)/(nx-1)), j=Math.round(c.j*(rows-1)/(ny-1));
        const available=cells.filter(s=>!s.pile.length);
        const cost=s=>(s.i-i)**2+(s.j-j)**2;
        const cell=available.reduce((a,b)=>cost(a)<=cost(b)?a:b);
        for(const t of c.pile) seat(t,cell,true);
      }
      markNext();
    }
    function markNext() {
      next=wall.find(t=>t.inWall && t.cell && t.cell.pile.at(-1)===t) || null;
    }
    function hitTest(x,y,touch=true) {
      const pt=projection?projection.map(x,y):{x,y};
      let best=Infinity, hit=null;
      function consider(t) {
        const p=Q.tilePose(t,size,projection,aspect);
        const dx=pt.x-p.x,dy=pt.y-p.y+p.z, det=p.a*p.d-p.b*p.c;
        const u=(p.d*dx-p.c*dy)/det, v=(p.a*dy-p.b*dx)/det;
        const cost=u*u+v*v*.66;
        const pad=touch?.22:.09;
        if(Math.abs(u)<=.50+pad && v>=-.725-pad && v<=.725+pad+t.level*depth && cost<best) {
          hit=t; best=cost;
        }
      }
      for(const c of cells) if(c.pile.length) consider(c.pile.at(-1));
      if(held) consider(held);
      return hit;
    }
    function grab(x,y,t=hitTest(x,y)) {
      if(held||!t||t.cell.pile.at(-1)!==t) return false;
      source=t.cell; held=source.pile.pop();
      target={x:t.x,y:t.y}; offset={x:t.x-x,y:t.y-y};
      preview=source; t.vz=0;
      sound('grab');
      return true;
    }
    function move(x,y) {
      if(!held||!Number.isFinite(x+y)) return;
      target={x:x+offset.x,y:y+offset.y};
      preview=nearest(cells,target,c=>c.pile.length<limit);
      const bound=size*.52;
      target.x=preview.x+Math.max(-bound,Math.min(bound,target.x-preview.x));
      target.y=preview.y+Math.max(-bound,Math.min(bound,target.y-preview.y));
    }
    function release(cancel=false,motion=null) {
      if(!held) return;
      const c=cancel?source:preview;
      if(c!==source) held.inWall=false;
      const speed=motion&&Number.isFinite(motion.x+motion.y+motion.z)?Math.hypot(motion.x,motion.y):0;
      if(!cancel && motion && speed>0 && held.ar) {
        const t=held;
        t.inWall=false;
        t.ar.down=t.down;
        t.cell=null; t.level=t.floor=0;
        t.flight=true; t.grounded=false;
        t.flightTime=t.bounces=0;
        // 上限收紧，避免牌像弹丸一样飞出去。
        const cap=size*9;
        const planar=Math.hypot(motion.x,motion.y);
        const k=planar>cap?cap/planar:1;
        t.vx=motion.x*k; t.vy=motion.y*k;
        t.vz=Math.max(-size*2,Math.min(size*8,Number.isFinite(motion.z)?motion.z:0));
        const a=motion.angular||{x:0,y:0,z:0};
        const spin=Math.hypot(a.x,a.y,a.z), maxSpin=14, g=spin>maxSpin?maxSpin/spin:1;
        t.ar.angular={x:a.x*g,y:a.y*g,z:a.z*g};
        t.slideSpin=0;
        held=preview=null;
        markNext();
        return;
      }
      seat(held,c,false);
      sound(held.level?'hit':'drop');
      held=preview=null;
      markNext();
    }
    // 真牌落在毡面上阻尼很大：短促滑行后躺平，不会滑好几秒，也不会吸附瞬移。
    const gravity=26, groundDamping=9, spinDamping=2.8;
    function flightStep(t,dt) {
      t.flightTime+=dt;
      const targetCell=()=>nearest(cells,t,c=>c.pile.length<limit) || nearest(cells,t,()=>true);
      if(![t.x,t.y,t.z,t.vx,t.vy,t.vz].every(Number.isFinite)) { seat(t,targetCell(),true); return true; }
      if(!t.grounded) {
        if(t.ar) {
          const decay=Math.exp(-spinDamping*dt);
          t.ar.angular={x:t.ar.angular.x*decay,y:t.ar.angular.y*decay,z:t.ar.angular.z*decay};
          t.ar.rotation=Q.frames.rotate(t.ar.rotation,t.ar.angular,dt);
        }
        t.x+=t.vx*dt; t.y+=t.vy*dt; t.z+=t.vz*dt;
        t.vz-=gravity*size*dt;
        const c=targetCell(), floor=c.pile.length*size*depth;
        if(t.z<=floor && t.vz<0) {
          const impact=-t.vz;
          t.z=floor;
          // 只有砸得很重才回弹一次，幅度也小。
          if(impact>size*7 && t.bounces<1) {
            t.vz=impact*.16; t.bounces++;
            t.vx*=.55; t.vy*=.55;
            if(t.ar) for(const k of ['x','y','z']) t.ar.angular[k]*=.5;
            sound('hit');
          } else {
            if(t.ar) {
              // 落地时按牌面左右方向对齐到直角，麻将牌不会歪着停在桌上。
              const heading=Math.atan2(t.ar.rotation[1],t.ar.rotation[0]);
              const quarter=Math.round(heading/(Math.PI/2));
              if(Number.isFinite(quarter)) t.angle=quarter*Math.PI/2;
              if(t.ar.rotation[8]<0) t.down=!t.down;
              t.ar=null;
            }
            t.slideSpin=0;
            t.grounded=true; t.vz=0;
            sound(c.pile.length?'hit':'drop');
          }
        }
      } else {
        const damping=Math.exp(-groundDamping*dt);
        t.vx*=damping; t.vy*=damping;
        t.x+=t.vx*dt; t.y+=t.vy*dt;
        const c=targetCell();
        t.floor=c.pile.length*size*depth; t.z=t.floor;
        const speed=Math.hypot(t.vx,t.vy);
        const gap=Math.hypot(c.x-t.x,c.y-t.y);
        // 速度降下来后缓缓靠向最近的空位，取代原来的瞬移归位。
        if(speed<size*1.2) {
          const k=1-Math.exp(-9*dt);
          t.x+=(c.x-t.x)*k; t.y+=(c.y-t.y)*k;
        }
        if((speed<size*.08 && gap<size*.3) || t.flightTime>1.6) { seat(t,c,true); return true; }
      }
      // 飞出操作区域时折返，避免牌永久离开可玩区域。
      if(t.x<bounds.minX || t.x>bounds.maxX) {
        t.x=Math.max(bounds.minX,Math.min(bounds.maxX,t.x));t.vx*=-.35;
      }
      if(t.y<bounds.minY || t.y>bounds.maxY) {
        t.y=Math.max(bounds.minY,Math.min(bounds.maxY,t.y));t.vy*=-.35;
      }
      return true;
    }
    function flip(t=held) {
      if(!t || t.turn>0 || (t!==held && t.cell.pile.at(-1)!==t)) return false;
      t.down=!t.down; t.turn=1;
      sound('grab');
      return true;
    }
    function draw() {
      if(held||!next) return false;
      const t=next;
      const c=cells.find(c=>c.j===rows-1&&!c.pile.length&&c.i>cols/2)
        || nearest(cells,{x:cup.x,y:cup.y+rows*size},s=>!s.pile.length);
      if(!c) return false;
      grab(t.x,t.y,t);
      if(t.down) flip(t);
      move(c.x,c.y);
      return true;
    }
    function roll() {
      if(cup.time>0 || held) return false;
      cup.time=1.05; cup.result=0;
      cup.dice=[1+Math.floor(Math.random()*6),1+Math.floor(Math.random()*6)];
      sound('hit');
      return true;
    }
    function step(dt) {
      dt=Math.min(dt,1/15);
      if(!(dt>0)) return false;
      let changed=false;
      if(cup.time>0) {
        const prev=cup.time;
        cup.time=Math.max(0,cup.time-dt);
        if(Math.floor(prev*10)!==Math.floor(cup.time*10)) sound('hit');
        if(!cup.time) cup.result=cup.dice[0]+cup.dice[1];
        changed=true;
      }
      for(const t of tiles) {
        if(t.turn>0) { t.turn=Math.max(0,t.turn-dt/.32); changed=true; }
        if(t.flight) { flightStep(t,dt); changed=true; continue; }
        // 兜底：既不在飞行又没被拿住的牌不该保留三维姿态，否则会歪着卡在画面里。
        if(t.ar && t!==held) {
          seat(t,nearest(cells,t,()=>true),true);
          changed=true;
          continue;
        }
        if(t===held) {
          const gain=1-Math.exp(-36*dt);
          const z=size*(depth*(limit-1)+.34);
          for(const [k,v] of [['x',target.x],['y',target.y],['z',z]]) {
            if(t[k]===v) continue;
            t[k]=Math.abs(v-t[k])<.02?v:t[k]+(v-t[k])*gain;
            changed=true;
          }
        } else if(t.z>t.floor) {
          t.vz-=36*size*dt;
          t.z=Math.max(t.floor,t.z+t.vz*dt);
          if(t.z===t.floor) { t.vz=0; sound(t.level?'hit':'drop'); }
          changed=true;
        }
      }
      return changed;
    }
    return {tiles,cup,reset,resize,hitTest,grab,move,release,flip,roll,draw,step,
      setProjector(p,a=1){projection=p;aspect=a;},
      overCup(x,y){return Math.hypot(x-cup.x,y-cup.y)<=cup.r*1.12;},
      get held(){return held;}, get size(){return size;}, get mode(){return mode;},
      get next(){return next;}, get preview(){return preview;},
      get remaining(){return wall.filter(t=>t.inWall).length;},
      get arrived(){return held && distance(held,target)<.5;}
    };
  };
})();
