module.exports=async({open})=>{
 const p=await open('copy',{theme:'dark',nogl:true,permissions:['clipboard-read','clipboard-write']});p.setDefaultTimeout(8000)
 const clip=()=>p.evaluate(()=>navigator.clipboard.readText()), at=async(q)=>{const r=await p.evaluate(q=>{const r=document.querySelector(q).getClientRects()[0];return [r.x+9,r.y+r.height/2]},q);await p.mouse.click(...r);await p.waitForTimeout(150)}
 await p.evaluate(()=>getSelection().selectAllChildren(document.getElementById('p')));await p.keyboard.press('Control+C');console.log('by hand',JSON.stringify(await clip()))
 await p.evaluate(()=>navigator.clipboard.writeText('-'));await at('#l [data-glass-pick]');console.log('in a link: hash',await p.evaluate(()=>location.hash),await clip())
 await at('#lab [data-glass-pick]');console.log('in a label: ticked',await p.locator('#chk').isChecked())
 await p.evaluate(()=>navigator.clipboard.writeText('-'));await p.locator('#p [data-glass-pick]').first().focus();await p.keyboard.press('Space');await p.waitForTimeout(150);console.log('space',await clip(),'sent',await p.evaluate(()=>window.sent??0))
 await p.evaluate(()=>navigator.clipboard.writeText('-'));await at('#off [data-glass-pick]');console.log('disabled',await clip())
}
