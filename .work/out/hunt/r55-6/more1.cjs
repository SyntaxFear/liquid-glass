const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => {
  const { open, settle, ok } = x, T = !!process.env.TOUCH, rtl = process.env.RTL
  const p = await open('more/Streets', { nogl: true, width: T ? 390 : 900, height: 800, touch: T, dir: rtl ? 'rtl' : 'ltr' }), { pic, step, b } = require(D + '/lib.cjs')(x, p, T ? 'mt' : 'm'), go = (l) => T ? l.tap() : l.click()
  const pick = async (n) => { await go(b('All')); await settle(p, 600); await go(p.getByRole('menuitem', { name: n })) }
  const at = () => p.evaluate(() => { const v = [...document.querySelectorAll('[data-slot=scroll-area-viewport]')].find((e) => e.clientHeight && e.querySelector('li')); return v && `${Math.round(v.scrollTop)} left ${Math.round(v.scrollHeight - v.clientHeight - v.scrollTop)}` })
  const seen = () => p.evaluate(() => { const t = document.querySelector('[role=tab][aria-selected=true]').getBoundingClientRect(), b = document.querySelector('[role=tablist]').getBoundingClientRect(); return `${document.querySelector('[role=tab][aria-selected=true]').textContent} ${t.left >= b.left - 2 && t.right <= b.right + 2 ? 'in sight' : 'OUT ' + [t.left, t.right, b.left, b.right].map(Math.round)}` })
  for (const s of ['Mill Lane', 'Church Hill', 'Quay Side', 'Well Close', 'Long Acre', 'Tower Green', 'Orchard Way']) await step(s, () => pick(s), 900)
  console.log(await seen(), await at()); await pic(1)
  await step('mill', () => pick('Mill Lane'), 900); console.log(await seen(), await at()); await pic(2)
  await step('send', async () => { await go(p.getByRole('textbox')); await p.keyboard.type('The lamp is out'); await p.keyboard.press('Enter') }, 300); console.log(await at()); await settle(p, 800); console.log(await at()); await pic(3)
  await step('older', () => go(b('Older')), 600); console.log(await at())
  await step('close by key', async () => { await p.getByRole('tab', { selected: true }).focus(); await p.keyboard.press('Delete') }, 700); console.log(await seen()); await pic(4)
  await step('end', () => p.keyboard.press('End'), 600); console.log(await seen()); await step('close last', () => p.keyboard.press('Delete'), 600); console.log(await seen()); await pic(5)
  await step('drag', async () => { const r = await p.getByRole('tab').nth(1).boundingBox(); if (T) return; await p.mouse.move(r.x + 20, r.y + 14); await p.mouse.down(); await p.mouse.move(r.x + 60, r.y + 14, { steps: 4 }); await p.mouse.move(r.x + 180, r.y + 14, { steps: 6 }); await p.mouse.up() }, 800); console.log(await p.getByRole('tab').allTextContents()); await pic(6)
  await p.done()
}
