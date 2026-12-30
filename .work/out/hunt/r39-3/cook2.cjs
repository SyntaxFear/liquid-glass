const L = require('./lib39.cjs')
// nogl: change of mind, presets, start over, min/max, none, a press on an entry, keys, theme choice
module.exports = async ({ open, ok, settle }) => {
  const p = await open('cook/Cook', { width: 1280, height: 900, nogl: true, wait: 2500 })
  const out = async () => p.evaluate(() => [document.querySelector('[data-time]').textContent, document.querySelector('[data-dish]').textContent, ...[...document.querySelectorAll('[role=listbox]')].map((e) => `${e.getAttribute('aria-label')}=${document.getElementById(e.getAttribute('aria-activedescendant'))?.textContent}`)].join(' | '))
  const w = (n) => p.locator(`[role=listbox][aria-label^="${n}"]`)
  await w('Dish').focus(); await p.keyboard.press('ArrowUp'); await settle(p, 900); console.log(' ', await out())
  await w('hours').focus(); await p.keyboard.press('End'); await settle(p, 1200); console.log('  end', await out())
  await w('minutes').focus(); await p.keyboard.press('ArrowUp'); await settle(p, 900); console.log('  up at the longest', await out())
  await p.getByRole('button', { name: 'Start over' }).click(); await settle(p, 1500); console.log('  over', await out())
  await w('minutes').hover(); await p.mouse.wheel(0, 120); await settle(p, 1500); console.log('  wheel', await out())
  await w('People').hover(); await p.mouse.down(); await p.mouse.move(300, 500); await p.getByRole('button', { name: 'Start over' }).focus(); await p.keyboard.press('Enter'); await settle(p, 300); await p.mouse.up(); await settle(p, 1500); console.log('  taken over in a drag', await out())
  await p.getByRole('button', { name: 'Start', exact: true }).click(); await settle(p, 1200); console.log(' ', await p.locator('[data-left]').innerText()); await p.getByRole('button', { name: 'Start again' }).click(); await settle(p, 4500); await p.getByRole('button', { name: 'Start again' }).click(); await settle(p, 4500); console.log('  second', await p.locator('[data-left]').innerText(), 'canvases', await p.locator('body > canvas').count())
  await settle(p, 6000); console.log('  canvases left', await p.locator('body > canvas').count())
  const r = p.locator('[role=radiogroup] [role=radio],[role=tablist] [role=tab]'), st = async () => JSON.stringify(await r.evaluateAll((l) => l.map((e) => [e.getAttribute('aria-label') ?? e.innerText, e.getAttribute('aria-checked') ?? e.getAttribute('aria-selected') ?? e.dataset.state])))
  const one = p.locator('main button').filter({ has: p.locator('svg') }); console.log('  themes', await r.count(), await st(), await one.evaluateAll((l) => l.map((e) => e.getAttribute('aria-label')))); await one.last().click(); await settle(p, 1200); console.log('  one pressed', await st(), await p.evaluate(() => document.documentElement.dataset.theme + document.documentElement.className), await one.evaluateAll((l) => l.map((e) => e.getAttribute('aria-label'))))
  await one.last().click(); await settle(p, 1200); console.log('  again', await st(), await p.evaluate(() => document.documentElement.dataset.theme + document.documentElement.className))
  await p.done()
}
