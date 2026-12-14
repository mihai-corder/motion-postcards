// Optional release checks. The finished cards themselves do not require Playwright.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),assert=require('node:assert/strict'),os=require('node:os');
const root=path.join(__dirname,'..');
const local=file=>pathToFileURL(path.resolve(root,file)).href;
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'motion-postcards-'));
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})});
  const problems=[];
  async function open(options={},file='MotionPostcards-Vol2.html'){
    const p=await browser.newPage({offline:true,acceptDownloads:true,reducedMotion:'reduce',viewport:{width:1366,height:768},...options});
    p.on('request',req=>{if(/^https?:/.test(req.url()))problems.push('External request: '+req.url())});
    p.on('pageerror',err=>{console.error(err.message);problems.push(err.message)});
    // Only a direct user click should create a synthesizer. Tap its output through an analyser.
    await p.addInitScript(()=>{
      window.synthCount=0;window.meter=null;
      const AC=window.AudioContext;
      window.AudioContext=class extends AC{
        constructor(...a){super(...a);window.synthCount++}
        createGain(){
          const g=super.createGain(),connect=g.connect.bind(g),self=this;
          g.connect=(target,...rest)=>{
            if(target===self.destination){
              const meter=self.createAnalyser();meter.fftSize=2048;connect(meter);window.meter=meter;
            }
            return connect(target,...rest);
          };
          return g;
        }
      };
    });
    await p.goto(local(file));await p.waitForSelector('html[data-ready=true]',{timeout:12000});return p;
  }
  const pixels=(p)=>p.evaluate(()=>{
    const c=document.createElement('canvas');c.width=150;c.height=100;
    const ctx=c.getContext('2d');ctx.drawImage(document.querySelector('#post'),0,0,150,100);
    const a=ctx.getImageData(0,0,150,100).data;let h=0;
    for(let i=0;i<a.length;i+=3)h=Math.imul(h^a[i],16777619);return h;
  });
  const current=p=>p.evaluate(()=>document.documentElement.dataset.card);
  async function download(p,id){
    console.log('Check download',await current(p),id);
    const [dl]=await Promise.all([p.waitForEvent('download',{timeout:13000}),p.click(id)]);
    const name=path.join(tmp,dl.suggestedFilename());await dl.saveAs(name);return name;
  }
  try{
    let p=await open();
    assert.equal(await current(p),'vinyl');assert.equal(await p.locator('.thumb').count(),6);
    await p.click('.thumb:first-child');assert.equal(await current(p),'rain');
    const first=await pixels(p);await p.waitForTimeout(320);assert.equal(await pixels(p),first);
    const b=await p.locator('#post').boundingBox();const y=b.y+b.height*.44;
    await p.mouse.move(b.x+24,y);await p.mouse.down();await p.mouse.move(b.x+b.width-48,y,{steps:14});await p.mouse.up();
    assert.notEqual(first,await pixels(p));await p.click('#reset');assert.equal(first,await pixels(p));
    await p.press('#post','Space');assert.notEqual(first,await pixels(p));
    const png=fs.readFileSync(await download(p,'#save'));
    assert.equal(png.readUInt32BE(16),1590);assert.equal(png.readUInt32BE(20),1180);
    console.log('PASS • offline + reduced motion, mouse stroke, reset, keyboard heart, 1590×1180 PNG');
    for(const k of ['rain','coast','letter','vinyl','snow','wheat']){
      assert.equal(await current(p),k);
      if(k==='vinyl'){await p.close();p=await open()} // Isolate the two groups of downloads.
      const image=fs.readFileSync(await download(p,'#save'));
      assert.equal(image.readUInt32BE(16),1590);assert.equal(image.readUInt32BE(20),1180);
      await p.click('#about');assert(await p.locator('dialog').isVisible());
      const file=await download(p,'#keep');assert.equal(path.basename(file),'motion-'+k+'.html');
      const q=await open({},file);assert.equal(await current(q),k);assert.equal(await q.locator('.thumb').count(),0);
      const prior=await pixels(q);await q.press('#post','Enter');assert.notEqual(await pixels(q),prior);
      await q.close();
      const source=await open({},'postcards/'+k+'.html');assert.equal(await current(source),k);await source.close();
      if(k==='coast'){
        await p.press('#hour','Home');assert.equal(await p.inputValue('#hour'),'0');
        assert.equal(await p.innerText('#dial-time'),'17:42');const dawn=await pixels(p);
        await p.press('#hour','End');assert.equal(await p.innerText('#dial-time'),'18:43');
        assert.notEqual(await pixels(p),dawn);assert.equal(await current(p),'coast');
      }
      if(k==='letter'){
        const closed=await pixels(p);await p.click('#post');assert.notEqual(await pixels(p),closed);
        await p.press('#post','Space');assert.equal(await pixels(p),closed);
      }
      if(k==='vinyl'){
        const labels=[];
        for(let i=0;i<3;i++){
          await p.click('[data-track="'+i+'"]');labels.push(await pixels(p));
          assert.equal(await p.getAttribute('[data-track="'+i+'"]','aria-pressed'),'true');
        }
        assert.equal(new Set(labels).size,3);assert.equal(await p.evaluate(()=>window.synthCount),0);
        await p.click('#listen');await p.waitForTimeout(380);
        assert.equal(await p.evaluate(()=>window.synthCount),1);assert.equal(await p.getAttribute('#listen','aria-pressed'),'true');
        const output=()=>p.evaluate(()=>{const wave=new Float32Array(2048);window.meter.getFloatTimeDomainData(wave);return Math.max(...wave.map(Math.abs))});
        for(let i=0;i<3;i++){
          await p.click('[data-track="'+i+'"]');await p.waitForTimeout(380);
          const peak=await output();assert.ok(peak>.001&&peak<1,'audible output '+peak);
          console.log('PASS • opt-in track '+(i+1)+' peak: '+peak.toFixed(4));
        }
        await p.click('#action');assert.equal(await p.getAttribute('#listen','aria-pressed'),'false');
      }
      if(k==='snow'){
        const initial=await pixels(p),stages=[];
        for(let i=0;i<3;i++){await p.click('#action');stages.push(await pixels(p))}
        assert.equal(new Set(stages).size,3);assert.equal((await p.innerText('#action')).trim(),'扫去积雪');
        await p.click('#action');assert.equal(await pixels(p),initial);
      }
      if(k==='wheat'){
        const original=await pixels(p);await p.locator('#post').click({position:{x:105,y:307}});
        const left=await pixels(p);await p.locator('#post').click({position:{x:555,y:307}});
        assert.equal(new Set([original,left,await pixels(p)]).size,3);
      }
      await p.press('#post','ArrowRight');
    }
    console.log('PASS • independent HTML exports and 6 packaged cards reopen offline, slider endpoints, letter, keyboard navigation');
    const standaloneRain=await download(p,'#single-keep');assert.ok(fs.statSync(standaloneRain).size>100000);
    for(const width of [320,360,375,390,412,600,760,768,1024,1241,1366,1440,1920]){
      await p.setViewportSize({width,height:width===1366?768:width===320?680:844});
      for(let j=0;j<6;j++){
        const geometry=await p.evaluate(()=>{
          const g=el=>el.getBoundingClientRect();
          const parts=[...document.querySelectorAll('.thumb,#post,.savebar,.tool,.nameplate')];
          const texts=[...document.querySelectorAll('.thumb-copy strong')].map(g);
          const clips=texts.some((a,i)=>texts.some((b,j)=>i!==j&&a.right>b.left&&a.left<b.right&&a.bottom>b.top&&a.top<b.bottom));
          return {clips,overflow:document.documentElement.scrollWidth-innerWidth,bad:parts.some(el=>g(el).left<0||g(el).right>innerWidth+.5)};
        });
        assert.ok(geometry.overflow<=1&&!geometry.bad&&!geometry.clips,JSON.stringify({width,j,geometry}));
        await p.press('#post','ArrowRight');
      }
    }
    await p.close();
    const m=await open({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
    await m.tap('.thumb:nth-child(1)');
    const map=await m.locator('#post').boundingBox();
    const before=await pixels(m);await m.touchscreen.tap(map.x+map.width*.51,map.y+map.height*.4);assert.notEqual(before,await pixels(m));
    await m.tap('.thumb:nth-child(2)');await m.touchscreen.tap(map.x+map.width*.92,map.y+56);assert.ok(Number(await m.inputValue('#hour'))>87);
    await m.tap('.thumb:nth-child(3)');const c=await pixels(m);await m.tap('#post');assert.notEqual(c,await pixels(m));
    for(const i of [4,5,6]){
      await m.tap('.thumb:nth-child('+i+')');const old=await pixels(m);await m.tap('#post');assert.notEqual(old,await pixels(m));
    }
    await m.close();
    const small=await open({isMobile:true,hasTouch:true,viewport:{width:320,height:680}});
    for(const [i,s] of ['rain','coast','letter','vinyl','snow','wheat'].entries()){
      await small.tap('.thumb:nth-child('+(i+1)+')');assert.equal(await current(small),s);
      const g=await small.locator('#post').boundingBox();assert.ok(g.y>=0&&g.x>=0&&g.x+g.width<=320);
    }
    await small.close();
    console.log('PASS • touch interactions, 13 layout widths from 320 to 1920 px across all six scenes');
    const n=await open({reducedMotion:'no-preference'});
    await n.click('#action');const f=await pixels(n);await n.waitForTimeout(400);assert.notEqual(await pixels(n),f);
    await n.click('#motion');const paused=await pixels(n);await n.waitForTimeout(330);assert.equal(await pixels(n),paused);
    await n.click('#motion');await n.click('#next');
    const area=await n.locator('#post').boundingBox();
    await n.mouse.move(area.x+area.width*.43,area.y+area.height*.42);
    await n.mouse.down();await n.waitForTimeout(520);const pressed=await pixels(n);
    await n.mouse.up();await n.waitForTimeout(480);assert.notEqual(pressed,await pixels(n));
    await n.click('#next');await n.click('#action');const wave=await pixels(n);
    await n.waitForTimeout(740);assert.notEqual(await pixels(n),wave);
    await n.click('.thumb:nth-child(3)');await n.click('#action');
    await n.waitForTimeout(700);const mid=await pixels(n);await n.waitForTimeout(1500);assert.notEqual(await pixels(n),mid);await n.close();
    assert.deepEqual(problems,[]);console.log('PASS • animated scene changes, pause/resume, no JS errors and no HTTP requests');
  }finally{await browser.close();fs.rmSync(tmp,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});

