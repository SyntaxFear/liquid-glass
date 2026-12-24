// as walk.cjs does it (a demo with glass before, then this one): then waits 15 s and looks what is seen
const L=require('/home/user/liquid-glass/.work/tools/lib.cjs'),path=require('path');const t=process.argv[2]
;(async()=>{const b=await L.launch(),s=await L.serve(path.join(__dirname,'lab-'+t))
for(let k=0;k<3;k++){const c=await b.newContext({viewport:{width:390,height:700},hasTouch:true,isMobile:true,colorScheme:'dark'});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message))
await p.goto(s.url+'index.html?theme=dark');await p.waitForFunction('window.ready');await p.evaluate(()=>show('glass-button-clear'));await p.waitForTimeout(2500);await p.keyboard.press('Escape');await p.evaluate(()=>show('glass-context-menu-basic'));await p.waitForTimeout(2500)
const x=await p.locator('[data-stage]>*').last().boundingBox();await p.mouse.click(x.x+x.width/3,x.y+x.height/3,{button:'right'})
const o=[];for(const ms of [1500,3000,3000,7000]){await p.waitForTimeout(ms);o.push(await p.evaluate(()=>{const e=document.querySelector('[data-glass-popup]');if(!e)return 'none';return (e.hasAttribute('data-glass-arrived')?'arrived':'-')+' '+Math.round(e.getBoundingClientRect().width)+' rows '+[...e.querySelectorAll('[role=menuitem]')].map(x=>{let o=1;for(let y=x;y&&y!==document.body;y=y.parentElement)o*=+getComputedStyle(y).opacity;return o.toFixed(1)}).join()}));await p.screenshot({path:`${__dirname}/ctx3-${t}-${k}-${ms}.png`})}
console.log(t,k,o.join(' | '));await c.close()}await b.close();s.close()})()
