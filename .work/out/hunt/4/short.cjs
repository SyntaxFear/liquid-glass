module.exports=async({open})=>{for(const d of process.env.D.split(',')){
 const p=await open(d,{nogl:true,width:760,height:+process.env.H||340});try{
 const n=await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-stage] [aria-haspopup],[data-stage] [role=combobox]')].filter(e=>e.getBoundingClientRect().width>0)[0]||document.querySelector('[data-stage] button');e.setAttribute('data-hit','');e.scrollIntoView({block:'center'});return e.textContent.slice(0,20)})
 if(/context/.test(d)){await p.mouse.click(380,170,{button:'right'})}else await p.locator('[data-hit]').click({timeout:4000});await p.waitForTimeout(1300)
 const f=()=>p.evaluate(()=>{const e=[...document.querySelectorAll('[data-glass-popup],[role=menu],[role=dialog]')].filter(e=>e.getBoundingClientRect().height>5)[0];if(!e)return null;const r=e.getBoundingClientRect();const sc=[e,...e.querySelectorAll('*')].filter(x=>/auto|scroll/.test(getComputedStyle(x).overflowY)&&x.scrollHeight>x.clientHeight+1).length;return {top:Math.round(r.top),bottom:Math.round(r.bottom),vh:innerHeight,cut:r.top<-1||r.bottom>innerHeight+1,scrollers:sc,side:e.dataset.side}})
 console.log(d,JSON.stringify(await f())); await p.screenshot({path:`${__dirname}/short-${d}.png`})
 }catch(e){console.log('ERR',d,e.message.slice(0,100))}await p.context().close()}}
