// Gallery controller. No fetch(), tracking, hosting or external dependencies.
const $=id=>document.getElementById(id);
const icons={
  vinyl:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M6 12a6 6 0 0 1 6-6M12 18a6 6 0 0 0 6-6',
  sound:'M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 5q7 7 0 14',
  note:'M10 17V5l10-2v12M10 10l10-2M10 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  snow:'M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4M21 14l-4 1 1 4M3 14l4 1-1 4M21 10l-4-1 1-4',
  breeze:'M3 8h11a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h5a3 3 0 1 1-3 3',
  play:'M7 4l12 8-12 8z',pause:'M8 5v14M16 5v14',
  code:'M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18',
  left:'M14.5 5l-7 7 7 7',right:'M9.5 5l7 7-7 7',close:'M5 5l14 14M5 19L19 5',
  heart:'M12 20C6 16 2 13 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 5-4 8-10 12Z',
  letter:'M2 10 12 2l10 8v11H2ZM2 10l10 6 10-6M2 21l7-7M22 21l-7-7',
  closeLetter:'M2 5h20v14H2zM2 5l10 9L22 5M2 19l7-7M22 19l-7-7',
  reset:'M4 11a8 8 0 1 1 2 7M3 4v7h7',
  save:'M12 2v13M7 10l5 5 5-5M4 14v6h16v-6'
};
const icon=name=>'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="'+icons[name]+'"/></svg>';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const canvas=$('post'),ctx=canvas.getContext('2d',{alpha:false}),keys=Object.keys(scenes);
const sheet=document.documentElement,dlg=$('notes');
let active,key,pristine,index=0,playing=!reduce.matches,elapsed=0,prevTick=0,frame=0,loaded=false;
let pointer=null,startPos=null,toastTimer=0;
const num=n=>String(n).padStart(2,'0');
function notify(s){
  $('toast').textContent=s;$('toast').hidden=false;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2300);
}
function download(blob,name){
  const a=document.createElement('a'),href=URL.createObjectURL(blob);
  a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(href),30000);
}
function still(){
  const snap=surface(1590,1180),c=snap.getContext('2d');
  box(c,0,0,1590,1180,'#fffcf4');c.drawImage(canvas,45,45);
  const ink=getComputedStyle(sheet).getPropertyValue('--accent');
  textAt(c,$('note').textContent,60,1126,'500 32px '+serif,'#2a2b22');
  textAt(c,active.english,1512,1111,'italic 700 47px PostSerif,serif',ink,'right');
  textAt(c,'MOTION POSTCARDS  /  '+$('moment').textContent,1512,1143,'18px monospace',ink,'right');
  snap.toBlob(b=>{if(b){download(b,'motion-'+key+'.png');notify('已生成明信片 PNG')}});
}
function keep(){
  let html=pristine.replace(/data-entry="[^"]+"/,'data-entry="'+key+'"');
  for(const k of keys){
    if(k===key)continue;
    const open='/* MP-START:'+k+' */',close='/* MP-END:'+k+' */';
    const a=html.indexOf(open),b=html.indexOf(close);
    if(a>=0&&b>a)html=html.slice(0,a)+html.slice(b+close.length);
  }
  download(new Blob([html],{type:'text/html;charset=utf-8'}),'motion-'+key+'.html');
  if(dlg.open)dlg.close();notify('已生成可以离线打开的互动卡');
}
function update(){
  if(!active)return;
  $('motion-icon').innerHTML=icon(playing?'pause':'play');
  $('motion-label').textContent=playing?'暂停动效':'播放动效';
  $('motion').setAttribute('aria-label',$('motion-label').textContent);
  $('motion').title=$('motion-label').textContent;
  $('vinyl-tools').hidden=key!=='vinyl';
  if(key==='vinyl'){
    $('note').textContent=active.caption();
    $('listen').innerHTML=icon(active.hearing()?'sound':'note')+(active.hearing()?'关闭声音':'试听音乐');
    $('listen').setAttribute('aria-pressed',String(active.hearing()));
    document.querySelectorAll('[data-track]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.track===active.track())));
  }
  if(key==='coast'){
    const t=active.time(),v=active.value();
    $('moment').textContent=t;$('dial-time').textContent=t;$('hour').value=v;
    $('hour').setAttribute('aria-valuetext',t);
    // Let the ink shade, setting and line of verse change along with the sea.
    sheet.style.setProperty('--accent',tint('#a64532','#1d427e',v/100));
    $('english').style.letterSpacing=(-.021+v*.00054)+'em';
    $('note').textContent=v>69?'海收起了太阳，列车载着星光。':v>37?'灯亮了，海风也凉了。':active.note;
  }else{
    $('action').innerHTML=icon(active.icon())+'<span>'+active.button()+'</span>';
    if(key==='letter')$('action').setAttribute('aria-expanded',String(active.icon()==='closeLetter'));
    else $('action').removeAttribute('aria-expanded');
  }
}
function render(dt=0){
  if(!loaded||!active)return;
  ctx.save();active.paint(ctx,elapsed,dt,playing);ctx.restore();
}
function tick(now){
  if(!playing||document.hidden||dlg.open){frame=0;return}
  if(!prevTick||now-prevTick>=1000/30-1){
    const dt=prevTick?Math.min(.15,(now-prevTick)/1000):0;prevTick=now;
    elapsed+=dt;render(dt);
  }
  frame=requestAnimationFrame(tick);
}
function schedule(){
  cancelAnimationFrame(frame);prevTick=0;
  if(loaded&&playing&&!document.hidden&&!dlg.open)frame=requestAnimationFrame(tick);
}
function select(i){
  if(pointer!==null){active.end?.(false,playing);pointer=null}
  if(active&&active!==scenes[keys[(i+keys.length)%keys.length]])active.leave?.();
  index=(i+keys.length)%keys.length;key=keys[index];active=scenes[key];
  sheet.dataset.card=key;sheet.style.removeProperty('--accent');$('english').style.removeProperty('letter-spacing');
  $('wipe-cursor').hidden=true;
  $('issue').textContent=keys.length>1?num(index+1)+' / '+num(keys.length):'POSTCARD '+({rain:'01',coast:'02',letter:'03',vinyl:'04',snow:'05',wheat:'06'})[key];
  $('title').textContent=active.title;$('english').textContent=active.english;
  $('moment').textContent=active.moment||active.time();$('note').textContent=active.note;
  $('instruction').textContent=active.hint;
  $('dial').hidden=key!=='coast';$('single').hidden=key==='coast';
  canvas.setAttribute('aria-label',active.label);
  $('method-title').textContent=active.title;$('method').textContent=active.method;
  $('formula').textContent=active.formula;
  document.querySelectorAll('.thumb').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===index)));
  update();render();schedule();
}
function act(){
  active.press(playing);update();render();
}
function pause(){
  playing=!playing;if(!playing)active.leave?.();update();
  if(!playing)render();
  schedule();
}
function map(e){
  const b=canvas.getBoundingClientRect();
  return [clamp((e.clientX-b.left)/b.width)*W,clamp((e.clientY-b.top)/b.height)*H];
}
function cursor(e){
  const el=$('wipe-cursor');
  if(key!=='rain'||e.pointerType==='touch'){el.hidden=true;return}
  const [x,y]=map(e);el.hidden=false;el.style.left=x/W*100+'%';el.style.top=y/H*100+'%';
}
function pointerEnd(e){
  if(e.pointerId!==pointer)return;
  if(e.type==='pointerup'&&Math.hypot(e.clientX-startPos[0],e.clientY-startPos[1])<15){
    if(key==='letter'||key==='vinyl')act();
    if(active.tap)active.tap(...map(e),playing);
  }
  active.end?.(e.type==='pointerup',playing);pointer=null;
  if(key==='wheat'||key==='snow'){update();render()}
  if(e.type!=='pointerup'||e.pointerType==='touch')$('wipe-cursor').hidden=true;
}
function listen(){
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||pointer!==null)return;
    pointer=e.pointerId;startPos=[e.clientX,e.clientY];canvas.setPointerCapture(pointer);cursor(e);
    active.begin?.(...map(e));if(key==='coast')update();render();
  });
  canvas.addEventListener('pointermove',e=>{
    cursor(e);if(e.pointerId!==pointer)return;
    active.move?.(...map(e));if(key==='coast')update();if(!playing)render();
  });
  canvas.onpointerleave=()=>$('wipe-cursor').hidden=true;
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,pointerEnd);
  canvas.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)act()}
  });
  window.addEventListener('keydown',e=>{
    if(e.target===$('hour')||dlg.open||e.altKey||e.ctrlKey||e.metaKey||keys.length===1)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(index+(e.key==='ArrowRight'?1:-1))}
  });
  $('listen').onclick=async()=>{
    const scene=active;
    try{await scene.toggleSound();if(active===scene){update();render()}}
    catch(e){scene.leave?.();notify('此浏览器无法试听，画面仍可继续互动。');update()}
  };
  document.querySelectorAll('[data-track]').forEach(el=>el.onclick=()=>{
    active.choose(+el.dataset.track);update();render();
  });
  $('action').onclick=act;$('motion').onclick=pause;$('save').onclick=still;$('keep').onclick=keep;$('single-keep').onclick=keep;
  $('reset').onclick=()=>{active.reset();update();render();notify('已回到最初的画面')};
  $('hour').oninput=e=>{active.set(e.target.valueAsNumber);update();render()};
  $('prev').onclick=()=>select(index-1);$('next').onclick=()=>select(index+1);
  $('about').onclick=()=>{dlg.showModal();schedule()};
  $('close').onclick=()=>dlg.close();
  dlg.addEventListener('close',schedule);
  dlg.addEventListener('click',e=>{if(e.target===dlg){
    const rect=dlg.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dlg.close();
  }});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){active.leave?.();update()}
    schedule();
  });
  window.addEventListener('pagehide',()=>active.leave?.());
  reduce.addEventListener('change',e=>{if(e.matches&&playing)pause()});
}
function shelf(){
  if(keys.length===1){document.querySelector('.index').hidden=true;return}
  const small=surface(330,220),c=small.getContext('2d');
  keys.forEach((k,i)=>{
    const scene=scenes[k],el=document.createElement('button');
    el.className='thumb';
    ctx.save();scene.paint(ctx,0,0,false);ctx.restore();
    c.imageSmoothingQuality='high';c.drawImage(canvas,0,0,330,220);
    const img=new Image();img.src=small.toDataURL('image/jpeg',.92);img.alt='';
    el.appendChild(img);
    const copy=document.createElement('div');copy.className='thumb-copy';
    copy.innerHTML='<span>'+num(i+1)+'</span><strong>'+scene.title+'</strong>';
    el.append(copy);el.setAttribute('aria-label',scene.title);
    el.onclick=()=>{select(i);
      if(innerWidth<=760&&$('post').getBoundingClientRect().top<6)
        window.scrollTo({top:0,behavior:playing?'smooth':'instant'});
    };$('choices').append(el);
  });
}
async function boot(){
  pristine='<!doctype html>\n'+sheet.outerHTML;
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
  try{
    await Promise.all([
      ...keys.map(k=>scenes[k].init()),
      document.fonts.load('italic 700 40px PostSerif'),
      document.fonts.load('40px Hand')
    ]);
    loaded=true;shelf();listen();select(Math.max(0,keys.indexOf(sheet.dataset.entry)));
    $('veil').classList.add('off');sheet.dataset.ready='true';
  }catch(err){console.error(err);$('veil').textContent='这张卡没能打开，请用新版浏览器重试。'}
}
document.addEventListener('DOMContentLoaded',boot,{once:true});

