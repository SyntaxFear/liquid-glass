const L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
module.exports=async({open,browser})=>{const pics=[];
 for(const [th,s] of [['light',''],['dark',''],['light','&fix'],['dark','&fix']]){const p=await open('h3-auto'+s,{theme:th,width:460,height:520});
 const c=await p.context().newCDPSession(p);await c.send('DOM.enable');await c.send('Autofill.enable').catch(()=>{});
 const {result}=await c.send('Runtime.evaluate',{expression:"document.querySelector('[name=cardnumber]')"});
 const {node}=await c.send('DOM.describeNode',{objectId:result.objectId});
 await p.locator('[name=cardnumber]').click();
 await c.send('Autofill.trigger',{fieldId:node.backendNodeId,card:{number:'4111111111111111',name:'Ada Lovelace',expiryMonth:'10',expiryYear:'2030',cvc:'123'}}).catch(e=>console.log(e.message))
 await p.waitForTimeout(1500);console.log(th+s,JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('input:not([type=hidden]),select')].map(e=>[e.name,e.value,e.matches(':autofill'),getComputedStyle(e).backgroundColor,getComputedStyle(e).color]))))
 const f=__dirname+`/.e${pics.length}.png`;await p.screenshot({path:f});pics.push([th+s,f]);await p.context().close()}
 await L.montage(browser,__dirname+'/autofill.png',4,460,pics)}
