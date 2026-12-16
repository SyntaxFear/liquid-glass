// node next.cjs <url>: a Next.js production app: errors, a page change there and back, what streams late
const L=require('../../../tools/lib.cjs');(async()=>{const u=process.argv[2],b=await L.launch(),c=await b.newContext({viewport:{width:1100,height:1500}}),p=await c.newPage(),errs=[]
p.on('console',m=>/error|warning/.test(m.type())&&!/GPU|GL Driver/.test(m.text())&&errs.push(m.text().slice(0,400)));p.on('pageerror',e=>errs.push('PAGE '+e.message.slice(0,400)))
p.setDefaultTimeout(60000);const st=()=>p.evaluate(()=>({url:location.pathname,hosts:document.querySelectorAll('[data-glass-host]').length,ready:document.querySelectorAll('[data-glass-ready]').length,sheets:document.querySelectorAll('style[data-href]').length}))
await p.goto(u+'/g/0');await p.waitForTimeout(9000);console.log(await st());await p.screenshot({path:__dirname+'/next-g0.png'})
await p.click('#to1');await p.waitForURL('**/g/1');await p.waitForTimeout(9000);console.log(await st());await p.screenshot({path:__dirname+'/next-g1.png'})
await p.click('#to0');await p.waitForURL('**/g/0');await p.waitForTimeout(9000);console.log('back',await st());await p.screenshot({path:__dirname+'/next-g0-back.png'})
await p.goto(u+'/late');await p.waitForSelector('#late');await p.waitForTimeout(5000);console.log(await st());await p.screenshot({path:__dirname+'/next-late.png'})
console.log(errs.length?errs:'no errors');await b.close()})()
