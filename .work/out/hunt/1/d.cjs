process.env.BARS='1'
module.exports = async ({ open }) => {
  const p = await open('glass-time-picker-basic', { nogl: true, width: 700, height: 420 })
  await p.locator('[data-stage] [aria-haspopup]').first().click()
  for (const t of [300, 600, 1000, 1500, 2500]) { await p.waitForTimeout(t)
    if (t === 600) await p.mouse.move(345, 320)
    console.log(t, await p.evaluate(() => { const b = document.querySelector('[data-glass-popup] [data-glass-scroll-bar]'), e = b.previousElementSibling; return [b.outerHTML.slice(0, 200).replace(/class="[^"]*"/, ''), e.tagName, e.scrollHeight, e.clientHeight, !!e.closest('[data-glass-arriving]'), document.elementFromPoint(345,320)?.outerHTML.slice(0,80)].join(' ') })) }
  await p.mouse.wheel(0, 80); await p.waitForTimeout(200); console.log(await p.evaluate(() => document.querySelector('[data-glass-popup] [data-glass-scroll-bar]').hasAttribute('data-visible')))
}
