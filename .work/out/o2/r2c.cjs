module.exports=async({open,ok})=>{
 for(const [from,to] of [['is before','is after'],['is before','is between'],['is empty','contains']]){const p=await open('fi',{theme:'dark',width:900,height:760,nogl:true});p.setDefaultTimeout(4000)
 await p.locator('[data-glass-chip] button[aria-haspopup=menu]',{hasText:from}).first().click();await p.waitForTimeout(450);await p.getByRole('menuitemradio',{name:to,exact:true}).click();await p.waitForTimeout(900)
 await p.evaluate(()=>{for(const t of ['pointerdown','click'])addEventListener(t,e=>console.log('EV',t,e.target.outerHTML.slice(0,90),e.defaultPrevented),true)});p.on('console',m=>/^EV/.test(m.text())&&console.log(m.text()))
 const i=from==='is empty'?2:1
 const b=await p.evaluate(i=>{const c=[...document.querySelectorAll('[data-glass-chip]')][i],r=[...c.querySelectorAll('button')].pop().getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]},i)
 await p.mouse.click(...b);await p.waitForTimeout(100);console.log(100,await p.evaluate(()=>window.now));await p.waitForTimeout(800);console.log(to,await p.evaluate(()=>window.now),await p.evaluate(()=>document.querySelector('[data-stage]').innerText.replace(/\n/g,' ')))}
}
