process.env.BARS='1'
const W=(p,t)=>p.waitForTimeout(t)
const read=p=>p.evaluate(()=>[...document.querySelectorAll('[popover][data-open],[data-glass-popup][data-open]')].filter(e=>e.offsetWidth&&!/tooltip/.test(e.dataset.slot||'')).map(c=>{const v=getComputedStyle(c);return (c.dataset.slot||c.getAttribute('role')||'?')+(c.hasAttribute('data-glass-arrived')?' arr':'')+(c.hasAttribute('data-glass-off')?' off':'')+' '+[c,...c.querySelectorAll('*')].filter(e=>/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.clientHeight).map(e=>{let b=e.nextElementSibling;while(b&&!b.matches('[data-glass-scroll-bar]'))b=b.nextElementSibling;return `[${e.clientHeight}/${e.scrollHeight} bar:${b?(b.hasAttribute('data-visible')?'VIS':'no'):'none'} native:${e.offsetWidth-e.clientWidth}]`}).join('')}))
module.exports=async({open})=>{const ids=(process.env.IDS||'').split(',');const gl=!!process.env.GL
 for(const id of ids){try{const p=await open(id,{nogl:!gl,theme:'dark',height:+process.env.H||760});p.setDefaultTimeout(4000)
  const t=p.locator('[data-stage] [aria-haspopup],[data-stage] [role=combobox],[data-stage] [aria-expanded]').first()
  for(let i=0;i<2;i++){ if(/context/.test(id)) await p.locator('[data-stage] [data-slot*=context]').first().click({button:'right'}); else await t.click(); 
   let seen=[];for(let k=0;k<(gl?14:9);k++){await W(p,gl?250:120);const r=(await read(p)).join(' ; ');if(r!==seen[seen.length-1])seen.push(r)}
   console.log(id,'#'+(i+1),'\n    '+seen.join('\n    ')); await p.keyboard.press('Escape');await W(p,gl?900:400); await p.mouse.click(3,3);await W(p,300)}
  await p.context().close()}catch(e){console.log(id,'ERR',e.message.slice(0,200))}}}
