const probe=require('fs').readFileSync(__dirname+'/ev.js','utf8'); const D=process.env.IDS.split(','); const W=process.env.OPT?JSON.parse(process.env.OPT):{}
module.exports=async({open})=>{ const T=Date.now(); const q=[...D]
 const one=async(spec)=>{ const [id,sel]=spec.split('@'); const L=['### '+spec]; try{ const p=await open(id,{nogl:true,...W}); await p.evaluate(probe); const b=p.locator(sel||'[data-stage] button:not([disabled])').first(); 
  const say=async(t)=>{const r=await p.evaluate(()=>__take());L.push(' '+t+(r.length?'':'  -- nothing moves'),...r.slice(0,12).map(x=>'   '+x))}
  for(const by of ['mouse','key']){ const box=await b.boundingBox({timeout:4000}); 
   if(by==='mouse'){await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.waitForTimeout(200);await p.evaluate(()=>__take());await p.mouse.down();await p.mouse.up()} else {await b.focus();await p.waitForTimeout(700);await p.evaluate(()=>__take());await p.keyboard.press('Enter')}
   await p.waitForTimeout(900); await say('open '+by); await p.keyboard.press('Escape'); await p.waitForTimeout(700); await say('Esc after '+by); await p.mouse.move(3,3); await p.waitForTimeout(500)}
  await p.context().close() }catch(e){L.push('ERR '+e.message.slice(0,200))} console.log(L.join('\n')) }
 await Promise.all([0,1,2].map(async()=>{while(q.length&&Date.now()-T<75000)await one(q.shift())})); if(q.length)console.log('LEFT',q.join(',')) }
