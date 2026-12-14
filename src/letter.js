scenes.letter=(()=>{
  let table,letter,seed,stamp,pocket,flap,sealed=true,progress=0;
  const r=rng(22),petals=Array.from({length:9},()=>[r()*W,r()*H,r(),r()]);
  function wax(c){
    c.save();c.translate(0,37);
    const edge=new Path2D();
    for(let i=0;i<=90;i++){
      const a=i/90*TAU,l=68+2.1*sin(a*9)+2.7*sin(a*5)+1.2*sin(a*13);
      edge.lineTo(l*cos(a),l*sin(a));
    }
    c.save();c.shadowColor='#793b21a8';c.shadowOffsetX=3;c.shadowOffsetY=7;c.shadowBlur=8;
    draw(c,edge,linear(c,-40,-50,33,60,'#fa9474','#ca5246','#9b332c'),'#ae4135',1.6);c.restore();
    oval(c,0,0,58,57,'#ffb495');
    oval(c,0,-2,57,57,radial(c,-22,-20,90,'#9e302c','#e36d5c'));
    c.beginPath();c.arc(0,0,49,0,TAU);c.lineWidth=2.5;c.strokeStyle='#ffbd941a';c.stroke();
    c.beginPath();c.arc(0,0,53,0,TAU);c.strokeStyle='#842e28';c.stroke();
    c.lineCap='round';c.lineJoin='round';
    function badge(col){
      stroke(c,'M-10 36Q15 20 9-9M7 15Q-14 15-24-7Q-2-7 7 15M5 24Q24 25 29 7Q10 9 5 24',col,3.5);
      c.save();c.translate(8,-16);
      for(let i=0;i<5;i++){c.rotate(TAU/5);draw(c,'M0 0Q-17-18 0-19Q14-17 0 0Z',col)}
      oval(c,0,0,5,5,'#af3d33');c.restore();
      for(let i=0;i<15;i++)oval(c,44*cos(TAU*i/15),44*sin(TAU*i/15),1.9,1.9,col);
    }
    c.save();c.translate(1,3);badge('#8a332b');c.restore();badge('#f9ae86');c.restore();
  }
  function envelope(c){
    c.lineJoin='round';
    draw(c,'M-400-218L-9 64L-400 222Z',linear(c,-390,-218,-80,201,'#ffedd1','#ebc799','#d2af82'));
    draw(c,'M400-218L7 64L400 222Z',linear(c,130,-90,308,230,'#dfbc8c','#f7dbb4'));
    c.save();c.shadowColor='#75492766';c.shadowOffsetY=-1;c.shadowBlur=8;
    draw(c,'M-400 221L-70 2Q0-42 70 2L400 221Z',linear(c,0,-42,0,218,'#feedd1','#f3d7af'),'#fff3d5',1.9);
    c.restore();
    // Airmail striping is deliberately imperfect, like ink on folded paper.
    for(let i=0;i<27;i++){
      const x=-393+i*29;
      draw(c,'M'+x+' 215l9 -14h17l-9 14Z',i%2?'#4d827e':'#ca6b4c');
    }
    stroke(c,'M-384 192H383','#ae885789',1);
    textAt(c,'MOTION  POST  •  SPRING  /  03',0,167,'bold 16px monospace','#916950','center');
    paper(c,1.5,-400,112,800,108);
  }
  function lid(c){
    c.save();c.shadowColor='#72452460';c.shadowOffsetY=9;c.shadowBlur=14;
    draw(c,'M-399-218H399L33 53Q0 77-33 53Z',linear(c,-112,-220,19,49,'#fff0d5','#efd5ae','#f2dfbd'),'#f7e6c4',2);
    c.restore();
    stroke(c,'M-364-207L-26 43Q0 61 26 43L364-207','#ac714658',2);
    c.save();c.clip(new Path2D('M-399-218H399L33 53Q0 77-33 53Z'));paper(c,1.45,-400,-218,800,303);c.restore();
    textAt(c,'For you',0,-80,'78px Hand,cursive','#765441','center');
    stroke(c,'M-99-66Q-16-73 86-66','#875d3c99',1.5);
  }
  function card(c){
    box(c,0,0,730,519,linear(c,0,2,698,502,'#fffdf1','#fff9e6','#faebca'),3);
    c.strokeStyle='#bd97784d';c.lineWidth=1.4;c.strokeRect(15,15,700,488);
    for(let i=0;i<8;i++)box(c,57,100+i*49,607,1.2,'#9fa6a24f');
    textAt(c,'Dear friend,',59,94,'59px Hand,cursive','#8b5140');
    textAt(c,'春天经过我的窗台，',70,201,'500 41px '+serif,'#483b32');
    textAt(c,'我留了一朵，寄给你。',70,274,'500 41px '+serif,'#483b32');
    textAt(c,'Yours,  April',376,399,'59px Hand,cursive','#8b5140');
    stroke(c,'M379 415Q495 404 608 416','#8b514080',1.5);
    // Postmark and small pressed fern.
    c.save();c.translate(603,91);c.rotate(.18);c.globalAlpha=.69;
    for(const a of [45,51]){
      c.beginPath();c.arc(0,0,a,0,TAU);c.strokeStyle='#936350';c.lineWidth=2.4;c.stroke();
    }
    for(let i=0;i<3;i++)stroke(c,'M-103 '+(-13+i*11)+'q14 -8 35 0 t35 0','#936350',2.1);
    textAt(c,'04 • 05',0,5,'bold 15px monospace','#8b5140','center');
    textAt(c,'S P R I N G',0,-16,'bold 9px monospace','#8b5140','center');
    textAt(c,'✳',0,29,'21px '+serif,'#8b5140','center');c.restore();
    box(c,0,320,730,11,linear(c,0,320,0,331,'#914b2400','#85553017','#ffffff85'));
    paper(c,1.55,0,0,730,519);
  }
  function flower(c){
    const rand=rng(1996);
    c.lineCap='round';
    stroke(c,'M0 0Q43 87-13 250Q-32 307-31 356','#586028',6);
    stroke(c,'M-3 6Q40 89-16 250Q-35 307-33 354','#a5a85c',2.5);
    for(const [x,y,a,n] of [[8,145,-.9,1.17],[-14,249,.49,.94],[-2,218,-.77,.73],[12,92,.88,.8]]){
      c.save();c.translate(x,y);c.rotate(a);c.scale(n,n);
      draw(c,'M0 0Q-36-26 0-101Q14-54 9-31Q5-14 0 0Z',linear(c,-15,-22,11,-62,'#87954c','#4f692d','#9b9a51'));
      stroke(c,'M0 0Q-8-55 0-97','#c4b76a',1.5);
      for(let j=0;j<7;j++)stroke(c,'M-3 '+(-8-j*9)+'l-8 -17','#b1a855a8',.9);
      c.restore();
    }
    for(let i=0;i<11;i++){
      c.save();c.rotate(i*TAU/11+.10*rand());c.scale(.87+rand()*.2,.88+rand()*.21);
      const p='M-6 0Q-38-39-27-91Q-21-117-7-100Q9-116 18-93Q35-100 24-57Q16-25 6 2Z';
      draw(c,p,linear(c,0,-105,0,-3,i%3?'#f69884':'#ffb296','#d94e54','#9d253b'),'#b73644ae',1.2);
      for(let j=0;j<9;j++){
        const xx=-19+j*4.4;
        stroke(c,'M0 -4Q'+(xx*.6)+' -35 '+xx+' '+(-69-rand()*32),j%2?'#f7a5828c':'#94313e64',.85+rand());
      }
      c.restore();
    }
    oval(c,0,0,27,24,'#aa4a28');
    for(let i=0;i<148;i++){
      const a=i/148*TAU*15,k=27*Math.sqrt(i/148);
      oval(c,cos(a)*k,sin(a)*k,1.7+rand()*1.65,2.7,['#ffcf66','#e38f2a','#fbb539','#9d4f25'][floor(rand()*4)]);
    }
  }
  async function init(){
    table=await picture('@@GARDEN@@');
    function cache(w,h,fn,x,y){
      const s=surface(w,h),c=s.getContext('2d');c.translate(x,y);fn(c);return s;
    }
    letter=cache(730,519,card,0,0);seed=cache(282,495,flower,143,126);
    stamp=cache(204,207,wax,100,65);pocket=cache(820,461,envelope,410,225);
    flap=cache(846,330,lid,423,226);
  }
  function paint(c,t,dt,animate){
    progress=animate?clamp(progress+dt*(sealed?-.83:.53)):(sealed?0:1);
    const p=progress,lift=segment(p,.2,.64),flip=segment(p,.445,.766),wind=segment(p,.57,.99);
    c.drawImage(table,0,0,W,H);
    c.save();c.translate(747-35*lift,508+219*lift+(1-lift)*3*sin(1.1*t));
    c.rotate(-.069+.087*lift+.002*sin(.9*t));c.lineJoin='round';
    c.save();c.shadowColor='#51412169';c.shadowOffsetX=14;c.shadowOffsetY=22;c.shadowBlur=36;
    box(c,-400,-218,800,440,linear(c,-221,-196,44,91,'#c9a279','#dab489'),3);c.restore();
    const fold=cos(PI*segment(p,0,.33));
    if(fold<0){
      c.save();c.translate(0,-218);c.scale(1,fold);
      draw(c,'M-400 0H400L28 273Q0 293-28 273Z',linear(c,0,0,0,280,'#cfac80','#ebc795'),'#f7dcbc',3);
      c.restore();
    }
    if(p>.13){
      // The note slides out first, then the upper third opens about a paper crease.
      const y=-201-294*lift,angle=cos(PI*flip);
      c.save();c.translate(-365,y);c.rotate(-.018*lift);
      c.save();c.shadowColor='#72533850';c.shadowBlur=18;c.shadowOffsetX=4;c.shadowOffsetY=6;
      c.drawImage(letter,0,179,730,340,0,0,730,340);c.restore();
      c.save();
      if(angle>0){
        c.scale(1,angle);
        box(c,0,0,730,179,linear(c,0,0,0,179,'#ffefd4','#f8e4c9'));
        box(c,0,175,730,3,'#b98c6252');paper(c,1,0,0,730,177);
      }else{
        c.scale(1,-angle);c.drawImage(letter,0,0,730,179,0,-179,730,179);
        box(c,0,-4,730,6,'#d5ac7530');
      }
      c.restore();c.restore();
    }
    c.drawImage(pocket,-410,-225);
    if(fold>0){
      c.save();c.translate(0,-218);c.scale(1,fold);c.translate(0,218);
      c.drawImage(flap,-423,-226);
      c.save();c.translate(0,37);
      const pop=1+.012*sin(t*2.2)+.05*segment(p,0,.10);
      c.scale(pop,pop);c.drawImage(stamp,-100,-102);c.restore();c.restore();
    }
    if(p>.52){
      // The flower takes a separate, delayed path: lifted tip, drift, then descent.
      c.save();
      const a=segment(p,.52,.69),s=sin(wind*PI);
      c.globalAlpha=a;c.translate(182+311*wind+53*s,-399+233*wind-114*s);
      c.rotate(.42-.23*wind+.15*s*sin(wind*PI*2));
      c.scale(.72+.22*a,.72+.22*a);
      c.shadowColor='#6a481e61';c.shadowOffsetX=6+8*s;c.shadowOffsetY=9+17*s;c.shadowBlur=7+23*s;
      c.drawImage(seed,-143,-126);c.restore();
    }
    c.restore();
    for(const [x,y,n,k] of petals){
      const px=(x+t*(20+n*14)+69*sin(t*.43+7*k))%(W+130)-65;
      const py=(y+t*(11+9*k)+44*sin(t*.63+x))%(H+130)-65;
      if(px>338&&px<1120&&py>120&&py<900)continue;
      c.save();c.translate(px,py);c.rotate(t*.4+6*n);c.scale(.72+.65*n,.76+.22*sin(t+k));
      c.shadowColor='#7e562747';c.shadowOffsetY=7;c.shadowBlur=7;
      draw(c,'M0 0Q-19-19-7-32Q-3-39 0-32Q9-41 12-24Q12-8 0 0Z',linear(c,-8,-33,3,-2,'#fff1e5','#ffcac3','#d98e7e'));
      c.restore();
    }
  }
  return {
    title:'纸上春风',english:'A letter in bloom',moment:'10:06',
    note:'有一封信，走了整整一个春天。',
    hint:'轻触信封的火漆印，展开信纸。再轻触一次，把春天收进口袋。',
    label:'春天的绿木桌上放着一封信。轻触或按空格，打开或收起信纸和压花。',
    method:'先让封口绕折痕翻转，在它侧对视线时交换前后层。信纸抽出后才展开上半页。压花晚半拍落下，花与桌面的距离由阴影的大小表现。',
    formula:'封口翻转 → 抽出纸张 → 展开折页 → 压花飘落',
    button:()=>sealed?'拆开信封':'收好信纸',icon:()=>sealed?'letter':'closeLetter',
    init,paint,reset(){sealed=true;progress=0},press(){sealed=!sealed}
  };
})();

