const S=__dirname
const FAKE = () => { navigator.mediaDevices.getUserMedia = async () => { const c = new AudioContext(), o = c.createOscillator(), g = c.createGain(), d = c.createMediaStreamDestination(); g.gain.value = 0.02; o.connect(g).connect(d); o.start(); return d.stream } }
module.exports = async ({ open, ok }) => {
  const doing = async (name, fn) => { try { await fn() } catch (e) { ok(name + ' ran', false, e.message.slice(0, 400)) } }
  const tip = async (p, w) => { let n = 0; for (let i = 0; i < 25 && !n; i++) { await p.waitForTimeout(200); n = await p.evaluate((w) => [...document.querySelectorAll('[data-slot=tooltip-content]')].filter((e) => e.checkVisibility() && e.textContent.trim() === w).length, w) } return n }
  await doing('message', async () => {
    const p = await open('glass-message-basic'); ok('no title left', await p.locator('[data-glass-message] [title]:not([aria-label^=Copy])').count() === 0); ok('no pane before anybody is near', await p.locator('[data-slot=tooltip-content]').count() === 0)
    const m = p.locator('[data-glass-message]').nth(1); await m.hover(); await p.waitForTimeout(250); const r = m.getByRole('button', { name: 'Reply' }); await r.hover(); await p.waitForTimeout(1400); ok('tooltip: Reply', await tip(p, 'Reply') === 1); await p.screenshot({ path: S + '/s-tip.png' })
    const c = m.locator('button[aria-pressed]'); await c.evaluate((e) => (window.was = e)); await c.hover(); await p.waitForTimeout(500); ok('tooltip: who', await tip(p, 'Kwame and Mei') === 1); ok('hover answers', /brightness\(0\.95\)/.test(await c.evaluate((e) => getComputedStyle(e).filter))); ok('the same button', await c.evaluate((e) => e === window.was && e.getAttribute('aria-describedby') === null))
    await c.click(); ok('still gives', await c.getAttribute('aria-pressed') === 'true')
    await m.getByRole('button', { name: 'React' }).click(); await p.waitForTimeout(700); ok('bar still opens', await p.getByRole('button', { name: '👍' }).count() + await p.locator('[data-slot=popover-content]').count() > 0); await p.keyboard.press('Escape'); await p.waitForTimeout(400); ok('focus back', await p.evaluate(() => document.activeElement?.getAttribute('aria-label')) === 'React')
    await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.waitForTimeout(700); ok('tooltip by Tab', await tip(p, 'Reply') === 1, await p.evaluate(() => document.activeElement?.getAttribute('aria-label'))); await p.context().close()
    const a = await open('glass-message-answer'); let empty = 0; for (let i = 0; i < 40; i++) { empty += await a.evaluate(() => [...document.querySelectorAll('[data-stage] li')].filter((l) => !l.textContent.trim()).length); await a.waitForTimeout(100) } ok('no empty bullet', empty === 0); await a.context().close()
  })
  await doing('attachment', async () => {
    const p = await open('glass-attachment-states'); ok('no title', await p.locator('[data-glass-attachments] [title]').count() === 0)
    await p.locator('[data-glass-attachment]').nth(3).hover(); await p.waitForTimeout(1400); ok('tooltip: name', await tip(p, 'The walk.gpx') === 1); await p.screenshot({ path: S + '/s-att-tip.png' })
    await p.locator('[data-glass-attachment]').nth(2).getByRole('button').click(); await p.waitForTimeout(300); ok('retry still works', await p.locator('[data-glass-attachment=failed]').count() === 1); await p.context().close()
    const b = await open('glass-attachment-basic'); await b.keyboard.press('Tab'); await b.waitForTimeout(900); ok('by Tab', await tip(b, 'Harbour in the evening.jpg') === 1, await b.evaluate(() => document.activeElement?.outerHTML.slice(0, 200))); await b.keyboard.press('ArrowRight'); await b.keyboard.press('Delete'); await b.waitForTimeout(500); ok('Delete takes away', await b.locator('[role=listitem]').count() === 2)
    await b.getByRole('button', { name: 'The street' }).count(); await b.locator('button[aria-haspopup]').first().click(); await b.waitForTimeout(1200); ok('lightbox opens', await b.getByRole('dialog').count() === 1); await b.context().close()
  })
  await doing('voice', async () => {
    const p = await open('glass-voice-input-hold'); await p.evaluate(FAKE); const mic = p.locator('[data-glass-voice] > button'); const b = await mic.boundingBox(); await p.mouse.move(b.x + 24, b.y + 24); await p.mouse.down(); await p.waitForTimeout(1300)
    ok('held: no ring', await mic.evaluate((e) => getComputedStyle(e).outlineStyle === 'none')); await p.screenshot({ path: S + '/s-hold.png' })
    await p.mouse.move(b.x - 130, b.y + 24, { steps: 6 }); await p.waitForTimeout(400); await p.screenshot({ path: S + '/s-hold-armed.png' })
    const room = await p.evaluate(() => { const v = document.querySelector('[data-glass-voice]'), d = v.querySelector(':scope > button > span').getBoundingClientRect(), w = [...v.querySelectorAll('span')].find((e) => /^Slide to cancel/.test(e.textContent)).getBoundingClientRect(); return d.left - w.right }); ok('8 px free', room >= 8, room)
    await p.mouse.up(); await p.waitForTimeout(700); ok('thrown away', await p.getByText('Thrown away').count() === 1)
    await mic.focus(); await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(100); ok('ring for keys', await mic.evaluate((e) => getComputedStyle(e).outlineStyle === 'solid')); await p.context().close()
    const s = await open('glass-prompt-input-basic'); const t = s.getByRole('button', { name: 'Search' }); ok('tool on = PICKED', await t.evaluate((e) => getComputedStyle(e).backgroundColor === 'rgb(30, 110, 244)' && getComputedStyle(e).color === 'rgb(255, 255, 255)')); await t.click(); await s.waitForTimeout(300); ok('and off', await t.getAttribute('aria-pressed') === 'false'); await s.screenshot({ path: S + '/s-tool-off.png' }); await s.context().close()
  })
}
