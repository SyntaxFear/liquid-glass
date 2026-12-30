const L = require('./lib39.cjs')
// PART=0 behaviour without GL, 1..: real glass
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.T ?? 'light', ph = process.env.PH, gl = process.env.GL, o = ph ? { theme, width: 390, height: 1700, touch: true } : { theme, width: 1280, height: 900 }
  const p = await open('work/Work', { ...o, nogl: !gl, wait: gl ? 3000 : 1800 }); if (gl) await L.count(p)
  const hit = (l) => (ph ? l.tap() : l.click()), name = (x) => p.getByRole('button', { name: x }), T = Date.now(), log = (...a) => console.log(`  ${((Date.now() - T) / 1000).toFixed(0)}s`, ...a)
  const shot = (n) => p.screenshot({ path: `${__dirname}/work-${theme}${ph ?? ''}-${n}.png` })
  const cloud = () => p.evaluate(() => [...document.querySelectorAll('table tbody tr')].slice(0, 3).map((r) => r.innerText.replace(/\s+/g, ' ')).join(','))
  log(await cloud(), await p.locator('article').count(), 'names', await p.getByRole('button').evaluateAll((l) => l.map((b) => b.getAttribute('aria-label') || b.innerText)))
  // workspace: choose, waits, others change
  await hit(name(/^Workspace/)); await settle(p, 900); if (gl) await shot('menu'); await hit(p.getByRole('menuitemradio', { name: /North/ }).or(p.getByRole('option', { name: /North/ }))); await settle(p, 250); log('busy', await name(/^Workspace/).getAttribute('aria-busy'), await name(/^Workspace/).innerText()); await settle(p, 2200)
  log('switched', await name(/^Workspace/).innerText(), await p.locator('h1').innerText(), await cloud(), await p.locator('article').first().innerText())
  await hit(name(/^Workspace/)); await settle(p, 900); await hit(p.getByRole('menuitem', { name: 'New workspace' })); await settle(p, 700); await hit(name(/^Workspace/)); await settle(p, 900); log('list', (await p.getByRole('menu').innerText()).replace(/\n/g, ' ')); await hit(p.getByRole('menuitemradio', { name: /Team/ })); await settle(p, 2400); log('team', await p.locator('h1').innerText())
  // icon
  await hit(name(/Icon of the project/)); await settle(p, 1000); await p.keyboard.type('food odd'); await settle(p, 500); if (gl) await shot('icon'); await hit(p.getByRole('dialog').locator('[data-glass-pick],[role=gridcell] button,[role=option]').filter({ hasNot: p.locator('input') }).locator('visible=true').nth(1)); await settle(p, 900); log('icon', await name(/Icon of the project/).getAttribute('aria-label'), 'dialogs', await p.getByRole('dialog').count())
  // month, download
  await hit(p.getByRole('button', { name: /Month/ })); await settle(p, 900); await hit(p.getByRole('dialog').getByText('Mar', { exact: true })); await settle(p, 1800); log('month', await cloud())
  await hit(name(/^Download/)); await settle(p, 1100); log('dl', await p.locator('h1 + button').getAttribute('aria-label') ?? await p.locator('h1 + button').innerText()); await settle(p, 2000); log('dl later', await p.locator('h1 + button').getAttribute('aria-label') ?? await p.locator('h1 + button').innerText())
  // comments
  const heard = async () => p.locator('article').evaluateAll((l) => l.map((a) => a.innerText.replace(/\s+/g, ' ').slice(0, 90)))
  await hit(name(/^Like/).first()); await hit(name(/^Reply/).first()); await settle(p, 500); await p.keyboard.type('Good news'); await hit(name('Send').last()); await settle(p, 1400); log(JSON.stringify(await heard())); if (gl) await shot('reply')
  await hit(name(/More/).last()); await settle(p, 800); await hit(p.getByRole('menuitem', { name: 'Edit' })); await settle(p, 500); await p.keyboard.press('Control+A'); await p.keyboard.type('Changed words'); await hit(name('Save')); await settle(p, 900); await hit(name(/More/).first()); await settle(p, 800); await hit(p.getByRole('menuitem', { name: 'Delete' })); await settle(p, 900); log(JSON.stringify(await heard()), 'focus', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 120)))
  await hit(p.locator('nav button').last().or(p.locator('header button').last()).last()); await settle(p, gl ? 2500 : 600); log('theme', await p.evaluate(() => document.documentElement.dataset.theme))
  if (gl) { await settle(p, 3000); log('idle', await L.idle(p)); await hit(name('Keep')); const st = JSON.parse(await p.evaluate(() => window.state)); await settle(p, 1500); await L.compare(open, p, 'work/Work', { ...o, theme: theme === 'light' ? 'dark' : 'light' }, st, `work-${theme}${ph ?? ''}-end`) }
  await p.done()
}
