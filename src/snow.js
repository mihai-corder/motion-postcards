scenes.snow=(()=>{
  let valley,crystal,flake,bank,ambient,drift=[],powder=0,target=0,held=false,charge=0,age=0;
  let origin=[660,332],sequence=0,fixed=[],power=0;
  const rand=rng(811);
  const mist=Array.from({length:13},()=>[rand(),rand(),rand()]);
  const glints=Array.from({length:35},()=>[rand(),rand(),rand()]);
  function makeCrystal(c){
    c.save();c.translate(62,62);c.lineCap='round';c.lineJoin='round';
    for(let i=0;i<6;i++){
      c.rotate(PI/3);
      stroke(c,'M0 0V-53M-11-49L0-36L11-49M-15-38L0-24L15-38M-9-21L0-12L9-21','#eaf8ff',3.1);
      oval(c,0,-55,2.7,2.7,'#fff');
      draw(c,'M0-8L-9-16 0-23 9-16Z','#e9faff7a','#ffffff',1.3);
    }
    c.restore();
  }
  async function init(){
    valley=await picture('@@SNOW@@');crystal=surface(124,124);flake=surface(56,56);
    makeCrystal(crystal.getContext('2d'));const d=flake.getContext('2d');
    box(d,0,0,56,56,radial(d,28,28,28,'#fff',[.44,'#fffdf6e6'],[.72,'#e0f7ff85'],'#deefff00'));
    bank=surface(W,205);
    const c=bank.getContext('2d');
    const front='M-5 73Q128 38 292 76T550 96Q757 34 946 70T1170 60Q1340-1 1509 39V219H-5Z';
    c.save();c.clip(new Path2D(front));
    box(c,0,0,W,209,linear(c,0,34,0,184,'#f1f6ff','#c3d8f3','#8bb2de'));
    draw(c,'M-5 94Q180 71 321 126Q480 130 498 107Q698 74 814 117Q940 146 1124 85Q1320 38 1504 61V230H0Z','#84aee048');
    draw(c,'M571 149Q901 76 1020 148Q1180 105 1421 94L1535 69L1509 208H0Z','#6287be33');
    const r=rng(272);
    for(let i=0;i<7700;i++){
      const x=r()*W,y=r()*195;
      box(c,x,y,r()*7+1,.7+r()*1.7,i%2?'#fcffff52':'#638bbe32');
    }
    paper(c,.9,0,0,W,205);c.restore();stroke(c,front,'#fbfdffb3',2.5);
    ambient=Array.from({length:76},()=>[rand()*W,rand()*H,rand(),rand()]);
    reset();
  }
  function reset(){
    powder=0;target=0;held=false;charge=0;drift=[];fixed=[];power=0;age=0;sequence=0;origin=[660,332];
  }
  function release(strength,animate){
    if(target>=.995){reset();return}
    const [x,y]=origin,r=rng(212+sequence++),amount=.2+.21*strength;
    target=min(1,target+amount);age=0;power=strength;
    // The held snowflake fractures, then a delayed curtain of finer flakes follows.
    for(let i=0;i<248+strength*286;i++){
      const near=i<102,depth=r()**2,k=TAU*r(),v=67+r()*129;
      drift.push({
        x:near?x+cos(k)*v*.49:r()*(W+240)-125,
        y:near?y+sin(k)*v*.49:-(r()*455),
        vx:near?cos(k)*v*2:-8+r()*43,vy:near?sin(k)*v*1.5:45+r()*64,
        speed:121+164*depth+strength*79,scale:2.2+depth*8.4,phase:r()*TAU,
        fancy:i%24===0,depth,ground:880+116*r(),delay:near?0:r()*1.14
      });
    }
    if(!animate){
      powder=target;
      fixed=drift.slice(-156).map(s=>({...s,x:r()*W,y:r()*H}));
      drift=[];power=0;
    }
    if(drift.length>1350)drift=drift.slice(-1350);
  }
  function mark(c,x,y,r,phase,pattern){
    if(pattern){
      c.save();c.translate(x,y);c.rotate(phase);
      const h=1.4*r+5;c.drawImage(crystal,-h,-h,h*2,h*2);c.restore();
    }else c.drawImage(flake,x-r,y-r,2*r,2*r);
  }
  function paint(c,t,dt,animate){
    age+=dt;if(held)charge=min(1,charge+dt*.78);
    if(!animate&&drift.length){fixed=drift.slice(-130);drift=[];powder=target}
    if(animate)fixed=[];
    c.drawImage(valley,0,0,W,H);
    halo(c,254,87,151,'#bcdfff',.13+.02*sin(.7*t));
    halo(c,1015,501,99,'#ffba4f',.23+.06*sin(2.2*t));
    halo(c,1007,583,161,'#ff9231',.27+.077*sin(2.9*t));
    // Chimney plumes are translucent, broadening as they drift uphill.
    for(const [v,a,b] of mist){
      const u=(t*.083+v)%1,x=1139-118*u+sin(t*.77+a*6)*15*u,y=380-u*156;
      const r=9+u*(28+32*b);
      c.save();c.globalAlpha=.185*(1-u);
      box(c,x-r,y-r,r*2,r*2,radial(c,x,y,r,'#efe9df','#f9f9ff00'));c.restore();
    }
    for(const [x,y,k,j] of ambient){
      const a=(x+sin(t*.25+j*9)*27+W)%W,b=(y+t*(7+16*k))%H;
      c.globalAlpha=.25+.35*j;mark(c,a,b,1.7+k*2.7,0,false);
    }
    c.globalAlpha=1;
    if(age>.65||!animate)powder=lerp(powder,target,animate?clamp(dt*.94):1);
    if(powder>.001){
      const top=978-powder*173;
      c.drawImage(bank,0,top);
      c.save();c.globalAlpha=clamp(powder*2.2);
      for(const [x,y,k] of glints) {
        const a=x*W,b=top+75+67*y;
        if(b>H||b<top+94&&a<1110)continue;
        const twinkle=max(0,sin(t*1.7+k*29));
        speck(c,a,b,2+twinkle*6,'#fffffc');
      }
      c.restore();
      // A small cap grows on the railing as the foreground drift rises.
      c.save();c.lineCap='round';c.globalAlpha=powder*.9;
      stroke(c,'M864 619Q909 617 959 619M1046 617Q1083 613 1124 618','#eff2fe',2+powder*7);c.restore();
    }
    for(const s of fixed){c.globalAlpha=.84;mark(c,s.x,s.y,s.scale,s.phase,s.fancy)}
    if(drift.length){
      let n=0;
      for(const s of drift){
        s.delay-=dt;
        if(s.delay>0){drift[n++]=s;continue}
        s.vy+=min(1,dt*2.75)*(s.speed-s.vy);s.vx*=Math.exp(-dt*1.25);
        s.x+=dt*(s.vx+36*sin(t*.94+s.phase)+power*104*max(0,1-age*.31));
        s.y+=s.vy*dt;
        if(s.y>s.ground-93*powder||s.x>W+52)continue;
        drift[n++]=s;
        c.globalAlpha=.71+.26*s.depth;
        mark(c,s.x,s.y,s.scale,s.phase+t*.36,s.fancy);
      }
      drift.length=n;
    }
    c.globalAlpha=1;
    if(held){
      const [a,b]=origin,k=42+67*charge;
      halo(c,a,b,k*2.4,'#dfecff',.48);
      c.save();c.translate(a,b);c.rotate(t*.28);c.drawImage(crystal,-k,-k,2*k,2*k);c.restore();
      for(let i=0;i<34;i++){
        const u=(i*.31+t*.47)%1,l=k+152*(1-u),z=i*9+t*.96;
        mark(c,a+cos(z)*l,b+sin(z)*l,2.3+u*3.3,0,false);
      }
    }
  }
  return {
    title:'雪落之前',english:'Before the snowfall',moment:'17:26',
    note:'不必赶路，灯会一直亮着。',
    hint:'按住画面攒一朵雪花，松手让它落满山谷。按得越久，雪就越厚。',
    label:'蓝色雪山和一间小木屋。按住画面后松手，或按空格降雪。多次操作可堆起积雪。',
    method:'按住时，细小冰晶向指尖聚拢。释放后，大雪花先散开，远处的细雪稍后才落下。近处的雪花更大、下落更快，坡上的积雪会随每阵雪慢慢变厚。',
    formula:'按压时长 → 结晶尺寸 → 分层风雪 → 积雪高度',
    init,paint,reset,
    begin(x,y){held=true;charge=0;origin=[x,y]},
    move(x,y){if(held)origin=[x,y]},
    end(ok,animate){if(held&&ok)release(.29+.71*charge,animate);held=false;charge=0},
    press(animate){origin=[632+sin(sequence*12)*317,305];release(.68,animate)},
    button:()=>target>=.995?'扫去积雪':'落一场雪',icon:()=>target>=.995?'reset':'snow'
  };
})();

