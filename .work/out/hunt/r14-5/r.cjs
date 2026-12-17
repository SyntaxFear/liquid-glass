module.exports = async ({ open, ok }) => {
  const p = await open('Reels', { nogl: true, height: 900, wait: 3000 }); p.setDefaultTimeout(6000); const w = (n) => p.waitForTimeout(n)
  const read = () => p.evaluate(() => Object.fromEntries(['birth', 'next', 'at', 'hour'].map((n) => { const i = document.querySelector(`input[name=${n}]`), r = i.closest('[data-slot=field]'); const seen = [...r.querySelectorAll('[data-reel]')].map((e) => { const win = e.querySelector('[data-reel-window]'), m = win.getBoundingClientRect().y + 18; return [...win.children].filter((c) => Math.abs(c.getBoundingClientRect().y + c.getBoundingClientRect().height / 2 - m) < 8).map((c) => c.textContent).join('?') }).join(' '); return [n, `seen ${seen} | form ${i.value} | ${r.hasAttribute('data-invalid') ? 'INVALID ' + (r.querySelector('[data-slot=field-error]')?.textContent ?? '') : 'ok'}`] })))
  const a = await read(); console.log(a)
  await p.getByRole('button', { name: 'Send' }).click(); await w(700); const b = await read(); console.log(b, await p.locator('[data-out]').textContent())
  await p.screenshot({ path: `${__dirname}/reel-${process.argv[2]}${process.env.PATCH ? '-fix' : ''}.png` })
  ok('the year in the band is the year that is sent', /2008.*form 2008/.test(a.birth) && /2027.*form 2027/.test(a.next), a.birth)
  ok('a form of untouched reels can be sent', (await p.locator('[data-out]').textContent()) === 'sent')
  await p.context().close()
}
