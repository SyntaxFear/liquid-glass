module.exports = async ({ open }) => {
  for (const [id, keys, btn] of [['glass-date-picker-time','10','Book'],['glass-date-picker-time','1016','Book'],['glass-date-picker-time','10162026','Book'],['glass-date-picker-time','','Book'],['glass-time-picker-form','10',null]]) {
    const p = await open(id, { height: 900 }); const f = p.locator('input[data-type]').first()
    await f.click(); if (keys) await p.keyboard.type(keys, { delay: 60 })
    const b = btn ? p.getByText(btn, { exact: true }) : p.locator('button[type=submit]').first()
    await b.click()
    for (const t of [300, 1500]) { await p.waitForTimeout(t); console.log(id, keys, t, await p.evaluate(() => JSON.stringify({ invalid: document.querySelector('[data-slot=field]')?.hasAttribute('data-invalid'), shown: [...document.querySelectorAll('[data-shown]')].map((e) => e.textContent), errs: [...document.querySelectorAll('[data-slot*=error]')].map((e) => [e.dataset.slot, e.textContent, getComputedStyle(e).visibility]), active: document.activeElement?.dataset.type, v: [...document.querySelectorAll('form input[data-type]')].map((e) => [e.dataset.type, e.value, e.validationMessage]) }))) }
    await p.screenshot({ path: `.work/out/hunt/r21-4/half-${id.slice(-4)}-${keys || 'none'}.png` })
    await p.close?.()
  }
}
