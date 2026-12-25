const o=__dirname+'/',fs=require('fs')
module.exports=async({open,ok})=>{
 const p=await open('mob',{theme:'dark',phone:true});p.setDefaultTimeout(9000)
 const s=async(n,w=2500)=>{await p.waitForTimeout(w);console.log(n,await p.evaluate(()=>[scrollY,document.documentElement.scrollWidth,document.activeElement.tagName].join()));await p.screenshot({path:o+`mb-${n}.png`})}
 await s('0')
 await p.evaluate(()=>scrollTo(0,400));await s('1down');await p.evaluate(()=>scrollTo(0,340));await s('2up')
 const at=async(sel,k=0)=>{const b=await p.locator(sel).nth(k).boundingBox();return[b.x+b.width/2,b.y+b.height/2]}
 await p.touchscreen.tap(...await at('header [aria-haspopup=dialog]'));await s('3sheet',4000)
 await p.touchscreen.tap(...await at('[data-slot=drawer-content] a:has-text("Günlük")'));await s('4gone',4000)
 await p.touchscreen.tap(...await at('[role=tab]:has-text("Kaydedilenler")'));await s('5tab',3000)
}
