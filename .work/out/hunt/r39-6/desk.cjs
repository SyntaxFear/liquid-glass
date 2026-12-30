const R = require('./rig.cjs')
module.exports = async ({ open, ok, settle }) => {
  const W = process.env.W ? { width: 390, height: 844, touch: true } : { width: 1000, height: 800 }, theme = process.env.DARK ? 'dark' : 'light', N = (process.env.W ?? '') + (process.env.DARK ?? ''), P = process.env.P
  const p = await open('desk/Desk', { ...W, theme, nogl: !!process.env.NOGL, wait: 1500 }); await R.count(p); const hit = (l) => (process.env.W ? l.tap() : l.click()), b = (name, o) => p.getByRole('button', { name, ...o }), tab = (name) => p.getByRole('tab', { name })
  const tabs = async (w) => console.log(w, await p.getByRole('tab').evaluateAll((l) => l.map((e) => (e.getAttribute('aria-label') ?? e.textContent) + (e.getAttribute('aria-selected') === 'true' ? '*' : '')).join(' ; ')), '| at', await p.evaluate(() => (document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.textContent ?? '').slice(0, 30)))
  const stored = () => p.evaluate(() => JSON.parse(localStorage.plan).map((t) => `${t.value} ${t.start}..${t.end}`).join(' ; '))
  if (P === 'plan') {
    await hit(tab(/The house/)); await settle(p, 1200); await hit(b('Add a task')); await settle(p, 1200)
    if (!process.env.W) { const bar = await p.evaluate(() => { const c = document.querySelector('[aria-label="The house"]') ?? document.querySelector('[role=tabpanel]'); const s = [...document.querySelectorAll('[role=tabpanel] svg')].sort((a, z) => z.getBoundingClientRect().width - a.getBoundingClientRect().width)[0].getBoundingClientRect(); return [s.x, s.y, s.width, s.height] }); console.log(JSON.stringify(bar)); await p.mouse.move(bar[0] + bar[2] * 0.42, bar[1] + bar[3] * 0.36); await settle(p, 900); await p.screenshot({ path: R.D + `/plan-a${N}.png` }); await p.mouse.down(); for (let i = 1; i < 9; i++) { await p.mouse.move(bar[0] + bar[2] * 0.42 + i * 12, bar[1] + bar[3] * 0.36); await settle(p, 60) } await p.mouse.up(); await settle(p, 1200); console.log(await stored()); await p.screenshot({ path: R.D + `/plan-b${N}.png` }) }
    await hit(b('Take the last away')); await settle(p, 1000); await R.fresh(p, ok, 'plan' + N)
  } else if (P === 'tabs') {
    await tabs('first'); await hit(b(/new tab|^new|^add/i).first()); await settle(p, 1200); await tabs('added'); await p.getByRole('textbox').fill('Milk'); await settle(p, 400); await tabs('typed')
    await hit(b('Save')); await settle(p, 400); await tabs('saved')
    if (!process.env.W) await tab(/Letter to Ada/).click({ button: 'middle' }); else { await hit(tab(/Letter to Ada/)); await settle(p, 900); const r = await tab(/Letter to Ada/).boundingBox(); await p.touchscreen.tap(r.x + r.width - 17, r.y + r.height / 2) } await settle(p, 1500); console.log('dialog', await p.getByRole('alertdialog').count(), (await p.getByRole('alertdialog').allInnerTexts()).join().replace(/\n+/g, '|')); await p.screenshot({ path: R.D + `/ask${N}.png` }); await hit(b('Keep it')); await settle(p, 1000); await tabs('kept')
    await tab(/Letter to Ada/).focus(); await p.keyboard.press('Delete'); await settle(p, 1200); await hit(b('Close it')); await settle(p, 1500); await tabs('closed')
    await tab(/Note 2/).focus(); await p.keyboard.press('Shift+ArrowLeft'); await settle(p, 1200); await tabs('moved'); await R.fresh(p, ok, 'tabs' + N)
  } else {
    await hit(b('Evening').first()); await settle(p, 900); const s = p.getByRole('slider', { name: /stop 1/i }).first(); console.log('stops', await p.getByRole('slider').evaluateAll((l) => l.map((e) => e.getAttribute('aria-label') + '=' + (e.getAttribute('aria-valuetext') ?? e.value ?? e.getAttribute('aria-valuenow'))).join(' ; ')))
    await s.focus(); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight'); await settle(p, 900); await hit(b(/Cover, small/)); await settle(p, 1500); await p.screenshot({ path: R.D + `/grad${N}.png` }); await hit(b(/Lamp/).last()); await settle(p, 900); await p.keyboard.press('Escape'); await settle(p, 1200); console.log('cover', await p.evaluate(() => localStorage.cover)); await p.evaluate(() => scrollTo(0, 0)); await R.fresh(p, ok, 'cover' + N)
  }
  await p.done()
}
