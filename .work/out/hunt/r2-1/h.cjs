const D=__dirname+'/'
module.exports = async ({ open, browser }) => {
 for(const th of ['dark','light']){ const p=await open('auto',{theme:th,width:460,height:560});
 const c=await p.context().newCDPSession(p);await c.send('DOM.enable');await c.send('Autofill.enable').catch(()=>{});
 const {result}=await c.send('Runtime.evaluate',{expression:"document.querySelector('[name=cardnumber]')"});
 const {node}=await c.send('DOM.describeNode',{objectId:result.objectId});
 await p.locator('[name=cardnumber]').click();
 await c.send('Autofill.trigger',{fieldId:node.backendNodeId,card:{number:'4111111111111111',name:'Ada Lovelace',expiryMonth:'10',expiryYear:'2030',cvc:'123'}}).catch(e=>console.log(e.message))
 await p.waitForTimeout(1500); await p.screenshot({path:D+`h-${th}-1.png`})
 const d=()=>p.evaluate(()=>[...document.querySelectorAll('input:not([type=hidden]),select')].map(e=>{const s=getComputedStyle(e);return [e.name,e.value,e.matches(':autofill'),s.backgroundColor,s.color,s.webkitTextFillColor,s.caretColor].join(' ')}).join('\n'))
 console.log(th,await d())
 await p.evaluate(t=>document.documentElement.dataset.theme=t,th==='dark'?'light':'dark'); await p.waitForTimeout(2500); await p.screenshot({path:D+`h-${th}-2.png`}); console.log('SWITCHED',await d())
 await p.evaluate(()=>document.querySelector('form').reset()); await p.waitForTimeout(700); await p.screenshot({path:D+`h-${th}-3.png`}); console.log('RESET',await d())
 await p.context().close()}
}
