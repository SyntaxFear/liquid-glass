const find = () => { const out=[]; for (const el of document.querySelectorAll('*')) { const s=getComputedStyle(el); if(!/auto|scroll/.test(s.overflowY+s.overflowX))continue; if(el.scrollHeight<=el.clientHeight+1&&el.scrollWidth<=el.clientWidth+1)continue; if(!el.clientHeight||el===document.documentElement||el===document.body)continue; const was=document.activeElement; const h=el.focus; el.focus({preventScroll:true}); const f=document.activeElement===el; was&&was.focus&&was.focus({preventScroll:true}); if(f) out.push([el.tagName,el.getAttribute('role'),el.getAttribute('tabindex'),el.getAttribute('aria-label'),el.className.slice(0,70)].join('|')) } return out }
const D = {
 'glass-combobox-basic': p=>p.locator('input').first().click(),
 'glass-multi-select-basic': p=>p.locator('input').first().click(),
 'glass-phone-input-basic': p=>p.locator('[data-stage] button').first().click(),
 'glass-tags-input-suggestions': p=>p.locator('input').first().pressSequentially('a'),
 'glass-command-basic': async()=>{}, 'glass-command-dialog': p=>p.locator('[data-stage] button').first().click(),
 'glass-search-basic': async p=>{ await p.locator('input').first().click(); await p.keyboard.type('a') },
 'glass-select-basic': p=>p.locator('[data-stage] button').first().click(),
 'glass-select-search': p=>p.locator('[data-stage] button').first().click(),
 'glass-emoji-picker-basic': p=>p.locator('[data-stage] button').first().click(),
 'glass-emoji-picker-panel': async()=>{}, 'glass-prompt-input-basic': async p=>{ await p.locator('textarea').first().click(); await p.keyboard.type('/') },
 'glass-time-picker-basic': p=>p.locator('[data-stage] button').first().click(), 'glass-tree-view-basic': async()=>{},
}
module.exports = async ({open})=>{ for (const d of (process.env.D?process.env.D.split(','):Object.keys(D))) { let p; try { p=await open(d,{nogl:true,height:520}); p.setDefaultTimeout(5000); await (D[d]||(async()=>{}))(p); await p.waitForTimeout(700); console.log(d, JSON.stringify(await p.evaluate(find),null,1)) } catch(e){console.log(d,'ERR',e.message.slice(0,120))} await p?.context().close() } }
