const S=require('./site.cjs');const [,,theme='light']=process.argv
S.run(async({ctx,url})=>{const c=await ctx({theme,phone:true,locale:'tr-TR'});const p=await c.newPage();p.setDefaultTimeout(9000);const P='p-'+theme+'-';const log=(...a)=>console.log(...a)
p.on('pageerror',e=>log('PAGEERR',e.message.slice(0,300)));p.on('console',m=>/error|warning/.test(m.type())&&!/ERR_FAILED|GPU stall|WebGL/i.test(m.text())&&log(m.type(),m.text().slice(0,300)))
const wide=()=>p.evaluate(()=>[location.pathname,document.documentElement.scrollWidth,Math.round(scrollY),document.documentElement.lang,document.documentElement.dataset.theme]);
const step=async(n,f)=>{try{await f();log(n,JSON.stringify(await wide()));await p.screenshot({path:P+n+'.png',timeout:20000})}catch(e){log(n,'ERR',e.message.slice(0,250));await p.screenshot({path:P+n+'-err.png'}).catch(()=>{})}}
const cdp=await c.newCDPSession(p);const T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]})
await p.goto(url+'/tr');await p.waitForTimeout(3000)
await step('0land',async()=>{})
await step('1menu',async()=>{await p.locator('header.sticky button').last().tap();await p.waitForTimeout(900)})
await step('1b',async()=>{const l=p.locator('[role=dialog] a[href="/tr/docs/sheet"]');await l.scrollIntoViewIfNeeded();await p.waitForTimeout(400)})
await step('2go',async()=>{await p.locator('[role=dialog] a[href="/tr/docs/sheet"]').tap();await p.waitForTimeout(2500)})
await step('3again',async()=>{await p.locator('header.sticky button').last().tap();await p.waitForTimeout(900)})
await step('3b',async()=>{await p.keyboard.press('Escape');await p.waitForTimeout(500);await p.locator('header.sticky button').first().tap();for(let i=0;i<8;i++)await p.waitForTimeout(500)})
await step('4back',async()=>{await p.goBack();await p.waitForTimeout(1500)})
await step('5slide',async()=>{await p.evaluate(()=>scrollTo(0,0));const h=await p.locator('main [role=slider], main input[type=range]').first().boundingBox();const b=await p.locator('[data-sweep-keep]').first().boundingBox();log(JSON.stringify(h),JSON.stringify(b));const x=b.x+36,y=b.y+b.height/2;await T('touchStart',x,y);for(let i=1;i<=14;i++){await T('touchMove',x+i*(b.width-60)/14,y);await p.waitForTimeout(30)}await p.screenshot({path:P+'5held.png'});await T('touchEnd');await p.waitForTimeout(700);await p.screenshot({path:P+'5mid.png'});await p.waitForTimeout(6000)})
await step('6back',async()=>{await p.goBack();await p.waitForTimeout(3000)})
await step('7land-long',async()=>{await p.evaluate(()=>scrollTo(0,1100));await p.waitForTimeout(1200)})
})
