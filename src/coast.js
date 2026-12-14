scenes.coast=(()=>{
  // Each color is a pair of pigments from the two ends of the same evening.
  let mood=.14,old=-1,back,train,front;
  const dark=()=>segment(mood,.25,.9);
  const mix=(a,b)=>tint(a,b,mood);
  const r=rng(6553);
  const glints=Array.from({length:184},()=>[r(),r(),r(),r()]);
  function scenery(c){
    const r=rng(177);
    box(c,0,0,W,450,linear(c,0,0,0,450,
      mix('#5397ba','#091838'),[.38,mix('#edada3','#253c76')],
      [.74,mix('#ffb06d','#6c659b')],mix('#ffe0a1','#eb93a5')));
    c.save();c.globalAlpha=dark();
    for(let i=0;i<192;i++){
      const x=r()*W,y=r()*354,k=r()**5;
      oval(c,x,y,.9+k*1.25,.9+k*1.25,'#f9f3cfba');if(k>.83)speck(c,x,y,5,'#fffcde');
    }
    const mx=405,my=155-48*mood;
    halo(c,mx,my,111,'#fffad9',.3);
    c.save();c.translate(mx,my);c.rotate(.36);
    draw(c,'M17-26A31 31 0 1 0 25 19Q-16 28-15-6Q-12-27 17-26Z','#fff6d8');
    c.restore();c.restore();
    // The sun slips under the horizon; the reflection fades with it.
    const sx=995+60*mood,sy=303+mood*226;
    halo(c,sx,sy,362,'#ff943a',1-mood);
    halo(c,sx,sy,152,'#ffe3a4',1-mood);
    oval(c,sx,sy,61,61,'#fff8c9');
    // Broken strata of cumulus, drawn from soft upper lobes and hard undersides.
    function cloud(x,y,len,fat,a){
      c.save();c.translate(x,y);c.scale(len/500,fat/101);c.globalAlpha=a;
      const l=mix('#ffe8bf','#72679a'),h=mix('#f9957e','#263c75'),s=mix('#bf7b7d','#38427a');
      const d='M-67 5Q-30 1 23-1Q33-13 68-9Q76-23 97-19Q130-41 169-28Q200-89 260-75Q290-112 335-80Q388-75 389-45Q417-32 462-23L527 3Q340 5 299 9H248L233 6Z';
      c.save();c.translate(-6,6);draw(c,d,l);c.restore();
      draw(c,d,linear(c,0,-80,0,4,h,s,h));
      draw(c,'M12 1Q185-9 260-2Q223-15 176-13Q242-17 249-23L338-18Q398-5 498 1L329 1L258 4Z',l);
      box(c,148,16,203,3.2,l);box(c,-28,10,148,2,l);
      for(let i=0;i<9;i++)box(c,r()*400-65,r()*17+13,r()*94+10,2+r()*3,l);
      c.restore();
    }
    cloud(-269,194,842,167,.91);cloud(4,279,454,62,.72);
    cloud(1182,192,598,138,.85);cloud(1194,261,512,68,.94);
    cloud(534,220,238,21,.69);cloud(1047,322,454,45,.73);
    cloud(-47,370,913,53,.65);cloud(606,387,348,23,.69);
    for(let i=0;i<95;i++){
      const x=r()*W,y=183+223*r(),len=r()**3*140;
      if(x>940&&x<1080&&i%4)continue;
      c.save();c.globalAlpha=r()*.5;
      box(c,x,y,len,r()*2.5+1,mix('#fff9d5','#ef98bc'));c.restore();
    }
    const ridge=mix('#9b7185','#3a4778');
    draw(c,'M0 359L122 301L162 318L256 292L309 335L355 330L375 358L408 361L429 374L467 368L531 390L576 392L612 381L649 405L729 419L750 434H0Z',ridge);
    draw(c,'M564 432L615 419L694 414L731 410L768 418L807 413L865 430ZM1042 433L1100 416L1119 417L1156 396L1195 398L1235 390L1274 401L1396 338L1500 311V439H1140Z',mix('#c78682','#544977'));
    // Sea, low golden arc and engraved wavelets.
    box(c,0,430,W,368,linear(c,0,430,0,755,
      mix('#f5a472','#846a9a'),[.23,mix('#cb8b86','#435b8e')],
      [.56,mix('#5d8e9c','#254974')],mix('#204f69','#152c51')));
    box(c,0,430,W,3,mix('#fff0ad','#ffbdad'));
    for(let i=0;i<2550;i++){
      const x=r()*W,y=435+319*r(),n=(y-428)/325,col=r()>.45?'#fff5c3':'#102953';
      c.save(); c.globalAlpha=.07+r()*.31;
      box(c,x,y,1+(r()**2)*(20+110*n),.5+r()*(1+n*3.2),col);c.restore();
    }
    c.save();c.globalAlpha=1-dark();
    for(let i=0;i<490;i++){
      const a=r()**1.5,y=430+311*a,x=sx+(r()+r()-1)*(90+390*a);
      box(c,x,y,3+r()*34+r()*63*a,.4+r()*3.4,'#fff6be9c');
    }
    c.restore();
    // Peninsula, white-walled village and harbour lights.
    const earth=mix('#304965','#142442'),blue=mix('#507186','#1e3567');
    draw(c,'M0 265L79 283L133 324L207 365L256 367L311 390L350 391L414 416L463 427L481 451L552 451L563 479H0Z',blue);
    for(let i=0;i<120;i++){
      const x=r()*480,y=407+r()*68+x*.021;
      const w=9+r()*26,h=9+r()*27;
      box(c,x,y,w,h,r()>.6?mix('#e4a179','#41466a'):mix('#f8d08f','#2c3d65'));
      draw(c,'M'+(x-4)+' '+y+'l'+(w/2+4)+' -9l'+(w/2+4)+' 9Z',earth);
      box(c,x+3,y+5,4,5,r()>.35?mix('#bb6950','#ffdb88'):earth);
    }
    draw(c,'M0 391Q40 386 106 416Q170 401 215 440L254 454L301 473L366 465L491 485L607 488L617 495L485 500L469 513L415 510L348 521L325 536L213 539L257 550L228 552L0 591Z',earth);
    for(let i=0;i<200;i++){
      const x=r()*308, y=400+x*.26+r()*24;
      oval(c,x,y,4+r()*20,6+r()*16,earth);
    }
    for(let i=0;i<49;i++){
      const x=340+r()*232,y=481+r()*13;
      box(c,x,y,2+r()*4,2.6,r()>.46?'#ffe9a0':blue);
    }
    // Cape and lighthouse.
    draw(c,'M1076 510L1152 501L1182 484L1201 487L1240 467L1295 469L1319 455L1361 444L1408 442L1468 411L1500 424V549L1468 547L1412 534H1316L1268 517Z',mix('#39465f','#172847'));
    draw(c,'M1215 474Q1254 442 1285 461Q1330 434 1342 455L1272 466Z',blue);
    c.save();c.translate(1251,390);
    draw(c,'M-11 0H11L19 78H-19Z',mix('#fff3ca','#bec4cb'));
    draw(c,'M2 0H11L19 78H9Z',mix('#b77568','#6e769c'));
    draw(c,'M-13 20H13L15 41H-15Z',mix('#cb5342','#953b50'));
    box(c,-18,-5,36,7,earth); box(c,-11,-22,22,16,earth);
    box(c,-7,-19,14,12,'#fff6ad');
    draw(c,'M-17-22L0-35L17-22Z',earth);
    box(c,-1,-43,2,11,earth);box(c,-4,55,6,12,earth);c.restore();
    // A sailing boat catches the last light.
    c.save();c.translate(770,493);
    draw(c,'M-34 4H29L19 12H-20Z',earth);
    box(c,-2,-54,2.8,61,earth);draw(c,'M-6-53L-33-2H-6ZM4-41L21-2H4Z',mix('#fff2cf','#eab4b1'));c.restore();
    paper(c,1.4);
  }
  function carriage(c){
    const ink=mix('#192c3b','#0c1a31'),base=mix('#17605d','#124554'),shade=mix('#0e3b45','#0a2036');
    const cream=mix('#ffe4b3','#b8bdd0'),gold=mix('#fe9c4c','#e4845d');
    const roof=mix('#455262','#303955'),cloth=mix('#ccaa88','#737b99');
    function wheels(x){
      box(c,x-14,171,131,30,ink,5);
      for(let k=0;k<2;k++){
        const p=x+15+k*61;
        oval(c,p,196,21,21,'#102132');oval(c,p,196,14,14,roof);
        oval(c,p,196,8,8,ink);
      }
      box(c,x,188,91,11,shade,4);box(c,x-3,188,95,2,roof);
    }
    function pane(x,y,w,h,n,angle=false){
      box(c,x-3,y-3,w+6,h+6,ink,4);
      const light=segment(mood,.13+n*.066,.55+n*.069);
      const glass=linear(c,x,y,x+5,y+h,tint('#6596a3','#ffc165',light),tint('#e69b6e','#fff5ac',light),tint('#613d46','#ed9d4b',light));
      box(c,x,y,w,h,glass,3);
      box(c,x+1,y+2,w-2,4,mix('#fbd59c','#fff5d0'));box(c,x+5,y+7,w-10,2,'#3d335976');
      if(n%3>0)box(c,x+w*.65,y,2.3,h,'#2d3645ad');
      if(n%4===2) box(c,x+2,y+3,6.5,h-3,'#1f263f87');
      if(n%3===0) box(c,x,y+h-13,w,12,'#30243767');
      if(w>33){
        c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
        draw(c,'M'+(x+16)+' '+y+'h13l-33 '+h+'h-13Z','#fff6cf4f');
        draw(c,'M'+(x+34)+' '+y+'h5l-33 '+h+'h-5Z','#fff6cf2f');
        box(c,x,y+h*.68,w,2,'#26354885');c.restore();
      }
    }
    function body(offset,head){
      c.save();c.translate(offset,0);
      wheels(54);wheels(392);
      box(c,173,175,68,26,ink,4);box(c,263,173,96,24,ink,4);
      box(c,195,181,36,4,roof);box(c,282,180,53,3,roof);
      box(c,-1,8,533,165,shade,13);box(c,0,0,528,168,cream,10);
      box(c,3,18,522,9,base);box(c,2,96,524,69,base);
      box(c,1,101,525,5,gold);box(c,3,142,522,9,shade);
      box(c,3,157,522,3,cloth);box(c,2,163,525,6,ink);
      for(let i=0;i<2;i++){
        const a=19+419*i;
        box(c,a,28,70,135,shade,4);box(c,a+2,30,66,130,cloth);
        box(c,a+3,32,64,68,cream);
        box(c,a+2,96,66,64,base);box(c,a+2,101,66,5,gold);
        pane(a+8,39,21,51,1);pane(a+41,39,21,51,2);
        box(c,a+34,29,2.5,131,ink);box(c,a+27,120,3,13,cloth);box(c,a+40,120,3,13,cloth);
        box(c,a-1,160,71,5,cloth);
      }
      for(let i=0;i<6;i++) pane(102+56*i,37,44,51,i);
      box(c,236,115,51,16,shade,3);
      textAt(c,head?'C  0 2':'C  0 1',262,127,'bold 12px monospace',cream,'center');
      for(let i=0;i<11;i++)box(c,147+8*i,120,4,1.7,cloth);
      box(c,1,-4,528,19,ink,9);box(c,5,-8,519,16,roof,8);box(c,14,-7,504,2,cloth);
      for(let i=0;i<4;i++){
        const a=65+107*i;
        box(c,a,-20,64,13,ink,3);box(c,a-3,-24,68,6,roof,2);box(c,a+4,-17,56,2,cloth);
      }
      if(head){
        const x=512;c.translate(x,0);
        draw(c,'M0 3Q7-3 22-3H85Q114-1 117 27L125 140Q126 169 110 171H4Z',shade,ink,4);
        draw(c,'M0 9L92 6Q112 9 113 31L118 100H1Z',cream);
        box(c,3,7,103,22,ink,5);
        textAt(c,'海 岸',54,23,'bold 15px '+sans,'#ffe499','center');
        pane(8,38,40,51,1);pane(63,38,42,51,1);
        box(c,3,101,117,6,gold);box(c,6,149,112,9,ink,4);box(c,42,157,37,24,ink,3);
        for(const i of [21,99]){
          oval(c,i,127,12,12,ink);oval(c,i,127,8.5,8.5,'#fff2b0');
          halo(c,i,127,58,'#ffc65f',.25+.7*dark());
        }
        for(let i=0;i<5;i++)box(c,40,116+4*i,38,2,ink);
      }
      c.restore();
    }
    box(c,507,24,63,139,ink);box(c,526,28,26,129,roof);
    for(let i=0;i<5;i++) box(c,531+4*i,30,2,123,ink);
    body(0,false);body(547,true);
    // Pantographs meet the overhead wire instead of floating with the train.
    for (const x of [225,777]){
      c.save();c.translate(x,0);stroke(c,'M-42-15L28-55L-17-103L-83-55L-42-15L-28-55L-17-103M-56-104H25M-91-17H17',ink,5);c.restore();
    }
    paper(c,.68,-16,-25,1210,190);
  }
  function landscape(c){
    const r=rng(902);
    const iron=mix('#162b3d','#0b162e'),gloss=mix('#73515a','#21334e');
    c.lineJoin='round';c.lineCap='round';
    // Fine lines, power insulators and wooden utility poles frame the sky.
    for(const [a,y,h] of [[-147,145,-20],[-104,180,36],[-44,173,113]]){
      stroke(c,'M-45 '+a+'Q760 '+y+' 1570 '+h,iron,3);
    }
    for(const [x,y,w] of [[113,72,19],[1422,-16,18]]){
      box(c,x,y,w+2,854-y,iron,2);box(c,x+w-1,y,2,746,gloss);
      for(let k=0;k<2;k++){
        const h=y+20+42*k;
        box(c,x-53,h,138,7,iron);
        for(let j=0;j<4;j++){
          box(c,x-43+37*j,h-18,6,22,iron);box(c,x-47+37*j,h-14,14,5,iron);
        }
      }
      box(c,x-23,y+169,24,79,iron,6);box(c,x-25,y+179,25,6,gloss);
      stroke(c,'M'+x+' '+(y+157)+'q-50 -31 -17 42M'+(x+10)+' '+(y+87)+'l-50 -59',iron,4);
      draw(c,'M'+x+' 422h80v7h-80Z',iron);
      stroke(c,'M'+x+' 351l71 75M'+(x+62)+' 426v61',iron,4);
      for(let i=0;i<5;i++)box(c,x-3,247+94*i,w+8,4,iron);
    }
    stroke(c,'M-5 331Q540 489 1505 351M-5 345Q565 498 1505 373',iron,2.6);
    box(c,0,487,W,3.5,iron);
    for(let i=0;i<11;i++){
      const x=137*i,y=338+260*(x/1500)*(1-x/1500)+x*.024;
      box(c,x,y,1.8,490-y,iron);
    }
    // Platform and sea-facing guardrail.
    box(c,0,808,W,242,iron);
    box(c,0,812,W,11,gloss);box(c,0,829,W,6,iron);box(c,0,837,W,4,gloss);
    for(let i=0;i<45;i++) box(c,35*i,822,18,10,iron);
    box(c,0,861,W,3,gloss);
    for(let i=0;i<800;i++) {
      const x=r()*W,y=839+r()*151;
      box(c,x,y,2+r()*15,1+r()*2.5,gloss);
    }
    for(let i=0;i<1100;i++){
      const x=r()*W,h=28+r()*110+150*Math.pow(abs(x-750)/750,6),a=966+66*r();
      const n=r()*40-40;
      const col=r()>.18?iron:gloss;
      draw(c,'M'+x+' '+a+'q-7 -41 '+n+' '+(-h)+'q28 '+h*.75+' '+(5-n)+' '+h,col);
      if(i%6===0)oval(c,x+n,a-h,2.8,13,r()>.26?iron:gloss,-.57);
    }
    // A small platform sign with cut-metal fittings.
    c.save();c.translate(1319,735);box(c,-5,-151,12,296,iron);box(c,-3,-133,3,207,gloss);
    box(c,-91,-139,184,99,iron,6);box(c,-86,-134,174,89,mix('#f8e1b1','#e7d5b4'),3);
    box(c,-86,-81,174,8,mix('#b94537','#b45240'));
    textAt(c,'潮  岬',0,-92,'bold 33px '+sans,iron,'center');
    textAt(c,'S H I O M I S A K I',0,-53,'bold 12px monospace',iron,'center');
    c.restore();paper(c,.68,0,813,W,187);
  }
  function rebuild(){
    old=mood;
    const c=back.getContext('2d'),d=train.getContext('2d'),e=front.getContext('2d');
    c.clearRect(0,0,W,H);d.clearRect(0,0,train.width,train.height);e.clearRect(0,0,W,H);
    scenery(c);
    d.save();d.translate(13,110);carriage(d);d.restore();
    landscape(e);
  }
  function paint(c,t){
    if(mood!==old)rebuild();
    c.drawImage(back,0,0);
    for(const [x,y,k,b] of glints){
      const phase=.5+.5*sin(t*(1+k*1.8)+x*100);
      const a=y*124+439,px=970+(x-.5)*510+sin(t+4*y)*7;
      c.save();c.globalAlpha=phase*(.95-.68*dark());
      const col=dark()>.65?'#b5e0f7':'#fff9c6';
      box(c,px,a,b*(13+phase*18),1+2*k,col);
      if(b>.94&&phase>.72)speck(c,px,a,phase*9,col);c.restore();
    }
    // Small clues to distance: a beacon, three gulls, upper catenary cable.
    const power=.45+.48*sin(t*2);
    halo(c,1251,374,72,'#ffe3a4',dark()*(.45+power*.7));
    if(power>.54)speck(c,1251,374,15*power,'#fff8d0');
    c.save();c.globalAlpha=1-mood*.65;
    for(let i=0;i<4;i++){
      const a=(548+t*14+i*53)%(W+260)-60,y=184+sin(.7*t+i)*14-i*12;
      const z=8+sin(t*2+i*2)*5;
      c.save();c.translate(a,y);c.scale(.66+(i%2)*.33,.74);
      stroke(c,'M-24 -5Q-13 '+(-z)+' 0 4Q9 '+(-z)+' 22 -6','#322e47',3.7);c.restore();
    }
    c.restore();
    c.drawImage(front,0,0,W,550,0,0,W,550);
    const x=-85+90*mood+12*sin(t*.3);
    c.drawImage(train,x,483+sin(3.4*t)*.5);
    c.drawImage(front,0,550,W,450,0,550,W,450);
  }
  function set(v){mood=clamp(Math.round(v)/100)}
  function time(){
    const n=1062+Math.round(mood*61);
    return String(floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  }
  return {
    title:'海边末班车',english:'The last train home',
    note:'慢一点，等海也变成夜空。',
    hint:'拖动时间滑块，或在画面上左右滑动。看日光落下，车窗一盏盏亮起来。',
    label:'海边电车与暮色。左右拖动画面调节时间，或按空格切换日落和夜色。',
    method:'天空、海面和车厢共用一个时间值，却不同时入夜。太阳先沉入海里，车厢逐渐转暖，再让月亮、星星和灯塔浮现。水光和海鸟由另一只时钟驱动。',
    formula:'一个时间值 → 色彩插值 + 分段缓动 + 三层景深',
    init(){back=surface();train=surface(1240,340);front=surface()},
    reset(){mood=.14},paint,set,time,value:()=>Math.round(mood*100),
    press(){mood=mood>.5?0:1},begin(x){set(x/W*100)},move(x){set(x/W*100)}
  };
})();

