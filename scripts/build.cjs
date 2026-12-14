// No bundler or network. node scripts/build.cjs emits 7 local, self-contained HTML files.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'), read=f=>fs.readFileSync(path.join(root,f),'utf8');
const asset=(file,type)=>'data:'+type+';base64,'+fs.readFileSync(path.join(root,'assets',file)).toString('base64');
const css=read('src/style.css')
  .replace('@@FACE@@',()=>asset('CormorantGaramond_700Bold_Italic.ttf','font/ttf'))
  .replace('@@HAND@@',()=>asset('Caveat_400Regular.ttf','font/ttf'));
const notices=[read('LICENSE'),...['OFL-Cormorant.txt','OFL-Caveat.txt'].map(f=>read('assets/'+f))].join('\n\n').replaceAll('--','- -');
const files=['rain','coast','letter','vinyl','snow','wheat'];
fs.mkdirSync(path.join(root,'postcards'),{recursive:true});
function bundle(keys,file) {
  const js=keys.map(k=>'/* MP-START:'+k+' */\n'+read('src/'+k+'.js')+'\n/* MP-END:'+k+' */').join('\n')
    .replace('@@NIGHT@@',()=>asset('night.webp','image/webp'))
    .replace('@@GARDEN@@',()=>asset('garden.webp','image/webp'))
    .replace('@@VINYL@@',()=>asset('vinyl.webp','image/webp'))
    .replace('@@SNOW@@',()=>asset('snow.webp','image/webp'))
    .replace('@@WHEAT@@',()=>asset('wheat.webp','image/webp'));
  const html=read('src/page.html')
    .replace('@@ENTRY@@',()=>keys.length===1?keys[0]:'vinyl')
    .replace('@@CSS@@',()=>css)
    .replace('@@SHARED@@',()=>read('src/shared.js'))
    .replace('@@SCENES@@',()=>js)
    .replace('@@APP@@',()=>read('src/app.js'))
    .replace('@@NOTICES@@',()=>notices);
  if(/@@\w+@@/.test(html)) throw Error('Unresolved build token.');
  fs.writeFileSync(path.join(root,file),html);
  console.log(file, (Buffer.byteLength(html)/1048576).toFixed(2)+' MiB');
}
bundle(files,'MotionPostcards-Vol2.html');
for(const key of files) bundle([key],'postcards/'+key+'.html');

