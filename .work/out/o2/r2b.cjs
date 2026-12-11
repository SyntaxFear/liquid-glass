module.exports=async({open,ok})=>{let p
 const F=async()=>{p=await open('fi',{theme:'dark',width:900,height:760,nogl:true});p.setDefaultTimeout(4000)}
 const now=()=>p.evaluate(()=>window.now), act=()=>p.evaluate(()=>{const e=document.activeElement;return (e.getAttribute('aria-label')||e.textContent).slice(0,30)})
 const op=async(from,to)=>{await p.locator('[data-glass-chip] button[aria-haspopup=menu]',{hasText:from}).first().click();await p.waitForTimeout(450);await p.getByRole('menuitemradio',{name:to,exact:true}).click();await p.waitForTimeout(700)}
const start='[["n","under",3],["d","before","2026-12-20"],["t","empty",null]]'
 await F()
 const day=n=>p.locator('[data-glass-popup] [role=grid] *').filter({hasText:new RegExp('^'+n+'$')}).last()
 await op('is before','is between');await day(20).click().catch(e=>console.log(e.message.slice(0,200)));await p.waitForTimeout(300);await day(20).click().catch(()=>{});await p.waitForTimeout(700);ok('one day twice',(await now()).includes('["d","between",["2026-12-20","2026-12-20"]]'),await now())
 await F();await op('is before','is between');await day(20).click().catch(()=>{});await p.waitForTimeout(200);await day(24).click().catch(()=>{});await p.waitForTimeout(700);ok('a range',(await now()).includes('["2026-12-20","2026-12-24"]'),await now())
 await F();await op('is empty','contains');await p.keyboard.press('Escape');await p.waitForTimeout(700);ok('empty, Escape',await now()===start,await now());ok('focus',/is empty/.test(await act()),await act())
 await op('is empty','contains');const bx=await p.evaluate(()=>[...document.querySelectorAll('[data-glass-chip]')].slice(-1).map(c=>{const b=[...c.querySelectorAll('button')].pop(),r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,b.outerHTML.slice(0,300),document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.outerHTML.slice(0,120)]})[0]);console.log(bx);await p.mouse.click(bx[0],bx[1]);await p.waitForTimeout(700);console.log('× while looking:',await now())
}