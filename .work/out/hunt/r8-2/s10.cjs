module.exports = async ({ open }) => {
 for (const touch of [false, true]) {
  const p = await open('Reels', { theme: 'dark', ...(touch ? { touch: true, width: 390, height: 780 } : {}), wait: 4000 })
  const say = async (n) => console.log(touch ? 'phone' : 'desk', n, JSON.stringify(await p.evaluate(() => [window.a, [...document.querySelectorAll('[role=spinbutton]')].map((e) => e.getAttribute('aria-valuetext') ?? e.value)])))
  await say('start'); await p.screenshot({ path: `s10-${touch ? 'phone' : 'desk'}-1.png` })
  for (const [f, i] of [['wake', 0], ['day', 1]]) {
    const b = await p.locator(`[data-name=${f}] [role=spinbutton]`).nth(i).boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2
    // a press on the entry two below the band, as a visitor takes 'three later'
    if (touch) await p.touchscreen.tap(x, y + 40); else await p.mouse.click(x, y + 40)
    await p.waitForTimeout(2500); await say(f + ' one wheel turned')
  }
  await p.screenshot({ path: `s10-${touch ? 'phone' : 'desk'}-2.png` })
  await p.getByText('None').click(); await p.waitForTimeout(1500); await say('None pressed'); await p.screenshot({ path: `s10-${touch ? 'phone' : 'desk'}-3.png` })
  await p.context().close()
 }
}
