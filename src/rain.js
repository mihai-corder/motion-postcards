scenes.rain=(()=>{
  let art,film,glass,mask,brush,fade=0,age=0,heart=0,line=[],pen=null;
  const rand=rng(710);
  const shower=Array.from({length:250},()=>[rand()*W,rand()*H,rand(),rand()]);
  const runners=Array.from({length:18},()=>[rand()*W,rand()*H,rand(),rand()]);
  // A cool, translucent, frosted second exposure. Individual drops stay sharp.
  function bead(c,x,y,r,q,tilt=0){
    c.save();c.translate(x,y);c.rotate(tilt);c.scale(r,r*(1+q*.7));
    oval(c,0,.15,.93,1.04,'#091c3961');
    oval(c,.02,0,.89,1,linear(c,0,-1,0,1,'#19222d99','#a9c6d32e','#f2efce71'));
    stroke(c,'M-.8-.1Q-.68-.91 .09-.94','#ebf9fcbd',.17);
    oval(c,-.36,-.55,.19,.13,'#fff8e7c0',-.5);
    oval(c,.06,.78,.34,.12,'#f7f9df89',-.13);
    c.restore();
  }
  async function init(){
    art=await picture('@@NIGHT@@');
    film=surface();glass=surface();mask=surface(W/2,H/2);brush=surface(104,104);
    const c=film.getContext('2d'),d=brush.getContext('2d'),r=rng(5821);
    c.save();c.filter='blur(12px)';c.globalAlpha=.54;c.drawImage(art,-3,-2,W+6,H+4);c.restore();
    box(c,0,0,W,H,radial(c,746,417,860,'#afcadd21',[.5,'#a5c5d323'],'#80a5bc66'));
    // Veils condense unevenly at the window frame.
    for(let i=0;i<140;i++){
      const x=r()*W,y=r()*H,l=r()*135+24;
      oval(c,x,y,l,l,radial(c,x,y,l,'#b8d4e70a','#94b6d200'));
    }
    for(let i=0;i<1340;i++){
      const x=r()*W,y=r()*H,z=r()**3;
      if(z>.23) bead(c,x,y,1.45+z*5.9,r(),(r()-.5)*.46);
      else oval(c,x,y,.7+r()*1.5,.85+r()*1.7,'#f5fbfdb2');
    }
    for(let i=0;i<52;i++){
      const x=r()*W,y=r()*H,l=r()*100+18;
      stroke(c,'M'+x+' '+y+' q-4 '+(-l*.3)+' 0 '+(-l*.7)+' l-1 '+(-l*.3),'#d6efff40',.8+r()*1.6);
      bead(c,x,y,r()*2.6+2.4,.97);
    }
    paper(c,.55);
    box(d,0,0,104,104,radial(d,52,52,52,'#000',[.55,'#000'],[.87,'#0005'],'#0000'));
  }
  function reset(){
    mask.getContext('2d').clearRect(0,0,W/2,H/2);
    fade=0;age=0;pen=null;heart=0;line=[];
  }
  function start(){
    // Flatten the current fade before adding new strokes, so old marks never pop back.
    const c=mask.getContext('2d');
    c.save();c.globalCompositeOperation='destination-in';c.globalAlpha=fade;
    box(c,0,0,W/2,H/2,'#000');c.restore();fade=1;age=0;heart=0;pen=null;line=[];
  }
  function dab(x,y,narrow=false) {
    const c=mask.getContext('2d'),n=pen?Math.ceil(Math.hypot(x-pen.x,y-pen.y)/20):1;
    for(let i=1;i<=n;i++){
      const a=pen?lerp(pen.x,x,i/n):x,b=pen?lerp(pen.y,y,i/n):y;
      const radius=narrow?34:52;
      c.drawImage(brush,a/2-radius,b/2-radius,2*radius,2*radius);
    }
    pen={x,y};age=0;
  }
  function trace(to){
    while(heart<to){
      const a=heart*TAU/160;
      const x=755+441*sin(a)**3,y=472-25*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a));
      dab(x,y,true);line.push([x,y]);heart++;
    }
    if(heart>=161){heart=0;pen=null}
  }
  function press(animate){
    start();trace(animate?2:161);
  }
  function paint(c,t,dt,animate){
    if(heart) trace(animate?Math.min(161,heart+Math.max(1,Math.round(dt*108))):161);
    if(fade && !pen && !heart) {
      age+=dt;fade=1-segment(age,1.7,8.8);
    }
    c.drawImage(art,0,0,W,H);
    // Animation behind the glass: rain streaks, lantern pulses and puddle ripples.
    halo(c,337,422,176,'#ff5619',.29+.08*sin(t*2.4));
    halo(c,768,310,305,'#ffc454',.12+.034*sin(t*1.9));
    halo(c,1033,450,106,'#ffbe58',.26+.08*sin(t*2));
    c.save();
    c.lineWidth=1.05;c.strokeStyle='#d4efff71';c.beginPath();
    for(const [x,y,v,z] of shower) {
      const b=(y+t*(380+v*450))%(H+80)-40,a=x+sin(y)*18-b*.089;
      c.moveTo(a,b);c.lineTo(a-1.6-z*2,b+11+z*20);
    }
    c.stroke();c.restore();
    for(const [x,y,v,z] of shower.slice(0,31)){
      const u=(t*(1+v)+z*5)%1;
      c.lineWidth=1.6;c.strokeStyle='rgba(255,225,172,'+(.53*(1-u))+')';
      c.beginPath();c.ellipse(x,836+149*v,5+29*u,1.2+6*u,0,0,TAU);c.stroke();
    }
    const d=glass.getContext('2d');d.clearRect(0,0,W,H);d.drawImage(film,0,0);
    for(const [x,y,v,z] of runners) {
      const b=(y+t*(23+v*26)+7*sin(t*2+z*14))%(H+120)-30,a=x+4*sin(b/47);
      stroke(d,'M'+a+' '+b+'q-4 -32 2 -67','#e7f3f543',1+v);
      bead(d,a,b,4+v*4,.95,.06*sin(t));
    }
    if(fade>0){
      d.save();d.globalAlpha=fade;d.globalCompositeOperation='destination-out';
      d.drawImage(mask,0,0,W,H);d.restore();
    }
    c.drawImage(glass,0,0);
    // A tiny ridge of displaced condensation catches the shop light.
    if(line.length&&fade>0){
      c.save();c.globalAlpha=fade;c.lineCap='round';c.lineJoin='round';
      c.beginPath();line.forEach(([x,y])=>c.lineTo(x,y+3));
      c.strokeStyle='#0c243754';c.lineWidth=6;c.stroke();
      c.beginPath();line.forEach(([x,y])=>c.lineTo(x,y));
      c.strokeStyle='#ffe6c7aa';c.lineWidth=3.3;c.stroke();
      for(let i=0;i<line.length;i+=12)bead(c,line[i][0],line[i][1]+5,2.4+(i%5)*.6,.56);
      c.restore();
    }
  }
  return {
    title:'雨夜拉面店',english:'A light in the rain',moment:'21:17',
    note:'雨这么大，坐下来吃碗热面吧。',
    hint:'用手指或鼠标擦开玻璃上的雾气。停一会儿，雾又会漫回来。',
    label:'一间亮着红灯笼的拉面店，拖动擦开水雾，或按空格画一颗心。',
    method:'店面与雨丝在玻璃后，水珠留在玻璃上。拖动时，柔边笔刷只擦掉前景的雾，不会改动下层插画。停笔后，蒙版在约九秒内逐渐复原。',
    formula:'两层画布 + 柔边笔刷 + destination-out 合成',
    button:()=> '画一颗心',icon:()=> 'heart',
    init,paint,reset,press,
    begin(x,y){start();dab(x,y)},move:dab,end(){pen=null}
  };
})();

