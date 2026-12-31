module.exports = async ({ open, ok, settle }) => {
  const RATE = +(process.env.RATE ?? 4), GAP = +(process.env.GAP ?? 90)
  await Promise.all((process.env.HOWS ?? 'Second,Tenth,TenthOwn').split(',').map(async (d) => {
    const p = await open('k1/' + d, { nogl: true }), kb = p.keyboard, cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: RATE })
    await p.evaluate(() => { window.log = []; Error.stackTraceLimit = 60; for (const e of document.querySelectorAll('input:not([type=hidden])')) { const d = Object.getOwnPropertyDescriptor(e, 'value') ?? Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'); Object.defineProperty(e, 'value', { configurable: true, get() { return d.get.call(this) }, set(v) { const was = d.get.call(this), n = (t) => t.replace(/\D/g, '').length; if (n(v) === n(was) - 1) window.log.push(`${window.event?.type} ${was} > ${v} ` + new Error().stack.split('\n').slice(2, 40).map((x) => x.trim().split(' ')[1]).join('<')); d.set.call(this, v) } }) } })
    let lost = [], n = 0
    for (let i = 0; i < 6; i++) {
      const c = p.locator('input[autocomplete=cc-number]'); await c.click(); await kb.type('42424242424242421230987', { delay: GAP }); await settle(p, 500); const v = await p.locator('input[autocomplete^=cc]').evaluateAll((a) => a.map((e) => e.value).join('|')); n += 23; if (v !== '4242 4242 4242 4242|12 / 30|987') lost.push(v)
      const m = p.getByLabel('Phone'); await m.click(); await kb.type('5551234567', { delay: GAP }); await settle(p, 500); const x = await m.inputValue(); n += 10; if (x !== '(555) 123-4567') lost.push(x)
      for (const a of ['cc-csc', 'cc-exp', 'cc-number']) { await p.locator(`input[autocomplete=${a}]`).click(); await kb.press('Control+a'); await kb.press('Delete') } await m.click(); await kb.press('Control+a'); await kb.press('Delete'); await settle(p, 450)
    }
    ok(`${d} x${RATE} every ${GAP} ms: ${n} keys`, !lost.length, lost.join('  ') + '\n' + (await p.evaluate(() => window.log.filter((l) => !l.startsWith('input 5') || 1).slice(-3).join('\n')))); await p.done()
  }))
}
