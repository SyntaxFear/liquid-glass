// P=<part,…>: a form field: sent empty (required), chosen, the server's error, chosen again, reset, turned off
const O = __dirname + '/'
const foc = (p) => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'BODY' : `${e.tagName} ${e.getAttribute('role') ?? ''} ${e.getAttribute('aria-label') ?? e.textContent?.slice(0, 30) ?? ''}` })
const jobs = require('./frames.cjs').jobs
module.exports = async ({ open, ok, settle: s }) => {
  for (const part of process.env.P.split(',')) {
    const p = await open('form/F', { nogl: !process.env.GL, theme: process.env.THEME ?? 'light', ...(process.env.PHONE ? { width: 390, height: 780, touch: true } : { width: 1000, height: 800 }), lang: `en&part=${part}&frame=form${process.env.REQ ? '&required' : ''}`, wait: 600, timeout: 6000 })
    const send = async (w) => { await p.getByRole('button', { name: 'Send' }).click(); await s(p, 1000); await see(w) }
    const see = async (w) => console.log('  ', part, w, '\n      focus', await foc(p), '\n      log', await p.evaluate(() => { const l = window.log.join(' | '); window.log.length = 0; return l }), '\n      says', await p.evaluate(() => { const f = document.querySelector('[data-part]') ?? [...document.querySelectorAll('[data-slot=field]')][1]; return (f?.innerText ?? '').replace(/\s+/g, ' ').slice(0, 160) + ' · invalid ' + document.querySelectorAll('[aria-invalid=true],[data-invalid]').length }))
    const job = async () => { const base = jobs[part.replace('seatown', 'seat').replace('zonelocal', 'zone')]; await base(p, s) }
    try {
      await send('sent untouched'); await job(); await see('chosen'); await send('sent')
      await p.getByLabel('Before').fill('bad'); await send('server refuses'); if (process.env.PIC) await p.screenshot({ path: O + `o-${part}-bad.png` })
      if (part.startsWith('seat')) await p.locator('[data-seat=C1]').click(); else if (part.startsWith('zone')) { await p.locator('input[role=combobox]').click(); await s(p, 300); await p.keyboard.type('lisbon'); await s(p, 500); await p.keyboard.press('Enter') } else await job(); await s(p, 500); await see('chosen again')
      await p.getByRole('button', { name: 'Reset' }).click(); await s(p, 600); await see('reset'); if (process.env.PIC) await p.screenshot({ path: O + `o-${part}-reset.png` }); await send('sent after reset')
      await p.getByRole('button', { name: 'Turn off' }).click(); await s(p, 300); await job().catch((e) => console.log('   off: not pressable')); await see('off'); if (process.env.PIC) await p.screenshot({ path: O + `o-${part}-off.png` })
      await p.keyboard.press('Escape'); await p.getByRole('button', { name: 'Turn on' }).click(); await s(p, 300); await job(); await see('on again'); await send('sent at last')
    } catch (e) { ok(part + ' ran', false, e.message.slice(0, 400)) } await p.done()
  }
}
