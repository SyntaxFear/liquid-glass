module.exports=async({open,ok})=>{
 const p=await open('toasty',{theme:'dark',nogl:!process.env.GL,phone:true,deviceScaleFactor:1});p.setDefaultTimeout(process.env.GL?40000:5000)
 p.on('console',m=>/LOG/.test(m.text())&&console.log(m.text()))
 await p.getByRole('button',{name:'Popover',exact:true}).tap();await p.waitForTimeout(900)
 await p.getByRole('button',{name:'Say'}).tap();await p.waitForTimeout(1300);await p.screenshot({path:`toast-${process.env.TAG||'x'}-1.png`})
 await p.evaluate(()=>{for(const t of ['pointerdown','pointerup','click','focusin','focusout'])addEventListener(t,e=>console.log('LOG',t,(e.target.dataset?.slot||e.target.nodeName),'rel',e.relatedTarget?.dataset?.slot||e.relatedTarget?.nodeName),true)})
 await p.locator('[data-slot=toast-close]').first().tap();await p.waitForTimeout(700);await p.screenshot({path:`toast-${process.env.TAG||'x'}-2.png`})
 ok('the popover stays',await p.locator('[data-slot=popover-content]').isVisible().catch(()=>false),await p.evaluate(()=>document.activeElement?.dataset?.slot||document.activeElement?.nodeName))
}
