const D=__dirname+'/'
module.exports = async ({ open, browser }) => {
 const p=await open('auto',{theme:'dark',width:460,height:560,nogl:true});
 const c=await p.context().newCDPSession(p);await c.send('DOM.enable');await c.send('Autofill.enable').catch(()=>{});
 const {result}=await c.send('Runtime.evaluate',{expression:"document.querySelector('[name=cardnumber]')"});
 const {node}=await c.send('DOM.describeNode',{objectId:result.objectId});
 await p.locator('[name=cardnumber]').click();
 await c.send('Autofill.trigger',{fieldId:node.backendNodeId,card:{number:'4111111111111111',name:'Ada Lovelace',expiryMonth:'10',expiryYear:'2030',cvc:'123'}})
 const s=(n)=>p.evaluate(()=>[document.activeElement.name||document.activeElement.tagName,document.querySelector('[role=combobox]').getAttribute('aria-expanded'),[...document.querySelectorAll('[role=option]')].filter(e=>e.offsetHeight).map(e=>e.textContent+(e.getAttribute('aria-selected'))).join(),JSON.stringify([...new FormData(document.querySelector('form'))])]).then(x=>console.log(n,x.join(' ; ')))
 await p.waitForTimeout(400); await s('0.4s'); await p.waitForTimeout(2500); await s('3s')
 await p.keyboard.press('Tab'); await p.waitForTimeout(400); await s('tab'); await p.keyboard.press('Escape'); await p.waitForTimeout(400); await s('esc')
 await p.mouse.click(5,5); await p.waitForTimeout(500); await s('click away')
 await p.evaluate(()=>document.querySelector('form').reset()); await p.waitForTimeout(700); await s('reset');
}
