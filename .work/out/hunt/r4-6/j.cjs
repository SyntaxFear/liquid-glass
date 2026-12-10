process.env.BARS='1'
const D=__dirname+'/',fs=require('fs')
module.exports=async({open})=>{
 let p=await open('c-chat',{theme:'light',height:800});p.setDefaultTimeout(20000)
 await p.evaluate(()=>{say('Older one');const b=document.querySelector('[data-slot=scroll-area-viewport]');b.scrollTop-=500});await p.waitForTimeout(1200);await p.evaluate(()=>say('A new one'));await p.waitForTimeout(1500);await p.screenshot({path:D+'j-chat.png'});await p.context().close()
 p=await open('c-media',{theme:'light',height:1100,query:'s=av'})
 await p.context().route(/m\.(webm|wav)$/,r=>r.fulfill({body:fs.readFileSync(D+(r.request().url().endsWith('webm')?'m.webm':'m.wav')),contentType:r.request().url().endsWith('webm')?'video/webm':'audio/wav'}));await p.reload();await p.waitForTimeout(3000);await p.screenshot({path:D+'j-av.png'})
 await p.locator('[data-k=video] button').first().click({timeout:9000}).catch(()=>{});await p.waitForTimeout(1200);await p.screenshot({path:D+'j-av2.png'});await p.context().close()
}
