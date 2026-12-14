// Shared studio. Work in an invariant 1500 × 1000 coordinate system.
// The gallery only repaints the visible card; each scene keeps its own local state.
const W = 1500, H = 1000, TAU = 2 * Math.PI;
const serif = '"Songti SC","STSong","Noto Serif CJK SC","SimSun",serif';
const sans = '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
const {sin,cos,floor,PI,pow,abs,min,max} = Math;
const clamp = (x,a=0,b=1) => min(b,max(a,x));
const lerp = (a,b,x) => a+(b-a)*x;
const smooth = x => (x=clamp(x),x*x*(3-2*x));
const segment = (x,a,b) => smooth((x-a)/(b-a));
function rng(seed){
  return () => ((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
}
function surface(w=W,h=H){
  const canvas=document.createElement('canvas');
  canvas.width=w; canvas.height=h;
  return canvas;
}
async function picture(url){
  const img=new Image();
  img.src=url;
  await img.decode();
  return img;
}
function tint(a,b,p){
  const ch = (i) => Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),clamp(p)));
  return 'rgb('+ch(1)+','+ch(3)+','+ch(5)+')';
}
function stops(grad,colors){
  colors.forEach((c,i)=> Array.isArray(c)?grad.addColorStop(c[0],c[1]):grad.addColorStop(i/(colors.length-1),c));
  return grad;
}
const linear=(c,x,y,xx,yy,...colors)=>stops(c.createLinearGradient(x,y,xx,yy),colors);
const radial=(c,x,y,r,...colors)=>stops(c.createRadialGradient(x,y,0,x,y,r),colors);
function box(c,x,y,w,h,fill,r=0){
  c.fillStyle=fill;
  if(!r) {c.fillRect(x,y,w,h);return}
  c.beginPath(); c.roundRect(x,y,w,h,r); c.fill();
}
function oval(c,x,y,rx,ry,fill,angle=0){
  c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();
}
function draw(c,d,fill,stroke,width=1){
  const p=typeof d==='string'?new Path2D(d):d;
  if(fill) {c.fillStyle=fill; c.fill(p)}
  if(stroke) {c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p)}
}
function stroke(c,p,color,w=1){draw(c,p,null,color,w)}
function textAt(c,text,x,y,font,fill,align='left'){
  c.font=font;c.textAlign=align;c.fillStyle=fill;c.fillText(text,x,y);
}
// A deterministic grain tile avoids frame-to-frame noise and large texture files.
const grain=(()=>{
  const s=surface(383,317), c=s.getContext('2d'), m=c.createImageData(s.width,s.height),r=rng(5231);
  for(let i=0;i<m.data.length;i+=4){
    const v=r()>.5?247:24;m.data.set([v,v,v,Math.round(28*r()*r())],i);
  }
  c.putImageData(m,0,0); return s;
})();
function paper(c,opacity=1,x=0,y=0,w=W,h=H){
  c.save(); c.globalAlpha*=opacity; c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(x,y,w,h); c.restore();
}
function halo(c,x,y,r,col,alpha=1) {
  if(alpha<.005) return;
  c.save();c.globalAlpha*=alpha;c.globalCompositeOperation='screen';
  box(c,x-r,y-r,2*r,2*r,radial(c,x,y,r,col,'rgba(0,0,0,0)'));c.restore();
}
function speck(c,x,y,r,color) {
  c.save();c.translate(x,y);c.scale(r,r);
  draw(c,'M0-1 Q.02-.03 .82 0Q.02 .03 0 1Q-.02 .03 -.82 0Q-.02-.03 0-1Z',color);
  c.restore();
}

