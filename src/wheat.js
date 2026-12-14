scenes.wheat=(()=>{
  let hills,heads=[],field=[],gusts=[],riding=[],seedIndex=0;
  const palette=[
    ['#91531c','#b77324','#efb743','#7d4414'],
    ['#b87324','#e4a937','#ffdd75','#994e18'],
    ['#a96820','#d68b20','#ffcc56','#b16a22'],
    ['#cc812b','#f6bc39','#ffe38d','#b37d2a'],
    ['#eeb542','#ffdc7a','#fff0bb','#cd8f2a'],
    ['#ebc358','#fff0a3','#fff7dd','#dfac3e']
  ];
  function stalk(p,k) {
    const s=surface(92,316),c=s.getContext('2d'),r=rng(331+k);
    c.lineCap='round';c.lineJoin='round';
    const [shadow,husk,edge,stem]=p;
    draw(c,'M43 317Q42 211 50 122L53 122Q47 195 48 317Z',stem);
    stroke(c,'M46 317Q44 215 51 121',edge,1.5);
    draw(c,'M46 267Q52 216 87 173Q65 228 46 267ZM45 246Q42 206 9 173Q16 209 45 246Z',shadow);
    stroke(c,'M48 260Q60 218 84 179M44 244Q36 211 14 182',husk,2.35);
    c.translate(51,141);c.rotate(.10*(k%3-1));
    stroke(c,'M0 2Q-2-37 0-107',husk,3.2);
    for(let j=0;j<12;j++){
      const dir=j%2?-1:1,y=-6-j*7.6;
      c.save();c.translate(0,y);c.scale(dir,1);
      const w=10+r()*4;
      stroke(c,'M8 -13Q'+(w+3)+' -34 '+(15+r()*8)+' '+(-49-r()*13),edge,1.1);
      draw(c,'M0 2Q-5-9 '+w+' -22Q20 -6 0 2Z',husk,shadow,1.15);
      stroke(c,'M1 -2Q4-10 12-18',edge,2.3);c.restore();
    }
    oval(c,0,-101,3.9,10,edge,.09);stroke(c,'M0-100V-132',edge,1.2);
    return s;
  }
  async function init(){
    hills=await picture('@@WHEAT@@');heads=palette.map(stalk);
    const r=rng(4905);
    // Anchor each textured plant once. Only the lean, not its root, moves.
    for(const [count,low,high,h0,h1,back] of [[680,649,851,41,113,0],[546,815,1054,111,240,1],[135,1020,1176,236,391,2]]){
      for(let i=0;i<count;i++){
        const x=-100+r()*1690,y=low+r()*(high-low),length=lerp(h0,h1,r());
        const depth=(y-649)/530,shade=sin(x*.023+y*.051)+.65*sin(x*.012+y*.042);
        field.push({x,y,len:length,w:length*(.24+.078*r()),phase:r()*5.8,
          tilt:.12+r()*.32+sin(.011*x+.017*y)*.14,
          color:clamp(floor(2.02+r()*2.4+shade*.92-depth*.55),0,4),
          contrast:back===0?.63:1,region:back,gleam:i%13===0});
      }
    }
    field.sort((a,b)=>a.y-b.y);
  }
  function reset(){gusts=[];riding=[];seedIndex=0}
  function gust(x,y,animate){
    const r=rng(438+seedIndex++);const from=clamp(y,610,968);
    if(!animate){gusts=[];riding=[]}
    const wave={x,y:from,t:animate?0:.46,twist:r()>.5?1:-1};
    gusts.push(wave);if(gusts.length>5)gusts.shift();
    for(let i=0;i<28;i++){
      riding.push({x:x+(r()-.5)*170,y:from+r()*105,age:animate?-r()*.35:.2+.5*r(),
        speed:157+r()*251,rise:149+r()*293,phi:r()*6,size:3+r()*6});
    }
    if(riding.length>116)riding=riding.slice(-116);
  }
  function press(animate){gust([436,1028,744,247][seedIndex%4],792,animate)}
  function butterfly(c,x,y,t,size){
    c.save();c.translate(x,y);c.rotate(.27*sin(t*.9)+.27);
    c.scale(size*(.16+.84*abs(cos(t*6))),size);
    for(const side of [-1,1]){
      c.save();c.scale(side,1);
      draw(c,'M0 0Q8-24 26-22Q31-6 10 0Q25 7 17 14Q4 16 0 0Z','#fff0ab','#693b20',1.75);
      draw(c,'M22-20Q28-22 25-11L12-12Z','#d56f21');oval(c,12,-8,1.7,1.7,'#5c311a');
      c.restore();
    }
    oval(c,0,-1,1.8,8,'#563619');c.restore();
  }
  function paint(c,t,dt,animate){
    c.drawImage(hills,0,0,W,H);
    halo(c,73,0,539,'#ffda79',.10+.035*sin(t*.63));
    for(const g of gusts)g.t+=dt;
    gusts=gusts.filter(g=>g.t<3.32);
    c.save();
    for(const b of field){
      let force=0,glow=0;
      const phase=t*2.1-b.x*.0093-b.y*.014;
      // Distance to the expanding front includes depth to keep ripples elliptical in perspective.
      for(const g of gusts){
        const dx=b.x-g.x,dy=(b.y-.45*b.len-g.y)*1.32;
        const dist=Math.sqrt(dx*dx+dy*dy),z=(dist-g.t*578)/102;
        if(z>2.5||z< -4.3)continue;
        const k=(Math.exp(-z*z*.66)-.52*Math.exp(-((z+1.95)**2)*1.3))*clamp((3.35-g.t)/1.79);
        force+=k*(dx<0?-.95:1.06);glow+=abs(k);
      }
      const base=.084*sin(phase)+.046*sin(phase*1.67+b.phase*.49)+.022*sin(b.phase+t*3);
      const a=clamp(b.tilt+base+force*.81,-1.05,1.24);
      const dark=b.color>=3?b.color-1:b.color+1;
      const col=glow>.48?5:glow>.15?dark:b.color;
      const si=sin(a),co=cos(a);
      c.globalAlpha=b.contrast;
      c.setTransform(co,si,-si,co,b.x,b.y);
      c.drawImage(heads[col],-b.w/2,-b.len,b.w,b.len);
      if(b.gleam&&glow>.31)speck(c,0,-b.len*.83,glow*8.5,'#fff9cd');
    }
    c.restore();
    // A few light seeds ride the wave upward; tap positions change the flight path.
    for(const s of riding){
      s.age+=dt;const a=s.age;if(a<0||a>2.56)continue;
      const x=s.x+a*s.speed+sin(s.phi+4*a)*31,y=s.y-s.rise*(1-Math.exp(-1.73*a))+a*a*41+14*sin(6*a+s.phi);
      c.save();c.translate(x,y);c.rotate(s.phi+a*3.6);
      c.globalAlpha=segment(a,0,.11)*(1-segment(a,1.48,2.56));
      stroke(c,'M-12 0Q-5 -4 10 0','#fff7d3',1.15);
      oval(c,0,0,s.size,s.size*.38,'#fff3a9');c.restore();
    }
    riding=riding.filter(s=>s.age<2.56);
    for(const g of gusts){
      const a=g.t;
      if(a>1.39)continue;
      // Two hand-drawn wind trails catch the low sun.
      c.save();c.translate(g.x+270*a-111,g.y-167*(1-Math.exp(-a*3.1)));
      c.scale(.14+sin(min(1,a)*PI*.68),.74);
      c.globalAlpha=.77*segment(a,0,.21)*(1-segment(a,.58,1.39));
      stroke(c,'M-117 0Q-36-22 27-13T170-21Q220-41 201-57Q182-67 174-50Q165-30 212-34Q231-35 266-61','#fff8d2',3.3);
      stroke(c,'M-69 15Q-36 8 12 10Q73 14 128-4','#fff8d2',1.8);c.restore();
    }
    butterfly(c,720+94*sin(t*.48),572+43*sin(t*1.03),t,.85);
    butterfly(c,315+60*cos(t*.52),659+61*cos(t*.69),t+.76,.54);
  }
  return {
    title:'风经过麦田',english:'Where the wind goes',moment:'15:34',
    note:'你点过的地方，夏天起了风。',
    hint:'轻点麦田，送出一阵风。在不同的地方多点几下，看麦浪相遇。',
    label:'金色麦田与远处的农舍。轻点任意位置，或按空格在不同位置吹起一阵风。',
    method:'每株麦子的根固定在地面。点击后，一道椭圆形波前向外扩散：穗尖先侧倒、再轻轻回弹。几阵风可以叠加，最靠近浪尖的麦粒会反出一点金光。',
    formula:'点击坐标 → 距离场 → 波前与回弹叠加 → 麦穗倾角',
    init,paint,reset,tap:gust,press,button:()=> '送一阵风',icon:()=> 'breeze'
  };
})();

