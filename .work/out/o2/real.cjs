// real autofill of a card, by the browser
module.exports=async({open})=>{const T=process.env.T
 const p=await open('auto',{theme:'dark',width:460,height:560});
 const c=await p.context().newCDPSession(p);await c.send('DOM.enable');await c.send('Autofill.enable').catch(()=>{});
 const {result}=await c.send('Runtime.evaluate',{expression:"document.querySelector('[name=cardnumber]')"});const {node}=await c.send('DOM.describeNode',{objectId:result.objectId});
 await p.locator('[name=cardnumber]').click();await c.send('Autofill.trigger',{fieldId:node.backendNodeId,card:{number:'4111111111111111',name:'Ada Lovelace',expiryMonth:'10',expiryYear:'2030',cvc:'123'}})
 await p.waitForTimeout(3500);console.log(await p.evaluate(()=>[document.activeElement.name,document.querySelector('[role=combobox]').value,JSON.stringify([...new FormData(document.querySelector('form'))])].join(' ; ')))
 await p.screenshot({path:`${__dirname}/R1.1-${T}.png`})
}
