(function () {
  'use strict';
  const dots=[[],[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],
    [[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],
    [[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]];

  function die(c,n) {
    const body=c.createLinearGradient(-.23,-.28,.19,.3);
    body.addColorStop(0,'#fff'); body.addColorStop(.72,'#faf6e8'); body.addColorStop(1,'#d2c6a7');
    for(const [y,color] of [[.09,'#00181288'],[.055,'#ac9577'],[0,body]]) {
      c.beginPath(); c.roundRect(-.27,-.27+y,.54,.54,.092);
      c.fillStyle=color; c.fill();
    }
    for(const [x,y] of dots[n]) {
      c.beginPath(); c.arc(x*.14,y*.15,n===1?.107:.054,0,Math.PI*2);
      c.fillStyle=n===1||n===4?'#c31a22':'#13223d';c.fill();
    }
  }
  window.Q.paintCup=function(c,cup,projector,aspect) {
    const p=window.Q.tilePose(cup,cup.r,projector,aspect);
    c.save(); c.transform(p.a,p.b,p.c,p.d,p.x,p.y);
    function disk(r,color,y=0) {
      c.beginPath(); c.arc(0,y,r,0,Math.PI*2); c.fillStyle=color; c.fill();
    }
    function arc(r,start,end,color,width) {
      c.beginPath(); c.arc(0,0,r,start,end);
      c.strokeStyle=color; c.lineWidth=width; c.stroke();
    }
    const brass=c.createLinearGradient(-1,-.4,.9,.45);
    ['#7f5229','#ffeab9','#9a6d39','#f7d591','#674223'].forEach((s,i)=>brass.addColorStop(i/4,s));
    disk(1.04,'#01181275',.095);disk(1.02,'#332417',.048);disk(1,brass);
    disk(.936,'#062820'); disk(.873,'#6dd2b138');
    for(let i=0;i<60;i++) {
      const a=i*Math.PI/30;
      arc(.91,a,a+.022,i%5?'#ccba8882':'#fff6c4',i%5?.028:.065);
    }
    const t=cup.time, spin=t*t*15, shake=Math.min(1,t*4);
    c.save(); c.rotate(spin);
    for(let i=0;i<2;i++) {
      c.save();
      c.translate((i?1:-1)*(.38+shake*.076*Math.sin(t*25+i)),shake*.18*Math.cos(t*31+i*2)-.045);
      c.rotate((i?-.19:.12)+(i?1:-1)*spin*1.5);
      c.scale(1,.99-shake*.24*Math.abs(Math.sin(t*28+i)));
      die(c,t>.16?1+Math.floor((t*21+i*3)%6):cup.dice[i]);
      c.restore();
    }
    c.restore();
    const glass=c.createRadialGradient(-.24,-.32,.06,0,0,.86);
    glass.addColorStop(0,'#ffffff0d');glass.addColorStop(.73,'#99eff507');
    glass.addColorStop(.95,'#cfffff55');glass.addColorStop(1,'#d9fdfd99');
    disk(.856,glass); arc(.81,3.47,4.96,'#ffffffa6',.038);arc(.75,3.81,4.35,'#ffffffb5',.077);
    arc(.827,.3,1.27,'#d3ffff8c',.028);
    c.restore();
  };
})();
