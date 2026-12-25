const L=require('/home/user/liquid-glass/.work/tools/lib.cjs'),path=require('path');const t=process.argv[2],how=process.argv[3]||'walk',n=+(process.argv[4]||3)
;(async()=>{const b=await L.launch(),s=await L.serve(path.join(__dirname,'lab-'+t));const ph=how!=='desk'
const c=await b.newContext({viewport:ph?{width:390,height:700}:{width:860,height:640},...(ph?{hasTouch:true,isMobile:true}:{}),colorScheme:'dark'});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message))
await p.goto(s.url+'index.html?theme=dark');await p.waitForFunction('window.ready')
for(let k=0;k<n;k++){await p.evaluate(()=>show('glass-context-menu-basic'));await p.waitForTimeout(3000);const x=await p.locator('[data-stage]>*').last().boundingBox();const X=x.x+x.width/3,Y=x.y+x.height/3
if(how==='touch'){const cd=await c.newCDPSession(p);await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:X,y:Y}]});await p.waitForTimeout(900);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}else await p.mouse.click(X,Y,{button:'right'})
const o=[];for(const ms of [500,1500,3000,6000,6000]){await p.waitForTimeout(ms);o.push(await p.evaluate(()=>{const e=document.querySelector('[data-glass-popup]');if(!e)return 'none';const i=[...e.querySelectorAll('[role=menuitem]')];const r=e.getBoundingClientRect();return `${e.hasAttribute('data-glass-arrived')?'arrived':'-'} ${Math.round(r.width)}x${Math.round(r.height)} op ${i.map(x=>(+getComputedStyle(x).opacity).toFixed(1)).join(',')}`}))}
await p.screenshot({path:`${__dirname}/ctx-${t}-${how}-${k}.png`});console.log(t,how,k,o.join(' | '));await p.keyboard.press('Escape');await p.waitForTimeout(1500)}
await b.close();s.close()})()
