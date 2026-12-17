module.exports = async ({ open, ok }) => {
  const p = await open('Empty', { nogl: true, height: 900, wait: 3000 }); p.setDefaultTimeout(6000); const w = (n) => p.waitForTimeout(n)
  const read = (n) => p.evaluate((n) => { const i = document.querySelector(`input[name=${n}]`), r = i.closest('[data-slot=field]'); return [[...r.querySelectorAll('[data-reel-window]')].map((e) => { const m = e.getBoundingClientRect().y + 18; return [...e.children].filter((c) => +getComputedStyle(c).opacity > 0.9 && Math.abs(c.getBoundingClientRect().y + c.getBoundingClientRect().height / 2 - m) < 3).map((c) => c.textContent).join() }).join(' '), i.value] }, n)
  for (const n of ['birth', 'b2']) {
    console.log(n, 'at first', await read(n))
    const b = await p.locator('[data-slot=field]').filter({ has: p.locator(`input[name=${n}]`) }).locator('[data-reel=month]').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); for (let i = 0; i < 3; i++) { await p.mouse.wheel(0, 60); await w(150) } await w(1500)
    const [seen, v] = await read(n); ok(`${n}: with no value, the month turned: what is seen is what is sent`, !!v && v.startsWith(seen.split(' ').at(-1)), seen + ' | ' + v)
  }
  await p.screenshot({ path: `${__dirname}/empty${process.env.PATCH ? '-fix' : ''}.png` }); await p.context().close()
}
