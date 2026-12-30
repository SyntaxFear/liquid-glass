const L = require('./lib39.cjs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.T ?? 'light', ph = process.env.PH, gl = process.env.GL, o = ph ? { theme, width: 390, height: 844, touch: true } : { theme, width: 1280, height: 900 }
  const p = await open('call/Call', { ...o, nogl: !gl, wait: gl ? 2500 : 1500, quiet: true }); if (gl) await L.count(p)
  const hit = (l) => (ph ? l.tap() : l.click()), name = (x) => p.getByRole('button', { name: x }), T = Date.now(), log = (...a) => console.log(`  ${((Date.now() - T) / 1000).toFixed(0)}s`, ...a), shot = (n) => p.screenshot({ path: `${__dirname}/call-${theme}${ph ?? ''}-${n}.png` })
  const row = () => p.getByRole('button').evaluateAll((l) => l.map((b) => (b.getAttribute('aria-label') || b.innerText).replace(/\s+/g, ' ')))
  log(await row())
  // stories: open, next with a press, reply, next person, to the broken one, back, close
  if (!process.env.CALL) {
    await hit(name(/Nino/).first()); await settle(p, 1200); const d = p.getByRole('dialog').first(), vis = () => d.evaluate((e) => [...e.querySelectorAll('[role=group],[role=img],img,[role=status]')].filter((x) => x.getBoundingClientRect().width > 0).map((x) => x.getAttribute('aria-label') ?? x.getAttribute('alt') ?? x.innerText).join(' / ')); log('story', await vis()); if (gl) await shot('story')
    const box = await d.boundingBox(); log(JSON.stringify(box)); const vw = o.width, tap = (x, y) => (ph ? p.touchscreen.tap(x, y) : p.mouse.click(x, y))
    const f = p.getByLabel('Reply'); await hit(f.first()); await p.keyboard.type('Lovely'); await p.keyboard.press('Enter'); await settle(p, 500); log('field after', await f.first().inputValue().catch((e) => 'none')); await p.evaluate(() => document.activeElement.blur())
    for (let i = 0; i < 4; i++) { await tap(vw / 2 + 60, 420); await settle(p, 900); log('next', await p.getByRole('dialog').count() ? await vis() : 'shut', await f.first().getAttribute('placeholder').catch(() => '-')) }
    if (gl) await shot('broken'); await tap(ph ? 20 : vw / 2 - 150, 420); await settle(p, 900); log('back', await vis())
    await hit(name('Close').first()); await settle(p, 1200); log('closed', await p.getByRole('dialog').count(), await p.locator('[data-replied]').innerText(), 'focus', await p.evaluate(() => document.activeElement.getAttribute('aria-label') ?? document.activeElement.innerText)); log((await row()).slice(0, 4))
    await hit(name('Follow Zed')); await settle(p, 500); await hit(name(/Zed/).first()); await settle(p, 1200); log('zed', await vis()); await p.keyboard.press('Escape'); await settle(p, 900); await hit(name('Unfollow Zed')); await settle(p, 500); log((await row()).slice(0, 4))
    if (process.env.ST) return p.done()
  }
  await hit(name('Call').first()); await settle(p, 300); log('calling', await name('Call').first().getAttribute('aria-busy'), await name('Call').first().getAttribute('aria-disabled')); await settle(p, 2500); log(await row(), 'focus', await p.evaluate(() => document.activeElement.getAttribute('aria-label')), await p.locator('[role=timer],time').allInnerTexts())
  await hit(name('Stop video')); await settle(p, 400); await hit(name(/hand/i).first()); await settle(p, 400); await hit(name(/hand/i).first()); await settle(p, 400); await hit(name('Mute')); await settle(p, 900)
  log(await p.getByRole('button').evaluateAll((l) => l.filter((b) => b.hasAttribute('aria-pressed')).map((b) => `${b.getAttribute('aria-label')} ${b.getAttribute('aria-pressed')}`)), await p.locator('[data-said]').allInnerTexts()); if (gl) { await settle(p, 2500); await shot('call'); log('idle', await L.idle(p)) }
  await hit(name('Leave')); await settle(p, 900); await hit(name('Remove').first()); await settle(p, 600); log(await p.locator('[data-said]').allInnerTexts(), 'focus', await p.evaluate(() => document.activeElement.innerText.slice(0, 30)))
  await hit(name('Call').first()); await settle(p, gl ? 3500 : 1200); log('again', await p.getByRole('button').evaluateAll((l) => l.filter((b) => b.hasAttribute('aria-pressed')).map((b) => `${b.getAttribute('aria-label')} ${b.getAttribute('aria-pressed')}`)))
  await hit(name('Leave')); await settle(p, gl ? 2500 : 500)
  await L.used(p, 'call/Call', o, { cam: true, said: ['Hand down', 'Left', 'Left'], seen: process.env.CALL ? [] : ['n1', 'n2', 'm1', 'i1', 'i2'] }, `call-${theme}${ph ?? ''}${gl ? '-gl' : ''}`)
  await p.done()
}
