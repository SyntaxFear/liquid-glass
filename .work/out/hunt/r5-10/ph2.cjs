const S=require('./site.cjs');const [,,theme='light']=process.argv
S.run(async({ctx,url})=>{const c=await ctx({theme,phone:true,locale:'tr-TR'});const p=await c.newPage();p.setDefaultTimeout(9000);const P='q-'+theme+'-';const log=(...a)=>console.log(...a)
p.on('pageerror',e=>log('PAGEERR',e.message.slice(0,300)));p.on('console',m=>/error|warning/.test(m.type())&&!/ERR_FAILED|GPU stall|WebGL/i.test(m.text())&&log(m.type(),m.text().slice(0,300)))
const wide=()=>p.evaluate(()=>[location.pathname,document.documentElement.scrollWidth,Math.round(scrollY),document.documentElement.lang,document.documentElement.dataset.theme]);
const step=async(n,f)=>{try{await f();log(n,JSON.stringify(await wide()));await p.screenshot({path:P+n+'.png',timeout:20000})}catch(e){log(n,'ERR',e.message.slice(0,250));await p.screenshot({path:P+n+'-err.png'}).catch(()=>{})}}
const cdp=await c.newCDPSession(p);const T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]})
const tg=p.locator('header.sticky button:visible').first()
await p.goto(url+'/tr');await p.waitForTimeout(9000)
await step('0land',async()=>{})
await step('1held',async()=>{const b=await p.locator('main [role=slider], main input[type=range]').first().boundingBox();const x=b.x+48,y=b.y+b.height/2;await T('touchStart',x,y);for(let i=1;i<=14;i++){await T('touchMove',x+i*(b.width-96)/14,y);await p.waitForTimeout(60)}await p.waitForTimeout(500);await p.screenshot({path:P+'1held0.png'});await T('touchEnd');await p.waitForTimeout(900)})
await step('2docs',async()=>{await p.waitForTimeout(7000)})
await step('3back',async()=>{await p.goBack();await p.waitForTimeout(4000)})
await step('4long',async()=>{await p.evaluate(()=>scrollTo(0,900));await p.waitForTimeout(1500)})
await step('5long',async()=>{await p.evaluate(()=>scrollTo(0,1700));await p.waitForTimeout(1200)})
await step('6theme',async()=>{await tg.tap();await p.waitForTimeout(9000)})
await step('7foot',async()=>{await p.evaluate(()=>scrollTo(0,1e6));await p.waitForTimeout(800);const a=p.locator('footer a:has-text("English"), footer button:has-text("English")').first();await a.tap();await p.waitForTimeout(3000)})
})
