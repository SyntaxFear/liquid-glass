module.exports=async({open})=>{
 for(const mode of ['dbl-only','two-clicks','drag-then-click','drag-clear-dbl']){
 const p=await open('copy',{theme:'dark',nogl:true,permissions:['clipboard-read','clipboard-write']});p.setDefaultTimeout(8000)
 const b=p.locator('#p [data-glass-pick]').first(),r=await b.boundingBox(),x=r.x+8,y=r.y+10
 const alive=async()=>{const t=Date.now();const ok=await Promise.race([p.evaluate(()=>1).then(()=>true),new Promise(r=>setTimeout(()=>r(false),4000))]);return ok?Date.now()-t+'ms':'FROZEN'}
 const race=(q)=>Promise.race([q.then(()=>'done',e=>'err '+e.message.slice(0,900)),new Promise(r=>setTimeout(()=>r('HANGS'),9000))])
 let s=''
 if(mode.startsWith('drag')){await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(r.x+45,y,{steps:4});await p.mouse.up();await p.waitForTimeout(150);s+=' sel='+await p.evaluate(()=>String(getSelection()))}
 if(mode==='drag-clear-dbl')await p.evaluate(()=>getSelection().removeAllRanges())
 if(mode==='two-clicks'){s+=' '+await race(p.mouse.click(x,y));s+=' '+await race(p.mouse.click(x+3,y))}
 else if(mode==='drag-then-click')s+=' '+await race(p.mouse.click(x+5,y))
 else s+=' '+await race(b.dblclick())
 console.log(mode,s,'page',await alive(),await p.evaluate(()=>[String(getSelection()),document.querySelector('#p [data-glass-pick]').dataset.state]).catch(()=>'-'));await p.context().close()
 }}
