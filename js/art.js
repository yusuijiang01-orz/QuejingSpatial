(function () {
  'use strict';
  const Q = window.Q = window.Q || {};
  const TAU = Math.PI * 2;
  const clamp = t => Math.max(0, Math.min(1, t));

  function surface(w, h) {
    const el = document.createElement('canvas');
    el.width = Math.ceil(w);
    el.height = Math.ceil(h);
    return el;
  }

  function randomSource(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function pixelScale(ctx) {
    const m = ctx.getTransform();
    return Math.max(1, Math.hypot(m.a, m.b), Math.hypot(m.c, m.d));
  }

  function gradient(g, stops) {
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  }

  function round(ctx, x, y, w, h, r) {
    r = Math.min(w / 2, h / 2, r);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function circle(ctx, r, x = 0, y = 0) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
  }

  function line(ctx, points) {
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.stroke();
  }

  // 方形周期噪声，保证放大、旋转屏幕以后绒面的接缝不露出来。
  function noiseField(n, rng) {
    const v = Float32Array.from({ length: n * n }, () => rng() - .5);
    return (x, y) => {
      const i = Math.floor(x), j = Math.floor(y);
      let u = x - i, t = y - j;
      u *= u * (3 - 2 * u);
      t *= t * (3 - 2 * t);
      const a = i & (n - 1), b = (i + 1) & (n - 1);
      const k = (j & (n - 1)) * n, l = ((j + 1) & (n - 1)) * n;
      return (v[k+a] * (1-u) + v[k+b] * u) * (1-t)
           + (v[l+a] * (1-u) + v[l+b] * u) * t;
    };
  }

  function feltGrain(n) {
    const rng = randomSource(530), noise = noiseField(128, rng);
    const canvas = surface(n, n), c = canvas.getContext('2d');
    const img = c.createImageData(n, n), data = img.data;
    for (let y = 0, i = 0; y < n; ++y) {
      for (let x = 0; x < n; ++x, i += 4) {
        const u = x * 128 / n, v = y * 128 / n;
        const nap = noise(u + v, v) * 19 + noise(u, 2*v - u) * 15;
        const grain = (rng() + rng() + rng() - 1.5) * 42;
        const s = 128 + grain + nap + 3 * Math.cos((u-v)*TAU);
        data[i] = data[i+1] = data[i+2] = s;
        data[i+3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
    c.lineWidth = n / 1050;
    for (let i = 0; i < n * n / 7; i++) {
      const x = rng()*n, y = rng()*n, a = rng()*3 - 1.2, r = (1+rng()*5)*n/800;
      c.strokeStyle = rng() < .47 ? 'rgba(244,255,247,.32)' : 'rgba(6,20,10,.28)';
      line(c, [x, y, x + Math.cos(a)*r, y + Math.sin(a)*r]);
    }
    return canvas;
  }

  function cloth(ctx, w, h, grain) {
    const s = Math.min(w, h);
    ctx.save();
    ctx.scale(w, h);
    function wash(g, stops) {
      ctx.fillStyle = gradient(g, stops);
      ctx.fillRect(0, 0, 1, 1);
    }
    wash(ctx.createLinearGradient(.15, 0, .72, 1), [
      [0,'#085040'], [.28,'#106551'], [.54,'#0c614f'], [1,'#063d34']
    ]);
    wash(ctx.createRadialGradient(.33,.34,0,.36,.39,.69), [
      [0,'rgba(114,211,163,.23)'], [.46,'rgba(46,162,128,.10)'],
      [.78,'rgba(0,26,24,.17)'], [1,'rgba(0,15,17,.62)']
    ]);
    wash(ctx.createLinearGradient(.08,1,.79,0), [
      [0,'#01212455'], [.26,'#0e695211'], [.42,'#69ad810e'],
      [.59,'#103f3709'], [.78,'#6ec79d0c'], [1,'#01252944']
    ]);
    ctx.restore();
    compass(ctx,w,h,s);
    ctx.save();
    ctx.globalCompositeOperation = 'overlay';
    ctx.globalAlpha = .47;
    const scale = Math.min(440, Math.max(s*.51, 230)) / grain.width;
    ctx.scale(scale, scale);
    ctx.fillStyle = ctx.createPattern(grain, 'repeat');
    ctx.fillRect(0, 0, w / scale, h / scale);
    ctx.restore();
  }

  // 丝印随呢面一起着色。中央留白给手牌，方位按麻将座次逆时针排列。
  function compass(c,w,h,s) {
    c.save();
    c.translate(w/2, h*.49);
    const radius = Math.min(.283*h,.35*w);
    c.scale(radius,radius*.925);
    c.strokeStyle = c.fillStyle = '#e5c889';
    c.globalAlpha = .28;
    for (const [r,d] of [[1,.005],[.984,.0025],[.923,.003],[.79,.003],[.768,.008],[.745,.002],[.425,.004]]) {
      c.lineWidth = d;
      circle(c,r);
      c.stroke();
    }
    for (let j=0;j<96;j++) {
      c.lineWidth = j%4 ? .003 : .006;
      line(c,[0,-.977,0,j%4 ? -.955 : -.932]);
      c.rotate(TAU/96);
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (const ch of ['西','北','东','南']) {
      c.save();
      c.translate(0,-.858);
      c.scale(.001,.001);
      c.font = 'bold 105px KaiTi, STKaiti, "Songti SC", SimSun, serif';
      c.fillText(ch,0,2);
      c.restore();
      c.save();
      c.rotate(TAU/8);
      c.lineWidth = .004;
      line(c,[-.049,-.856,0,-.906,.049,-.856,0,-.806,-.049,-.856]);
      line(c,[0,-.892,.022,-.856,0,-.82,-.022,-.856,0,-.892]);
      c.restore();
      c.rotate(TAU/4);
    }
    c.lineWidth = .009;
    for(let i=0; i<32; i++) {
      if (i%4) line(c,[-.085,-.894,.054,-.894,.054,-.83,-.026,-.83,-.026,-.862,.02,-.862]);
      c.rotate(TAU/32);
    }
    c.globalAlpha = .135;
    c.lineWidth = .004;
    for (let j=0;j<16;j++) {
      c.beginPath();
      c.moveTo(0,-.715);
      c.bezierCurveTo(.034,-.64,.175,-.58,0,-.425);
      c.bezierCurveTo(-.175,-.58,-.034,-.64,0,-.715);
      c.stroke();
      c.rotate(TAU/16);
    }
    c.restore();

    c.save();
    c.strokeStyle = '#e6c582';
    c.globalAlpha = .38;
    c.lineWidth = Math.max(.65,s*.0012);
    for (const dx of [1,-1]) for (const dy of [1,-1]) {
      c.save();
      c.translate(dx===1 ? .073*s : w-.073*s, dy===1 ? h*.221 : h*.779);
      c.scale(dx, dy);
      const a = .018*s;
      line(c,[.085*w,0,0,0,0,.239*h]);
      line(c,[.057*w,a*.34,a*.34,a*.34,a*.34,3*a,2*a,3*a,2*a,2*a,1.2*a,2*a,1.2*a,2.5*a]);
      line(c,[a*.34,.18*h,a*.34,3.6*a,3.6*a,3.6*a,3.6*a,.34*a]);
      line(c,[3*a,3.6*a,3*a,1.12*a,1.1*a,1.12*a,1.1*a,1.6*a]);
      line(c,[0,.247*h,a*.37,.26*h,0,.269*h,-a*.37,.26*h,0,.247*h]);
      c.restore();
    }
    c.restore();
  }

  function walnut() {
    const rng = randomSource(835), noise = noiseField(128,rng);
    const w = 2048, h = 96;
    const wood = surface(w,h), c = wood.getContext('2d');
    const img = c.createImageData(w,h), data = img.data;
    for (let y=0,i=0; y<h; y++) {
      for(let x=0; x<w; x++,i+=4) {
        const u = x/110, v = y/20;
        const t = y + noise(u*.42,v*.32)*19 + noise(u,v)*4 + Math.sin(x*.009)*3;
        const pore = noise(9*u,t*1.4);
        const a = Math.sin(t*1.7+noise(2*u,v)*5);
        const b = 30*noise(u,t*.24)+28*noise(2*u,t*.73)-26*Math.pow(.5+.5*a,6)
                + 28*pore + (rng()-.5)*16 + 15*noise(u*.38,v*.22);
        data[i] = 103+b;
        data[i+1] = 44+.59*b;
        data[i+2] = 26+.36*b;
        data[i+3] = 255;
      }
    }
    c.putImageData(img,0,0);
    return wood;
  }

  function corner(c, size) {
    c.save();
    c.scale(size, size);
    c.beginPath();
    c.moveTo(0,0);
    c.lineTo(2.52,0);
    c.lineTo(2.52,.18);
    c.bezierCurveTo(2.21,.24,2.53,.59,2.16,.59);
    c.lineTo(1.78,.59);
    c.quadraticCurveTo(1.49,.58,1.34,.86);
    c.quadraticCurveTo(.92,.86,.86,1.34);
    c.quadraticCurveTo(.58,1.49,.59,1.78);
    c.lineTo(.59,2.16);
    c.bezierCurveTo(.59,2.53,.24,2.21,.18,2.52);
    c.lineTo(0,2.52);
    c.closePath();
    c.fillStyle = gradient(c.createLinearGradient(.23,0,1.57,1.85),[
      [0,'#54351d'], [.14,'#b08248'], [.3,'#76512c'], [.48,'#b89357'],
      [.6,'#76512a'], [.77,'#a88049'], [.95,'#634022']
    ]);
    c.lineWidth=.12;
    c.strokeStyle='#240b04';
    c.stroke();
    c.fill();
    c.strokeStyle='#f4d495';
    c.lineWidth=.026;
    c.stroke();
    c.strokeStyle='#533116';
    c.lineWidth=.047;
    for(let k=0;k<2;k++) {
      line(c,[.17,2.23,.17,.17,2.23,.17]);
      line(c,[.66,.81,.43,1.28,.43,1.69,.31,1.69,.31,1.05,.47,.88]);
      c.transform(0,1,1,0,0,0);
    }
    for(const [x,y,r] of [[.515,.515,.194],[2.04,.35,.09],[.35,2.04,.09]]) {
      circle(c,r,x,y);
      c.fillStyle=gradient(c.createRadialGradient(x-.35*r,y-.5*r,0,x,y,r),[
        [0,'#fff2bf'], [.3,'#deb671'], [.75,'#896239'], [1,'#4c2e17']
      ]);
      c.stroke();
      c.fill();
    }
    c.restore();
  }

  function frame(c, w, h, wood) {
    const b = Math.min(w,h)*.036;
    c.save();
    // 内沿投下的近场阴影，按桌沿的圆角等距展开。
    const count = Math.ceil(2*b);
    for(let i=count;i>0;i--) {
      const t = i/count, d = b*(1+1.55*t);
      round(c,d,d,w-2*d,h-2*d,b*(.94+t));
      c.lineWidth = 3.2*b/count;
      c.strokeStyle = 'rgba(2,8,5,'+(.62*Math.exp(-5.7*t))+')';
      c.stroke();
    }
    c.beginPath();
    c.rect(0,0,w,h);
    const rail = (x,y,d,length,n) => {
      c.save();
      c.translate(x,y);
      c.rotate(d);
      c.beginPath();
      c.moveTo(-1,-1);
      c.lineTo(length+1,-1);
      c.lineTo(length-b+1,b);
      c.lineTo(b-1,b);
      c.closePath();
      c.clip();
      c.drawImage(wood,n*100,0,wood.width-420,wood.height,0,0,length,b);
      c.fillStyle=gradient(c.createLinearGradient(0,0,0,b),[
        [0,'#110200cb'],[.06,'#b05c3433'],[.1,'#ffca8e66'],[.16,'#ffe9c513'],
        [.38,'#16040224'],[.63,'#06000045'],[.70,'#ffba7738'],
        [.74,'#fff6d853'],[.79,'#18070446'],[.9,'#130401ab'],[1,'#090301ec']
      ]);
      c.fillRect(0,0,length,b);
      c.fillStyle=gradient(c.createLinearGradient(0,0,length,0),[
        [0,'#19040085'],[.25,'#fdad7133'],[.5,'#35100311'],[.82,'#ffc89311'],[1,'#19040075']
      ]);
      c.fillRect(0,0,length,b);
      c.restore();
    };
    rail(0,0,0,w,0);
    rail(w,0,TAU/4,h,1);
    rail(w,h,TAU/2,w,2);
    rail(0,h,-TAU/4,h,3);
    const metal = gradient(c.createLinearGradient(0,0,w,h),[
      [0,'#a37134'],[.21,'#ffe0a0'],[.42,'#93622d'],[.63,'#e2b879'],[.73,'#976339'],[.93,'#efd696'],[1,'#905d29']
    ]);
    for (const [p,width,color] of [[1,.14,'#180c06'],[.56,.12,'#2e1108'],[.54,.054,metal],[.33,.023,metal],[.856,.035,metal]]) {
      const d=b*p;
      round(c,d,d,w-2*d,h-2*d,.73*b);
      c.lineWidth = b*width;
      c.strokeStyle = color;
      c.stroke();
    }
    for(let i=0;i<4;i++) {
      c.save();
      c.translate(i===1||i===2?w:0,i>1?h:0);
      c.rotate(i*TAU/4);
      corner(c,b);
      c.restore();
    }
    c.restore();
  }

  // 筒子先按原色绘制，其透明度同时是凹刻的深度图。
  const blue = [21,63,143], jade = [0,121,82], red = [194,26,33];
  function enamel(c, rgb) {
    const [r,g,b] = rgb;
    c.fillStyle = c.strokeStyle = 'rgb('+r+','+g+','+b+')';
  }

  function ring(c,r,d) {
    circle(c,r);
    c.lineWidth=d;
    c.stroke();
  }

  function petals(c, count, inner, outer, width, hole) {
    for(let i=0;i<count;i++) {
      const a = (outer-inner)*.4;
      c.beginPath();
      c.moveTo(0,-inner);
      c.bezierCurveTo(width,-inner-a,width*.85,-outer,0,-outer);
      c.bezierCurveTo(-width*.85,-outer,-width,-inner-a,0,-inner);
      c.fill();
      if (hole) {
        c.save();
        c.globalCompositeOperation='destination-out';
        c.lineCap = 'round';
        c.lineWidth = width*.23;
        line(c,[0,-inner-a,0,-outer+a*.65]);
        c.restore();
      }
      c.rotate(TAU/count);
    }
  }

  function bigDot(c) {
    c.save();
    c.scale(.423,.423);
    enamel(c,jade);
    ring(c,.968,.061);
    ring(c,.899,.022);
    for(let i=0;i<24;i++) {
      c.beginPath();
      c.arc(0,0,.863,-.114,.114);
      c.arc(0,0,.755,.082,-.082,true);
      c.closePath();
      c.fill();
      c.rotate(TAU/24);
    }
    ring(c,.716,.031);
    enamel(c,blue);
    petals(c,12,.356,.681,.117,true);
    for (let i=0;i<12;i++) {
      c.rotate(TAU/24);
      circle(c,.039,0,-.628);
      c.fill();
      c.rotate(TAU/24);
    }
    enamel(c,red);
    ring(c,.342,.043);
    petals(c,8,.073,.296,.084,false);
    circle(c,.055);
    c.fill();
    c.restore();
  }

  function dot(c,x,y,r,color) {
    c.save();
    c.translate(x,y);
    c.scale(r,r);
    enamel(c,color);
    ring(c,.924,.148);
    ring(c,.726,.086);
    for(let k=0;k<8;k++) {
      c.beginPath();
      c.arc(0,0,.628,-.32,.32);
      c.arc(0,0,.434,.28,-.28,true);
      c.closePath();
      c.fill();
      c.rotate(TAU/8);
    }
    circle(c,.353);
    c.fill();
    c.globalCompositeOperation = 'destination-out';
    circle(c,.131);
    c.fill();
    c.restore();
  }

  function design(c,id) {
    if(id===0) {
      round(c,-.486,-.601,.972,1.202,.098);
      c.fillStyle=gradient(c.createLinearGradient(-.44,-.6,.38,.6),[
        [0,'#92ebc4'],[.08,'#3fb699'],[.41,'#088669'],[.87,'#00614d'],[1,'#094235']]);
      c.fill();
      for(const [r,color] of [[.047,'#024737'],[.061,'#95ead082'],[.104,'#acf2c248']]) {
        round(c,r-.5,r-.615,1-2*r,1.23-2*r,.066);
        c.strokeStyle=color;c.lineWidth=.013;c.stroke();
      }
      c.strokeStyle='#b1ffd851'; c.lineWidth=.015;
      for(let k=0;k<8;k++) {
        c.rotate(Math.PI/4); c.beginPath(); c.ellipse(0,.119,.066,.155,0,0,TAU); c.stroke();
      }
      return;
    }
    // 牌 id 与龙岩规则一致：1-9 万、10-18 筒、19-27 条。
    if(id===19) {
      // 一条的孔雀尾羽与颈部。
      for(let i=-3;i<=3;i++) {
        c.save(); c.translate(0,.19); c.rotate(i*.32);
        c.fillStyle=i%2?'#007b54':'#17598b';
        c.beginPath(); c.ellipse(0,-.298,.082,.32,0,0,TAU); c.fill();
        c.fillStyle='#f8d775'; circle(c,.047,0,-.508); c.fill();
        c.fillStyle='#862735'; circle(c,.026,0,-.508); c.fill(); c.restore();
      }
      c.fillStyle='#144687'; c.beginPath(); c.ellipse(0,.255,.146,.235,-.32,0,TAU); c.fill();
      c.strokeStyle='#fff3c6'; c.lineWidth=.12; c.beginPath();
      c.moveTo(-.04,.26); c.bezierCurveTo(-.17,.1,.17,.03,.067,-.16); c.stroke();
      c.strokeStyle='#ad1521'; c.lineWidth=.084;c.stroke();circle(c,.083,.05,-.15);c.fill();
      return;
    }
    if((id>=15 && id<=18) || (id>=20 && id<=27)) {
      const n=id>18?id-18:id-9;
      const rows=[[],[],[1,1],[1,2],[2,2],[2,1,2],[2,2,2],[1,3,3],[2,2,2,2],[3,3,3]][n];
      rows.forEach((count,j)=>{
        for(let k=0;k<count;k++){
          const x=(k-(count-1)/2)*(count===3?.277:.39);
          const y=(j-(rows.length-1)/2)*1.057/rows.length;
          const ink=(n===7&&!j)||(n===5&&j===1)||(n===9&&j===1)?red:
            (n===6&&!j)||(n===8&&j%3===0)||(n===9&&!j)?blue:jade;
          if(id<19) dot(c,x,y,n===6?.159:n===8?.121:.129,ink);
          else {
            c.save(); c.translate(x,y);
            if(n===8) c.rotate((j%2?1:-1)*(k?1:-1)*.41);
            c.scale(.31, .87/rows.length);
            enamel(c,ink);
            round(c,-.165,-.5,.33,1,.12);c.fill();
            for(const y of [-.43,0,.43]) {round(c,-.244,y-.07,.488,.14,.06);c.fill();}
            c.fillStyle='#ffffff99';c.fillRect(-.10,-.36,.06,.72); c.restore();
          }
        }
      });
      return;
    }
    function glyph(char,y,sz,ink) {
      c.font='bold '+sz+'px "Kaiti SC","KaiTi","Songti SC","SimSun",serif';
      c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.fillText(char,0,y,.82);
    }
    if(id>=1 && id<=9) {
      glyph('一二三四五六七八九'[id-1],-.266,.53,'#122b52');
      glyph('萬',.264,.56,'#bb171e');
    } else if(id>=28 && id<=33) {
      glyph('東南西北中發'[id-28],.015,.85,id===32?'#c91422':id===33?'#00764a':'#132a49');
    } else if(id===34) {
      for(const inset of [0,.068]) {
        round(c,-.33+inset,-.465+inset,.66-2*inset,.93-2*inset,.032);
        c.strokeStyle='#173f92'; c.lineWidth=inset?.021:.063;c.stroke();
      }
    } else if(id>=35) {
      glyph(Q.names[id],.218,.55,id<39?'#ae1a31':'#173e78');
      c.translate(0,-.266);
      for(let i=0;i<6;i++) {
        c.rotate(TAU/6); c.fillStyle=['#c0313b','#00754b','#ba6115','#18498d'][id%4];
        c.beginPath(); c.ellipse(0,.13,.062,.1,0,0,TAU); c.fill();
      }
      c.fillStyle='#b88a18';circle(c,.05);c.fill();
    }
    if(id===10) bigDot(c);
    if(id===11) {
      dot(c,0,-.264,.226,jade);
      dot(c,0,.264,.226,blue);
    }
    if(id===12) {
      dot(c,-.219,-.326,.182,blue);
      dot(c,0,0,.182,red);
      dot(c,.219,.326,.182,jade);
    }
    if(id===13||id===14) {
      const r=id===13?.19:.179, y=id===13?.276:.321;
      for(const x of [-.218,.218]) {
        dot(c,x,-y,r,blue);
        dot(c,x,y,r,id===13?jade:blue);
      }
      if(id===14) dot(c,0,0,.181,red);
    }
  }

  // 单位为牌宽。圆角矩形沿纵向挤出 .22，逐像素求圆角、倒角与侧壁的法线。
  function porcelain(c,n,h) {
    const img=c.createImageData(n,h), data=img.data;
    const rng=randomSource(128);
    const radius=.104, flat=.5-radius, rim=.045;
    for (let j=0,i=0;j<h;j++) {
      const y=(j+.5-h/2)/n+.11;
      const dy=Math.abs(y)-(.615-radius);
      for(let k=0;k<n;k++,i+=4) {
        const x=(k+.5)/n-.5;
        const dx=Math.abs(x)-flat;
        const u=Math.max(dx,0), v=Math.max(dy,0);
        const len=Math.sqrt(u*u+v*v);
        const dist=len+Math.min(Math.max(dx,dy),0)-radius;
        const foot=.615-radius+Math.sqrt(Math.max(0,radius*radius-u*u));
        const under=foot+.22-y;
        const edge=y<0?dist:Math.max(-under,Math.abs(x)-.5);
        const alpha=clamp(.5-edge*n);
        if(!alpha) continue;
        let r,g,b;
        const speckle=(rng()+rng()-1)*2.4;
        if (dist<=0 || y<0) {
          const bevel=clamp(1+dist/rim);
          // 正面有极轻微的弧度，边缘的条形高光模拟柔光箱反射。
          const nx=(len?u/len:0)*bevel*Math.sign(x);
          const ny=(len?v/len:0)*bevel*Math.sign(y);
          const nz=Math.sqrt(Math.max(0,1-bevel*bevel));
          const key=-.48*nx-.69*ny+.55*nz;
          const light= -x*7-y*12-11*(x*x+y*y)+speckle;
          const sheen=13*Math.exp(-38*(x+.23+.48*y)**2);
          const gloss=46*Math.exp(-72*(bevel-.43)**2)*clamp(.3+key)
                     +30*Math.exp(-150*(bevel-.76)**2)*clamp(.6+nx-ny)
                     +13*Math.exp(-300*(bevel-.26)**2);
          const shade=Math.min(0,key-.55)*41 - 13*(1-nz) - 3*bevel;
          const warm=light+shade+gloss;
          r=247+warm*.83+sheen*.65;
          g=241+warm*.91+sheen*.82;
          b=222+warm+sheen-6*bevel;
        } else {
          const side=Math.min(1,u/radius);
          const d=y-foot;
          const roll=Math.sqrt(Math.max(0,1-side*side));
          const strip=Math.exp(-120*(side-.68)**2);
          const gloss=strip*(x<0?43:21)+18*Math.exp(-500*(side-.94)**2);
          const illumination= -x*20+(roll-1)*48 + (x<0?31:-18)*side;
          const seam=.132;
          if(d<seam) {
            const a=d/seam;
            const s=illumination+gloss+speckle - 11*a-11*a**6
                  + 16*Math.exp(-((a-.13)**2)*38) + 5*Math.sin(x*6+3);
            r=205+s;
            g=192+s*1.04;
            b=162+s*1.12;
          } else {
            const a=(d-seam)/(.22-seam);
            const s=illumination*.77+speckle+6*Math.cos(x*13)
                    + 25*Math.exp(-60*(a-.26)**2) - 44*a**3;
            const shine=gloss*.85+22*Math.exp(-140*(a-.105)**2);
            r=2+s*.18+shine*.87;
            g=98+s+shine;
            b=70+s*.75+shine;
          }
        }
        data[i]=r;
        data[i+1]=g;
        data[i+2]=b;
        data[i+3]=alpha*255;
      }
    }
    return img;
  }

  function bakeTile(n,h,base,id) {
    const canvas=surface(n,h), c=canvas.getContext('2d',{willReadFrequently:true});
    c.setTransform(n,0,0,n,n/2,h/2-.11*n);
    design(c,id);
    const mask=c.getImageData(0,0,n,h).data;
    const out=c.createImageData(n,h), dst=out.data;
    dst.set(base.data);
    // 左上光源在凹槽内缘留下暗边，在对侧形成珐琅釉的亮边。
    const d=Math.max(1,Math.round(n*.004)), offset=4*d*(1+n);
    for(let j=id?Math.floor(.03*n):0;j<1.23*n;j++) {
      for(let k=0;k<n;k++) {
        const i=(j*n+k)*4, a=mask[i+3]/255;
        const before=(mask[i+3-offset]||0)/255, after=mask[i+3+offset]/255;
        if(!a&&!before&&!after) continue;
        const slope=before-after;
        const ambient=(before+after)*.5;
        const shine=61*Math.max(0,slope)**2 + 13*Math.exp(-((k/n+.45*j/n-.51)**2)*56);
        for(let l=0;l<3;l++) {
          const body=dst[i+l]-slope*28-ambient*27;
          const ink=mask[i+l]*(.94+Math.min(0,slope)*.48+.08*ambient)+shine;
          dst[i+l]=body*(1-a)+ink*a;
        }
      }
    }
    c.resetTransform();
    c.putImageData(out,0,0);
    return canvas;
  }

  // 阴影拆成接触暗部和柔和投影，离桌时前者淡出，后者扩散。
  function shadowMap(blur) {
    const n=144, w=2*n, h=Math.round(2.45*n);
    const canvas=surface(w,h),c=canvas.getContext('2d');
    const img=c.createImageData(w,h);
    for(let j=0,i=0;j<h;j++) {
      const y=Math.max(0,Math.abs((j-h*.5)/n)-.51);
      for(let k=0;k<w;k++,i+=4) {
        const x=Math.max(0,Math.abs((k-w*.5)/n)-.395);
        const d=(Math.sqrt(x*x+y*y)-.096)/blur;
        img.data[i+3]=255/(1+Math.exp(1.7*d));
      }
    }
    c.putImageData(img,0,0);
    return canvas;
  }

  function displayAspect(ctx) {
    const el=ctx.canvas;
    if (!el?.clientWidth || !el.clientHeight) return 1;
    const m=ctx.getTransform();
    const ratio=(el.clientWidth*el.height*Math.hypot(m.a,m.b)) /
                (el.clientHeight*el.width*Math.hypot(m.c,m.d));
    return Number.isFinite(ratio) && ratio>0 && Math.abs(ratio-1)>.003 ? ratio : 1;
  }

  // 在牌身之下叠画柔光、暗金边与亮金芯，避免全画布模糊或覆盖珐琅纹样。
  function selection(ctx) {
    round(ctx,-.545,-.77,1.09,1.54,.15);
    ctx.strokeStyle='rgba(255,170,39,.14)';
    ctx.lineWidth=.17;
    ctx.stroke();
    ctx.strokeStyle='rgba(255,190,62,.32)';
    ctx.lineWidth=.10;
    ctx.stroke();
    ctx.strokeStyle='#88501c';
    ctx.lineWidth=.052;
    ctx.stroke();
    ctx.strokeStyle=gradient(ctx.createLinearGradient(-.45,-.77,.45,.77),[
      [0,'#fff8cc'],[.34,'#ffd36c'],[.62,'#ffbf45'],[.85,'#fff0a5'],[1,'#ffc452']
    ]);
    ctx.lineWidth=.033;
    ctx.stroke();
  }

  Q.drawFace = design;
  Q.createArt = function createArt() {
    let grain, wood, contact, soft, wide;
    let resolution=0, sprites=[], body;
    function sprite(id) {
      return sprites[id] ||= bakeTile(resolution,body.height,body,id);
    }
    function table(ctx,w,h) {
      if (!(w>0&&h>0)) return;
      if (!grain) grain=feltGrain(768);
      if (!wood) wood=walnut();
      cloth(ctx,w,h,grain);
      frame(ctx,w,h,wood);
    }

    function spatialTile(ctx,t,p,size,selected) {
      const m=t.ar.rotation, facing=m[8]>=0, face=t.face||t.id;
      const image=sprite(facing?(t.down?0:face):(t.down?face:0));
      // 真麻将牌厚度约为牌宽的 0.5 倍，此前 0.16 倍会薄成一张卡片。
      const half=.25, surface=facing?half:-half, focal=3.8;
      function project(x,y,z=surface) {
        const X=x*m[0]+y*m[3]+z*m[6];
        const Y=x*m[1]+y*m[4]+z*m[7];
        const Z=x*m[2]+y*m[5]+z*m[8];
        const k=focal/Math.max(1.2,focal-Z);
        return {x:p.x+size*X*k,y:p.y-p.z+size*Y*k};
      }
      const corners=[[-.5,-.725],[.5,-.725],[.5,.725],[-.5,.725]];
      ctx.save();
      // 侧壁分两段：象牙白牌身 + 绿色牌底，取代原来的深褐色大块侧面。
      function band(a,b,z0,z1,color) {
        const q=[project(a[0],a[1],z0),project(b[0],b[1],z0),
          project(b[0],b[1],z1),project(a[0],a[1],z1)];
        ctx.beginPath();q.forEach((v,i)=>i?ctx.lineTo(v.x,v.y):ctx.moveTo(v.x,v.y));ctx.closePath();
        ctx.fillStyle=color;ctx.fill();
      }
      for(let i=0;i<4;i++) {
        const a=corners[i],b=corners[(i+1)%4];
        // 用该侧外法线的屏幕朝向做简单明暗，光源按左上角处理。
        const midX=(a[0]+b[0])/2, midY=(a[1]+b[1])/2;
        const nx=midX*m[0]+midY*m[3], ny=midX*m[1]+midY*m[4];
        const k=1-.16*Math.max(0,ny)-.08*Math.max(0,nx);
        band(a,b,-half,-half*.28,'#2c7f6b');
        band(a,b,-half*.28,half,`rgb(${Math.round(222*k)},${Math.round(212*k)},${Math.round(186*k)})`);
      }
      // 将牌面细分成小块，逐块仿射绘制，近似真正的透视纹理映射。
      const nx=4,ny=6;
      for(let j=0;j<ny;j++) for(let i=0;i<nx;i++) {
        const u0=i/nx,u1=(i+1)/nx,v0=j/ny,v1=(j+1)/ny;
        const x0=u0-.5,x1=u1-.5,y0=(v0-.5)*1.45,y1=(v1-.5)*1.45;
        const a=project(x0,y0),b=project(x1,y0),c=project(x0,y1),d=project(x1,y1);
        const sx=u0*image.width,sy=v0*image.height,sw=(u1-u0)*image.width,sh=(v1-v0)*image.height;
        ctx.save();
        // 相邻小块的裁剪边缘重叠约一像素，消除抗锯齿产生的网格细缝。
        const quad=[a,b,d,c],cx=(a.x+b.x+c.x+d.x)/4,cy=(a.y+b.y+c.y+d.y)/4;
        for(const v of quad) {
          const n=Math.max(1,Math.hypot(v.x-cx,v.y-cy));
          v.x+=(v.x-cx)/n*.8;v.y+=(v.y-cy)/n*.8;
        }
        ctx.beginPath();quad.forEach((v,i)=>i?ctx.lineTo(v.x,v.y):ctx.moveTo(v.x,v.y));ctx.closePath();ctx.clip();
        const ma=(b.x-a.x)/sw,mb=(b.y-a.y)/sw,mc=(c.x-a.x)/sh,md=(c.y-a.y)/sh;
        ctx.transform(ma,mb,mc,md,a.x-ma*sx-mc*sy,a.y-mb*sx-md*sy);
        ctx.drawImage(image,sx,sy,sw,sh,sx,sy,sw,sh);
        ctx.restore();
      }
      const outline=corners.map(v=>project(v[0],v[1]));
      ctx.beginPath();outline.forEach((v,i)=>i?ctx.lineTo(v.x,v.y):ctx.moveTo(v.x,v.y));ctx.closePath();
      ctx.strokeStyle=selected?'#ffe292':'#493c2888';ctx.lineWidth=Math.max(1,size*.012);ctx.stroke();
      ctx.restore();
    }

    function tiles(ctx,world,projector) {
      if(!(world.size>0)||!world.tiles.length) return;
      const aspect=displayAspect(ctx);
      world.setProjector?.(projector,aspect);
      const poses=world.tiles.map(t=>({...Q.tilePose(t,world.size,projector,aspect),t}));
      const need=Math.max(...poses.map(p=>p.scale))*pixelScale(ctx);
      // 只在清晰度不足时升级，避免在校准桌面的远、近端之间反复生成位图。
      if(!resolution || (need>resolution && resolution<320)) {
        resolution=Math.min(320,Math.max(160,Math.ceil(need*1.3/64)*64));
        const h=Math.round(resolution*1.45);
        const template=surface(resolution,h);
        body=porcelain(template.getContext('2d'),resolution,h);
        sprites=[];
        if(!contact) {
          contact=shadowMap(.019);
          soft=shadowMap(.065);
          wide=shadowMap(.146);
        }
      }
      ctx.save();
      ctx.imageSmoothingEnabled=true;
      ctx.imageSmoothingQuality='high';
      const alpha=ctx.globalAlpha;
      if(world.cup) Q.paintCup(ctx,world.cup,projector,aspect);
      for(const p of poses) {
        if(p.t.level && p.t!==world.held) continue;
        ctx.save();
        ctx.transform(p.a,p.b,p.c,p.d,p.x,p.y);
        const f=p.lift;
        if(p.t.ar) {
          // 空中/倾斜的牌只保留一层柔和投影：三层叠加会在侧面露出来，变成黑块。
          ctx.globalAlpha=alpha*.30*(1-f)**2;
          ctx.drawImage(soft,-.7+.1*f,-.78+.12*f,1.4,1.75);
          ctx.restore();
          continue;
        }
        ctx.globalAlpha=alpha*.35;
        ctx.drawImage(wide,-.91+.12*f,-.96+.13*f,2,2.45);
        ctx.globalAlpha=alpha*.49*(1-.81*f);
        ctx.drawImage(soft,-.943+.11*f,-1.042+.12*f,2,2.45);
        ctx.globalAlpha=alpha*.78*(1-f)**3;
        ctx.drawImage(contact,-.991,-1.095,2,2.45);
        ctx.restore();
      }
      const selected=world.held?.id;
      poses.sort((p,q)=>Number(p.id===selected||!!p.t.ar)-Number(q.id===selected||!!q.t.ar)||p.y-q.y||p.z-q.z);
      for(const p of poses) {
        const t=p.t, turn=t.turn||0;
        if(t===world.held && world.preview) {
          const c=world.preview;
          const dest=Q.tilePose({...c,z:c.pile.length*world.size*.205},world.size,projector,aspect);
          ctx.save(); ctx.transform(dest.a,dest.b,dest.c,dest.d,dest.x,dest.y-dest.z);
          round(ctx,-.5,-.725,1,1.45,.1);ctx.fillStyle='#ffd97752';ctx.fill();
          ctx.lineWidth=.045;ctx.strokeStyle='#ffe292';ctx.stroke();ctx.restore();
        }
        if(t.ar) {
          spatialTile(ctx,t,p,world.size,p.id===selected);
          continue;
        }
        ctx.save();
        ctx.transform(p.a,p.b,p.c,p.d,p.x,p.y-p.z-Math.sin(turn*Math.PI)*p.scale*.19);
        if (p.id===selected) selection(ctx);
        if(turn) ctx.scale(.21+.79*Math.abs(Math.cos(turn*Math.PI)),1);
        const down=turn>.5?!t.down:t.down;
        ctx.drawImage(sprite(down?0:t.face||t.id),-.5,-.725,1,1.45);
        if(t===world.next && t!==world.held) {
          round(ctx,-.49,-.71,.98,1.42,.1);ctx.lineWidth=.06;ctx.strokeStyle='#ffdf8a';ctx.stroke();
          ctx.fillStyle='#ffe49b';circle(ctx,.11,0,-.12);ctx.fill();
        }
        ctx.restore();
      }
      ctx.restore();
    }
    return {table,tiles,sprite};
  };
})();
