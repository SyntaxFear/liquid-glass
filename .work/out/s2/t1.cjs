module.exports=async({open,ok})=>{const D='/home/user/liquid-glass/.work/out/s2/'
 // cropper wheel
 const p=await open('glass-image-cropper-basic',{theme:'dark',nogl:true,height:420});
 await p.evaluate(()=>{document.body.style.height='3000px'});
 const z=()=>p.evaluate(()=>+document.querySelector('[data-glass-stage] input[type=range],[data-glass-stage] [role=slider][aria-valuemax]:not([aria-label=Crop])')?.value||document.querySelector('[data-glass-stage]').querySelector('[aria-label=Crop]').getAttribute('aria-valuetext'))
 const cr=()=>p.evaluate(()=>document.querySelector('[aria-label=Crop]').getAttribute('aria-valuetext'))
 const y=()=>p.evaluate(()=>scrollY)
 const at=async()=>{const b=await p.locator('[data-glass-stage]').boundingBox();await p.mouse.move(b.x+b.width/2,b.y+b.height/2-20)}
 await at();const c0=await cr();await p.mouse.wheel(0,-0);await p.mouse.wheel(0,100);await p.waitForTimeout(400)
 ok('unfocused wheel scrolls the page',await y()===100&&await cr()===c0,`${await y()} ${await cr()}`)
 await p.evaluate(()=>scrollTo(0,0));await at();await p.keyboard.down('Control');await p.mouse.wheel(0,-60);await p.keyboard.up('Control');await p.waitForTimeout(500)
 const c1=await cr();ok('ctrl zooms',c1!==c0&&await y()===0,c1)
 await at();await p.mouse.down();await p.mouse.up();await p.mouse.wheel(0,-60);await p.waitForTimeout(500);const c2=await cr();ok('pressed: zooms',c2!==c1&&await y()===0,c2)
 await p.evaluate(()=>document.activeElement.blur());await p.mouse.wheel(0,80);await p.waitForTimeout(300);ok('left: scrolls again',await cr()===c2&&await y()===80,await y())
 await p.close()
 const d=await open('glass-image-cropper-dialog',{theme:'dark',nogl:true});await d.getByRole('button',{name:'Crop',exact:true}).last().click();await d.waitForTimeout(1200);
 const q=()=>d.evaluate(()=>document.querySelector('[aria-label=Crop][aria-valuetext]').getAttribute('aria-valuetext'));const a=await q();const foc=await d.evaluate(()=>!!document.activeElement.closest('[data-glass-stage]'));const b=await d.locator('[data-glass-stage]').boundingBox();await d.mouse.move(b.x+b.width/2,b.y+100);await d.mouse.wheel(0,-60);await d.waitForTimeout(500);ok('dialog: zooms',a!==await q(),`${a} -> ${await q()} focus in cropper: ${foc}`);await d.close()
 // command
 const c=await open('glass-command-basic',{nogl:true,height:500});const os=s=>c.evaluate(s=>[...document.querySelectorAll(s)].map(e=>getComputedStyle(e).overscrollBehaviorY),s);console.log(await os('[role=listbox]'));await c.close()
 const e=await open('glass-command-dialog',{nogl:true});await e.locator('button').first().click();await e.waitForTimeout(800);ok('dialog list holds',await e.evaluate(()=>getComputedStyle(document.querySelector('[role=listbox]')).overscrollBehaviorY)==='contain');await e.close()
 // nav keys
 const n=await open('glass-navigation-menu-basic',{phone:true,nogl:true});await n.setViewportSize({width:330,height:700});await n.waitForTimeout(300);await n.locator('nav button').first().focus();const seen=[];for(let i=0;i<4;i++){seen.push(await n.evaluate(()=>{const u=document.querySelector('nav ul'),r=document.activeElement.getBoundingClientRect(),b=u.getBoundingClientRect();return [document.activeElement.textContent,r.left-b.left|0,b.right-r.right|0,u.scrollLeft|0]}));await n.keyboard.press('ArrowRight');await n.waitForTimeout(200)}console.log(JSON.stringify(seen));await n.close()
}
