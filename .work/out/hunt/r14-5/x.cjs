const fs = require('fs')
module.exports = async ({ open, ok }) => {
  const f = (p, n) => p.locator(`[data-slot=field]`).filter({ has: p.locator(`label, [data-slot=field-label]`).filter({ hasText: new RegExp(`^${n}$`) }) }).first()
  const B = (name, size, mimeType = 'text/plain') => ({ name, mimeType, buffer: Buffer.alloc(size, 'a') })
  for (const at of ['plain', 'min', 'up']) {
    const p = await open('Files', { nogl: true, height: 1100, at }); p.setDefaultTimeout(6000); const w = (n) => p.waitForTimeout(n)
    const form = () => p.evaluate(() => [...new FormData(document.querySelector('form'))].map(([k, v]) => `${k}=${v.name}:${v.size}`).join(' '))
    const err = () => p.evaluate(() => [...document.querySelectorAll('[data-slot=field][data-invalid]')].map((e) => e.innerText.replace(/\s+/g, ' ').slice(0, 200)).join(' || '))
    const many = () => f(p, 'Many').innerText().then((t) => t.replace(/\s+/g, ' '))
    const pick = async (n, files) => { const [c] = await Promise.all([p.waitForEvent('filechooser'), f(p, n).locator('button').first().click()]); await c.setFiles(files); await w(900) }
    try {
      await p.getByRole('button', { name: 'Send' }).click(); await w(500); console.log(at, 'empty sent:', await err(), '| out', await p.locator('[data-out]').textContent())
      await pick('Many', [B('zero.txt', 0)]); console.log(at, '0 bytes:', await many(), '| form', await form(), '| err', await err())
      await pick('Many', [__dirname + '/same.txt']); await pick('Many', [__dirname + '/same.txt']); console.log(at, 'same again:', await many(), '| form', await form())
      await pick('Many', [B('b.exe', 10, 'application/x-msdownload'), B('big.pdf', 5000, 'application/pdf')]); console.log(at, 'mixed:', await many(), '| form', await form())
      await pick('Many', [B('c.txt', 11), B('d.txt', 12), B('e-bad.txt', 13), B('An extremely long name of a file that goes on and on without any end until it ends in words 2026.txt', 13)]); console.log(at, 'more:', await many(), '| form', await form())
      await w(1500); await p.screenshot({ path: `${__dirname}/files-${at}.png` }); if (at === 'up') console.log(at, 'sent', await p.evaluate(() => window.sent.join()), await many())
      await pick('One', B('x.bin', 3)); await pick('One', B('y.bin', 4)); console.log(at, 'one:', await form())
      await pick('Face', B('broken.png', 40, 'image/png')); await w(400); console.log(at, 'face:', await form(), '| err', await err()); await p.screenshot({ path: `${__dirname}/files2-${at}.png` })
      await p.getByRole('button', { name: 'Send' }).click(); await w(500); console.log(at, 'out', await p.locator('[data-out]').textContent(), await err())
      for (let i = 0; i < 6; i++) { const b = f(p, 'Many').getByRole('button', { name: /^(Remove|Cancel) / }).first(); if (!(await b.count())) break; await b.click(); await w(500) }
      console.log(at, 'all taken away:', await many(), '| form', await form(), '| err', await err())
      await pick('Many', [B('a.txt', 10)]); console.log(at, 'again:', await many()); await p.locator('button[type=reset]').click(); await w(900); console.log(at, 'reset:', await many(), '| form', await form(), '| err', await err())
      await pick('Many', [B('a.txt', 10)]); await w(600); console.log(at, 'after reset:', await form())
    } catch (e) { console.log(at, 'BROKE', e.message.slice(0, 400)); await p.screenshot({ path: `${__dirname}/files-broke-${at}.png` }) }
    await p.context().close()
  }
}
