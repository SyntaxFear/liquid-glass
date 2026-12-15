const S=require('./site.cjs');S.run(async({ctx,url})=>{const c=await ctx({});const p=await c.newPage();p.setDefaultTimeout(9000);const st=()=>p.evaluate(()=>[document.documentElement.dataset.theme,Math.round(scrollY),document.documentElement.scrollHeight,document.documentElement.className.slice(0,60)]);
await p.goto(url+'/docs/components');await p.waitForTimeout(1500);await p.mouse.move(800,500);
for(let k=0;k<2;k++){for(let i=0;i<12;i++){await p.mouse.wheel(0,400);await p.waitForTimeout(60)}for(let i=0;i<6;i++){console.log(k,i,JSON.stringify(await st()));await p.waitForTimeout(700)}}
const b=p.locator('header button[aria-label]').last();console.log(await b.getAttribute('aria-label'));await b.click();for(let i=0;i<14;i++){console.log('t',i,JSON.stringify(await st()));await p.waitForTimeout(600)}await p.screenshot({path:'th1.png'})
await p.mouse.move(800,500);await b.click();for(let i=0;i<8;i++){console.log('u',i,JSON.stringify(await st()));await p.waitForTimeout(600)}await p.screenshot({path:'th2.png'})
})
