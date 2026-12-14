scenes.vinyl=(()=>{
  let desk,player,disc,tone,selected=0,on=false,needle=0,pos=0,omega=0,change=0;
  const records=[
    {id:'A1',name:'雨后街角',color:'#bf4d32',accent:'#f9b651',speed:33.33,
     bpm:75,bass:[45,41,48,43],chords:[[57,60,64,71],[57,60,64,67],[55,59,62,64],[53,57,59,62]],
     notes:[76,0,74,72,0,71,67,0,69,0,72,74,0,72,67,0]},
    {id:'A2',name:'蓝色月台',color:'#366884',accent:'#a4d9d7',speed:45,
     bpm:91,bass:[43,47,40,45],chords:[[54,59,62,69],[54,57,62,66],[55,59,62,66],[55,61,64,69]],
     notes:[74,71,0,69,0,66,69,0,71,0,74,66,0,69,73,0]},
    {id:'B1',name:'四月来信',color:'#688148',accent:'#f4ce7b',speed:33.33,
     bpm:67,bass:[41,45,46,48],chords:[[53,57,60,64],[55,60,64,69],[53,57,62,65],[55,58,62,65]],
     notes:[69,0,72,0,76,0,74,72,70,0,69,65,67,0,70,0]}
  ];
  // Original miniature studies, made with an oscillator and a short envelope.
  // The only place an AudioContext may be created is an explicit "试听音乐" click.
  let audio=null,bus=null,alarm=null,hearing=false,nextBeat=0,step=0;
  function note(id,time,len,volume,kind='sine'){
    if(!id)return;
    const o=audio.createOscillator(),g=audio.createGain();
    o.type=kind;o.frequency.value=440*2**((id-69)/12);
    g.gain.setValueAtTime(.0001,time);g.gain.exponentialRampToValueAtTime(volume,time+.035);
    g.gain.exponentialRampToValueAtTime(.0001,time+len);
    o.connect(g);g.connect(bus);o.start(time);o.stop(time+len+.04);
  }
  function score(){
    if(!hearing||!audio||audio.state!=='running')return;
    const d=records[selected],u=30/d.bpm;
    if(nextBeat<audio.currentTime)nextBeat=audio.currentTime+.05;
    while(nextBeat<audio.currentTime+.28){
      const bar=floor(step/8)%4,beat=step%8,at=nextBeat+((step%2)*u*.075);
      if(beat===0||beat===5){
        note(d.bass[bar]+(beat?7:0),at,1.17,.10);
        d.chords[bar].forEach((v,i)=>note(v,at+.027*i,1.95,beat?.019:.034));
      }
      const pitch=d.notes[step%16];
      if(pitch){note(pitch,at,1.26,.067);note(pitch+12,at,.31,.008);note(pitch,at+u*1.5,.77,.014)}
      step++;nextBeat+=u;
    }
  }
  function hush(){
    hearing=false;clearInterval(alarm);alarm=null;
    if(bus&&audio){
      const a=bus,t=audio.currentTime;
      a.gain.cancelScheduledValues(t);a.gain.setTargetAtTime(.0001,t,.027);
      setTimeout(()=>a.disconnect(),180);bus=null;
    }
  }
  function startMusic(){
    hush();hearing=true;bus=audio.createGain();bus.gain.value=.72;
    bus.connect(audio.destination);step=0;nextBeat=audio.currentTime+.07;score();
    alarm=setInterval(score,110);
  }
  async function toggleSound(){
    if(hearing){hush();return}
    if(!audio){const Audio=window.AudioContext||window.webkitAudioContext;audio=new Audio()}
    await audio.resume();
    if(document.hidden||document.documentElement.dataset.card!=='vinyl')return;
    on=true;startMusic();
  }
  const metal=(c,x,y,w)=>linear(c,x,y,x+w,y,'#574739','#bfae95','#fff1cc','#a99e8f','#473e36');
  function circle(c,x,y,r,col,w=1){
    c.beginPath();c.arc(x,y,r,0,TAU);c.lineWidth=w;c.strokeStyle=col;c.stroke();
  }
  function knob(c,x,y,r){
    c.save();c.translate(x,y);
    oval(c,4,6,r+2,r+2,'#1e1512ab');oval(c,0,0,r,r,metal(c,-r,0,2*r));
    oval(c,0,-2,r-5,r-5,linear(c,-r,-r,r,r,'#ffefc6','#a48967','#544638'));
    circle(c,0,-2,r-8,'#633f2a',1.6);c.restore();
  }
  function makeDeck(c){
    c.save();c.shadowBlur=46;c.shadowColor='#16080af5';c.shadowOffsetX=19;c.shadowOffsetY=29;
    box(c,-528,-375,1056,757,'#241610',27);c.restore();
    box(c,-529,-377,1058,749,linear(c,-386,-361,434,362,'#c9894d','#5d3023','#93552c','#3d1c11'),23);
    box(c,-523,-371,1046,735,'#301711',21);
    box(c,-515,-364,1030,723,linear(c,-266,-396,416,373,'#fac589','#81401f','#d68944','#512219'),19);
    box(c,-498,-346,996,687,'#2b1a11',12);
    box(c,-494,-342,988,678,linear(c,-456,-352,480,346,'#ffdf9f','#c9ab80','#b48758','#896344'),11);
    // Etched brushed aluminium, edge highlights and black screws.
    const rnd=rng(33);
    for(let i=0;i<1320;i++){
      const y=-335+664*rnd();
      box(c,-486+rnd()*69,y,860+42*rnd(),.9,rnd()>.5?'#fff6ce11':'#3923190e');
    }
    for(const x of [-470,469])for(const y of [-316,310]){
      oval(c,x,y,6.8,6.8,'#573923');circle(c,x,y,7.7,'#f7d698b3');
      stroke(c,'M'+(x-4)+' '+(y+3)+'l8 -6','#22150e',2);
    }
    c.save();c.translate(-137,-2);
    oval(c,2,4,327,327,'#402619be');
    oval(c,0,0,325,325,'#171415');circle(c,0,0,323,'#fff0c4',3);
    for(let i=0;i<216;i++){
      const a=TAU*i/216;
      oval(c,317*cos(a),317*sin(a),2.5,1.9,'#efdbac',a);
    }
    circle(c,0,0,311,'#bfb5a5',4);c.restore();
    // Record counter and backlit VU meter.
    box(c,220,203,206,96,'#674634',10);box(c,221,201,205,93,'#241d1c',10);
    box(c,229,210,189,74,linear(c,226,205,224,282,'#ae5d2b','#f6bc5d','#f9d387'),5);
    for(let j=0;j<35;j++){
      const a=(j/34-.5)*1.77;
      c.save();c.translate(323,308);c.rotate(a);
      box(c,-.87,-88,1.9,j%4?7:11,j>26?'#b43b1c':'#261c19');c.restore();
    }
    textAt(c,'−20      −10       0       +3',323,265,'bold 10px monospace','#472715','center');
    textAt(c,'V U',323,278,'bold 12px monospace','#492d1c','center');
    // Manual arm support, counterweight and cue lever.
    knob(c,338,-203,77);knob(c,338,-203,62);
    box(c,307,0,57,30,'#2e2724',5);box(c,311,3,49,20,metal(c,310,3,49),4);
    knob(c,430,-63,29);stroke(c,'M429-63l4 -17','#371f18',3.5);
    box(c,384,7,58,142,'#4c3526',5);box(c,389,12,48,132,'#30221b',5);
    for(let j=0;j<12;j++)box(c,391,17+j*11,j%3?9:16,1.5,'#ffe2a3');
    box(c,416,18,4,119,'#110f0c');
    box(c,397,80,36,16,metal(c,397,80,36),3);
    textAt(c,'Stereo',427,-282,'italic 700 32px PostSerif,serif','#543526','center');
    textAt(c,'MP  •  04',426,-262,'bold 12px monospace','#4c321e','center');
    box(c,-463,240,75,61,'#301d13',8);knob(c,-426,270,24);
    paper(c,1.55,-492,-340,984,672);
  }
  function makeDisc(c){
    c.save();c.translate(311,311);
    const r=rng(577);
    oval(c,0,0,307,307,'#100e16');
    const shine=c.createConicGradient(.25,0,0);
    for(const [p,h] of [[0,'#111018'],[.077,'#302e31'],[.13,'#554c44'],[.15,'#181c28'],[.21,'#0b0c12'],[.34,'#162333'],[.42,'#11101b'],[.52,'#15141f'],[.59,'#39343a'],[.635,'#806751'],[.68,'#28272b'],[.71,'#101019'],[.84,'#272d3a'],[.91,'#101221'],[1,'#111018']])shine.addColorStop(p,h);
    oval(c,0,0,305,305,shine);
    for(let j=111;j<304;j+=1.5){
      circle(c,0,0,j,j%3?'#dfc49a36':'#00000069',.95);
      const a=TAU*r();c.beginPath();c.arc(0,0,j,a,a+.05+r()*.12);
      c.strokeStyle='#fcf4ee2e';c.lineWidth=.64;c.stroke();
    }
    for(const radius of [122,145,191,243,293,302]){
      circle(c,0,0,radius,'#111015',3.4);circle(c,0,0,radius-1.2,'#d7ae823e',1.2);
    }
    c.restore();
  }
  function makeArm(c){
    c.save();c.lineJoin='round';c.lineCap='round';
    box(c,-11,-94,22,128,metal(c,-11,-56,22),6);
    box(c,-37,-100,74,58,metal(c,-37,-35,74),8);
    for(let x=-28;x<34;x+=4)box(c,x,-98,1.5,53,'#56473866');
    box(c,-39,-54,78,10,'#292120',3);
    const d='M0 0V248Q0 273-12 290L-43 341';
    stroke(c,d,'#2d2722',21);stroke(c,d,'#938775',16);stroke(c,d,'#ffecd0',9);
    c.save();c.translate(-3,0);stroke(c,d,'#e4c88d',4);c.restore();
    c.translate(-41,335);c.rotate(.52);
    box(c,-21,-5,42,58,'#201d1b',6);box(c,-18,-1,35,34,'#392e26',4);
    box(c,-18,33,36,21,'#c55732',3);box(c,-13,51,23,5,'#242122',2);
    box(c,-18,7,62,6,'#ffdb93',3);
    for(let i=0;i<3;i++)box(c,-10,14+i*5,20,2,'#aa8a66');c.restore();
  }
  async function init(){
    desk=await picture('@@VINYL@@');
    player=surface(1200,884);disc=surface(622,622);tone=surface(230,532);
    const c=player.getContext('2d');c.translate(589,429);makeDeck(c);
    makeDisc(disc.getContext('2d'));
    const a=tone.getContext('2d');a.translate(138,120);makeArm(a);
  }
  function label(c,m){
    oval(c,0,0,106,106,m.color);circle(c,0,0,101,m.accent,1.3);
    c.save();c.beginPath();c.arc(0,0,99,0,TAU);c.clip();
    oval(c,-33,-70,32,32,m.accent);
    for(let j=0;j<11;j++)stroke(c,'M-109 '+(-76+j*4)+'q56 -15 91 1t140 -4','#ffe9bb9d',1.6);
    box(c,-105,-30,210,70,'#27131833');
    textAt(c,'Midnight',0,-7,'bold 42px Hand,cursive','#fff0cb','center');
    textAt(c,'P O S T   R E C O R D S',0,18,'bold 10px monospace','#f9e4ac','center');
    textAt(c,m.id,0,58,'bold 32px monospace','#ffe9be','center');
    textAt(c,m.name,0,78,'bold 15px '+serif,'#ffe9be','center');
    paper(c,.94,-106,-106,212,212);c.restore();
  }
  function paint(c,t,dt,animate){
    const m=records[selected];
    needle=animate?clamp(needle+dt*(on?1.22:-1.65)):+on;
    omega=animate?lerp(omega,on?m.speed:0,min(1,dt*(on?2.65:1.7))):(on?m.speed:0);
    pos=(pos+dt*omega*TAU/60)%TAU;
    change=animate?max(0,change-dt*1.55):0;
    c.drawImage(desk,0,0,W,H);halo(c,178,82,392,'#ff9d31',.12+.06*sin(t*1.2));
    c.save();c.translate(755,512);c.rotate(-.056);c.drawImage(player,-589,-429);
    c.save();c.translate(-137,-2);c.drawImage(disc,-311,-311);
    c.save();c.rotate(pos);
    label(c,m);
    for(let i=0;i<58;i++){
      const a=i*2.38,b=134+165*abs(sin(i*12.513));
      oval(c,b*cos(a),b*sin(a),1.16,.76,'#ffffe672');
    }
    c.restore();
    // Rotating grooves catch light only in the fixed warm beam.
    c.save();c.rotate(-.34+.041*sin(pos));c.globalAlpha=.76;
    c.beginPath();c.arc(0,0,303,0,TAU);c.clip();
    box(c,-320,-320,650,640,linear(c,-245,-214,287,203,'#fcdda400',[.374,'#fce7c000'],[.47,'#edbc7d19'],[.54,'#ffd79a06'],[.594,'#ffe8ac00'],'#ffd39800'));c.restore();
    knob(c,0,0,11);c.restore();
    const lift=sin(change*PI);
    c.save();c.translate(338,-203);
    c.rotate((.473+selected*.106)*smooth(needle)-.11*lift);
    c.shadowColor='#191006a3';c.shadowBlur=9+9*lift;c.shadowOffsetX=7+8*lift;c.shadowOffsetY=9+12*lift;
    c.drawImage(tone,-138,-120);c.restore();knob(c,338,-203,48);
    circle(c,338,-205,24,'#75634f',2);knob(c,338,-203,12);
    c.save();c.beginPath();c.rect(233,212,182,68);c.clip();
    c.translate(323,308);c.rotate(-.86+smooth(needle)*(.98+.21*sin(t*(4+selected))+.062*sin(t*21)));
    box(c,-1.5,-89,3,92,'#7e2419');c.restore();
    const glow=on?'#ffaf42':'#513427';
    oval(c,443,247,7,7,glow);if(on)halo(c,443,247,35,'#ff8634',.9);
    textAt(c,m.id+'   '+(m.speed===45?'45':'33⅓')+' RPM',-436,-288,'bold 14px monospace','#593c26');
    for(let i=0;i<3;i++){
      oval(c,-447+i*19,-261,5.7,5.7,i===selected?m.color:'#553827');
      if(i===selected)halo(c,-447+i*19,-261,15,'#ffab50',.73);
    }
    c.restore();
    // Floating dust is intentionally quiet before the stylus is lowered.
    for(let i=0;i<33;i++){
      const x=(i*761.19+22*sin(t*.27+i))%W,y=(i*37+H-t*3.6%H)%H;
      if(x>209&&x<1300&&y>138&&y<870)continue;
      oval(c,x,y,1.6,1.4,'#ffecc68c');
    }
  }
  function choose(i){
    change=selected===i?0:1;selected=i;on=true;pos=0;
    if(hearing)startMusic();
  }
  function press(){on=!on;if(!on)hush()}
  function reset(){hush();selected=0;on=false;needle=0;pos=0;omega=0;change=0}
  return {
    title:'午夜唱片店',english:'Midnight records',moment:'00:12',
    note:'把夜晚，放在唱针下面。',
    caption:()=>on?records[selected].id+' · '+records[selected].name+'　/　'+(selected===1?'45':'33⅓')+' RPM':'把夜晚，放在唱针下面。',
    hint:'轻点唱片，或选一首曲子落针。想听旋律，再点「试听音乐」。',
    label:'一台复古唱机。点按画面、空格或回车落下唱针，再次操作收针。默认静音。',
    method:'唱片刻纹、纸标和悬在上方的唱臂分开绘制。转盘有启停惯性，光斑不跟着标签旋转，唱针会移到选中曲目的沟槽。三首小曲由浏览器实时合成，只在你点试听后响起。',
    formula:'唱臂转轴 + 转速缓动 + 固定高光 + 自制合成旋律',
    button:()=>on?'收起唱针':'落下唱针',icon:()=>on?'pause':'vinyl',
    init,paint,reset,press,choose,toggleSound,leave:hush,track:()=>selected,hearing:()=>hearing
  };
})();

