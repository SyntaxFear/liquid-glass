module.exports=async({open,ok})=>{const n=process.env.APP,th=process.env.THEME||'light';const p=await open(n+'/App',{width:1280,height:900,theme:th,wait:3500})
const b=(x,e=true)=>p.getByRole('button',{name:x,exact:e})
if(n==='news'){await p.locator('table tbody td button').first().click();await p.waitForTimeout(1500)}
if(n==='repair'){await p.getByRole('option',{name:/City bike/}).click();await b('Give back').click();await p.waitForTimeout(2500)}
if(n==='course'){await p.getByRole('link',{name:'Tutor'}).click();await p.waitForTimeout(700);await b('Cases').click();await p.waitForTimeout(4000)}
if(n==='museum'){await b('Tickets').click();await p.waitForTimeout(2500)}
await p.screenshot({path:`${__dirname}/pic/gl-${n}-${th}.png`});await p.done()}
