// timeout 110 node walk.cjs <tree>   MODE=dark-desk|light-desk|dark-phone|light-phone [IDS=] [SET=dir]; resumes; ends itself after 80 s
const L=require('/home/user/liquid-glass/.work/tools/lib.cjs'),fs=require('fs'),path=require('path'),crypto=require('crypto'),t0=Date.now(),t=process.argv[2]
const src=fs.readFileSync(__dirname+'/shots.cjs','utf8');const A=new Function(/const B=.*\n?.*?const A=\{[\s\S]*?\}(?=\nmodule)/.exec(src)[0]+';return A')()
const S='ng-'+t,dir=path.join(__dirname,S);fs.mkdirSync(dir,{recursive:true})
const ids=(process.env.IDS?.split(',')??fs.readFileSync('/home/user/liquid-glass/.work/ids.txt','utf8').split(/\s+/)).filter(x=>x&&x!=='glass-message-scroller-basic')
;(async()=>{const b=await L.launch(),s=await L.serve(path.join(__dirname,(process.env.LABN||'lab')+'-'+t))
 const settle=async(p,max)=>{let last='',buf,s=Date.now(),same=0;for(;;){buf=await p.screenshot();const h=crypto.createHash('md5').update(buf).digest('hex');if(h===last){if(++same>=2)break}else same=0;last=h;if(Date.now()-s>max)break;await p.waitForTimeout(300)}return buf}
 await Promise.all((process.env.MODE||'dark-desk,light-desk').split(',').map(async mode=>{const [theme,dev]=mode.split('-'),ph=dev==='phone';const jobs=ids.filter(id=>!fs.existsSync(path.join(dir,`${id}--${mode}.done`)));const all=jobs.length;if(!all)return console.log(mode,'finished')
  const c=await b.newContext({viewport:ph?{width:390,height:700}:{width:860,height:640},...(ph?{hasTouch:true,isMobile:true}:{}),deviceScaleFactor:1,colorScheme:theme});await c.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}});const p=await c.newPage();p.setDefaultTimeout(30000);let cur='';p.on('pageerror',e=>console.log('PAGEERROR',mode,cur,e.message.slice(0,200)));p.on('console',m=>m.type()==='error'&&!/404|favicon/.test(m.text())&&console.log('CONSOLE',mode,cur,m.text().slice(0,200)))
  await p.goto(s.url+'index.html?theme='+theme);await p.waitForFunction('window.ready');await p.evaluate(()=>show('glass-button-clear'));await p.waitForTimeout(800);await settle(p,3000);let did=0
  for(let id;Date.now()-t0<82000&&(id=jobs.shift());){cur=id;const tj=Date.now();const w=f=>path.join(dir,`${id}--${mode}${f}`);try{await p.keyboard.press('Escape');if(!ph)await p.mouse.move(1,1);await p.evaluate(i=>show(i),id);await p.waitForTimeout(500);fs.writeFileSync(w('-0rest.png'),await settle(p,3500))
   const a=A[id];if(a&&a!=='NO'){const st=p.locator('[data-stage]').first();let nth=0,q=a;const m=/^N(\d):/.exec(a);if(m){nth=+m[1];q=a.slice(3)}
    const at=async l=>{await l.scrollIntoViewIfNeeded({timeout:4000});const b=await l.boundingBox();return [b.x+b.width/2,b.y+b.height/2]},press=async l=>{const [x,y]=await at(l);ph?await p.touchscreen.tap(x,y):await p.mouse.click(x,y)}
    if(a==='H'||a==='H2'){const l=a==='H'?st.locator('a,button').first():st.locator('svg').first();const [x,y]=await at(l);ph?await p.touchscreen.tap(x,y):await p.mouse.move(x,y,{steps:4})}
    else if(a==='R'){const b=await st.locator('>*').last().boundingBox();await p.mouse.click(b.x+b.width/3,b.y+b.height/3,{button:'right'})}
    else if(a==='T'){await press(st.locator('input').first());await p.keyboard.type('g')}
    else if(a==='F')await st.locator('input,textarea,select').first().focus()
    else if(a==='P')await press(st.locator('>*').first())
    else await press(st.locator(q).filter({visible:true}).nth(nth))
    await p.waitForTimeout(900);fs.writeFileSync(w('-1open.png'),await settle(p,6000))}
   fs.writeFileSync(w('.done'),'');did++;process.env.V&&console.log(mode,id,Date.now()-tj)}catch(e){console.log('ERR',mode,id,e.message.slice(0,140).replace(/\n/g,' '));fs.writeFileSync(w('.done'),'err')}}
  console.log(mode,'did',did,'of',all)}));await b.close();s.close()})()
