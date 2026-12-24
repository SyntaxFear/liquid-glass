process.env.BARS='1'
module.exports=async({open})=>{const p=await open('zz-w1',{nogl:true,width:760,height:620});await p.addStyleTag({content:'body{min-height:2000px}'})
const B=x=>p.getByRole('button',{name:x,exact:true});await B('toast').click();await p.waitForTimeout(1200)
const dump=async t=>console.log(t,await p.evaluate(()=>{const o=[];for(let e=document.querySelector('[data-slot=toast]');e&&e!==document.body;e=e.parentElement){const s=getComputedStyle(e);const b=e.getBoundingClientRect();o.push([e.tagName,e.dataset.slot,e.getAttribute('style'),s.position,'L'+s.left,'R'+s.right,b.left,b.width].join(' ; '))}return o.join('\n')}))
await dump('before');await B('left').click();await p.waitForTimeout(1000);await dump('open');await p.keyboard.press('Escape');await p.waitForTimeout(1000);await dump('after')}
