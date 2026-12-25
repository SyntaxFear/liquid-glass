// desktop: what a visitor does with the site's own parts
const S=require('./site.cjs');const [,,theme='dark']=process.argv
S.run(async({ctx,url})=>{const c=await ctx({theme,permissions:['clipboard-read','clipboard-write'],nogl:theme==='nogl'});const p=await c.newPage();p.setDefaultTimeout(8000);const P='k-'+theme+'-';const log=(...a)=>console.log(...a)
p.on('pageerror',e=>log('PAGEERR',e.message.slice(0,300)));p.on('console',m=>/error|warning/.test(m.type())&&!/ERR_FAILED|GPU stall|WebGL/i.test(m.text())&&log(m.type(),m.text().slice(0,300)))
const st=()=>p.evaluate(()=>[location.pathname+location.hash,Math.round(scrollY),document.documentElement.scrollWidth-document.documentElement.clientWidth,document.documentElement.dataset.theme,document.activeElement?.tagName+':'+(document.activeElement?.textContent??'').slice(0,14),document.querySelectorAll('[role=menu],[role=dialog],[role=listbox][data-open]').length]);
const step=async(n,f)=>{try{await f();log(n,JSON.stringify(await st()));await p.screenshot({path:P+n+'.png',timeout:20000})}catch(e){log(n,'ERR',e.message.slice(0,250));await p.screenshot({path:P+n+'-err.png'}).catch(()=>{})}}
await p.goto(url+'/docs/select');await p.waitForTimeout(1200)
await step('01copypage',async()=>{await p.getByRole('button',{name:/Copy page/}).click();await p.waitForTimeout(500);log('clip',(await p.evaluate(()=>navigator.clipboard.readText())).slice(0,60))})
await step('02code',async()=>{const t=p.getByRole('tab',{name:'Code'}).first();await t.click();await p.waitForTimeout(700)})
await step('03codecopy',async()=>{const b=p.locator('main').getByRole('button',{name:/^Copy/}).nth(1);log(await b.getAttribute('aria-label'));await b.click();await p.waitForTimeout(400);log('clip',(await p.evaluate(()=>navigator.clipboard.readText())).slice(0,60))})
await step('04expand',async()=>{const b=p.locator('main').getByRole('button',{name:/Show|Expand|more/i});log('expand',await b.count());if(await b.count()){await b.first().click();await p.waitForTimeout(700)}})
await step('05preview',async()=>{await p.getByRole('tab',{name:'Preview'}).first().click();await p.waitForTimeout(700);await p.locator('main .bg-stage [role=combobox]').first().click();await p.waitForTimeout(1500)})
await step('06back-with-open',async()=>{await p.evaluate(()=>{const a=[...document.querySelectorAll('aside a,nav a')].find(a=>a.getAttribute('href')==='/docs/dialog');a.click()});await p.waitForTimeout(1800)})
await step('07dialog',async()=>{await p.locator('main .bg-stage button').first().click();await p.waitForTimeout(1500)})
await step('08goBackOpen',async()=>{await p.goBack();await p.waitForTimeout(1800);log(await p.evaluate(()=>[document.documentElement.style.cssText,document.body.style.cssText,document.documentElement.getAttributeNames().join(),document.querySelectorAll('[inert]').length].join('|')))})
await step('09wheel',async()=>{await p.mouse.move(800,500);await p.mouse.wheel(0,700);await p.waitForTimeout(900)})
await step('10hash',async()=>{await p.locator('aside a[href^="#"], nav a[href^="#"]').last().click();await p.waitForTimeout(1500)})
await step('11next',async()=>{await p.evaluate(()=>scrollTo(0,1e6));await p.waitForTimeout(500);await p.screenshot({path:P+'11foot.png'});const l=p.locator('main a[href^="/docs/"]').last();log(await l.textContent());await l.click();await p.waitForTimeout(1800)})
await step('12resize',async()=>{await p.locator('main .bg-stage [aria-haspopup], main .bg-stage button').first().click();await p.waitForTimeout(900);await p.setViewportSize({width:700,height:800});await p.waitForTimeout(1500)})
await step('13wide',async()=>{await p.setViewportSize({width:1920,height:1000});await p.waitForTimeout(1500);await p.keyboard.press('Escape');await p.waitForTimeout(500)})
await step('14log',async()=>{await p.setViewportSize({width:1440,height:900});await p.goto(url+'/changelog');await p.waitForTimeout(900);await p.locator('main').getByRole('radio',{name:/Fixed/}).or(p.locator('main button:has-text("Fixed")')).first().click();await p.waitForTimeout(900)})
await step('15filter',async()=>{await p.locator('main select').selectOption({index:6});await p.waitForTimeout(900)})
await step('16spons',async()=>{await p.goto(url+'/sponsors');await p.waitForTimeout(900)})
})
