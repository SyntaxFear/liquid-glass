// what ends the waiting of a React action early
module.exports = async ({ open }) => {
  for (const d of ['PNative', 'PNativeInline', 'PInput', 'PField', 'PKit', 'PKitBare']) for (const what of ['nothing', 'focus', 'type', 'enter']) {
    const p = await open(d), st = () => p.evaluate(() => document.querySelector('button[type=submit]').innerText)
    await p.locator('button[type=submit]').click(); await p.waitForTimeout(250); const a = await st()
    const i = p.locator('input').first(); if (what !== 'nothing') await i.focus(); await p.waitForTimeout(150); const b = await st(); if (what === 'type') await p.keyboard.type('zz'); if (what === 'enter') await p.keyboard.press('Enter'); await p.waitForTimeout(250)
    const c = await st(); await p.waitForTimeout(2800); console.log(d, what, a, b, c, 'calls', await p.evaluate(() => window.calls), 'end', await st()); await p.context().close()
  }
}
