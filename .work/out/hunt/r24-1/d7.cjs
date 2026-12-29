const D=__dirname
const f=(p)=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('role')||'')+' '+(e.getAttribute('aria-label')||e.innerText||'').slice(0,50)+' '+(e.dataset.slotTime||'')})
module.exports = async ({ open, ok }) => {
  for (const wait of [0, 700]) for (const reduced of [false,true]) { const p = await open('glass-booking-slots-basic',{nogl:true,reduced}); await p.locator('[data-slot-time]:not(:disabled)').nth(2).click(); await p.keyboard.press('Shift+Tab'); console.log('--',wait,reduced, await f(p)); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(wait); console.log(await f(p)); await p.keyboard.press('Enter'); await p.waitForTimeout(700); console.log(await f(p), '|', await p.locator('[id$="-day"]').innerText()); await p.context().close() }
}
