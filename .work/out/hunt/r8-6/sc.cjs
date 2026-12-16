// node sc.cjs <tree> <scene> [w] [h]: env PLAIN=1 (no --glass-surface of the page, as in anyone's project), OPEN=a,b (g-over), THEME, NOGL
const L=require('/home/user/liquid-glass/.work/tools/lib.cjs'),path=require('path');const [,,t,id,w=1500,h=1000]=process.argv
;(async()=>{const b=await L.launch(),s=await L.serve(path.join(__dirname,(process.env.LABN||'sc')+'-'+t))
for(const th of (process.env.THEME||'dark,light').split(',')){const c=await b.newContext({viewport:{width:+w,height:+h},colorScheme:th});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&console.log('CON',m.text().slice(0,300)))
await p.goto(s.url+'index.html?theme='+th);await p.waitForFunction('window.ready');if(process.env.PLAIN)await p.addStyleTag({content:'html{--glass-surface: ;}'});await p.evaluate(i=>show(i),id)
for(const o of (process.env.OPEN||'-').split(',')){if(o!=='-')await p.evaluate(o=>which(o),o);let last='';for(let i=0;i<14;i++){await p.waitForTimeout(1200);const x=(await p.screenshot()).toString('base64');if(x===last)break;last=x}
await p.screenshot({path:`${__dirname}/${id}-${t}-${th}${process.env.PLAIN?'-plain':''}${o==='-'?'':'-'+o}.png`,fullPage:o==='-'})}await c.close()}await b.close();s.close()})()
