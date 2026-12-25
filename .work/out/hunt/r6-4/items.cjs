const fs = require('fs')
const rec = (p, sel, ms = 700) => p.evaluate(([sel, ms]) => new Promise((ok) => { const o = [], t0 = performance.now(); const f = () => { const s = [...document.querySelectorAll(sel)].map((r) => `${r.dataset.id}${r.inert ? '*' : ''}@${Math.round(r.getBoundingClientRect().top)}+${Math.round(r.getBoundingClientRect().height)}`).join(' '); if (o.at(-1)?.[1] !== s) o.push([Math.round(performance.now() - t0), s]); performance.now() - t0 < ms ? requestAnimationFrame(f) : ok(o) }; f() }), [sel, ms])
const short = (r) => r.filter((_, i) => i < 2 || i > r.length - 3 || i % 5 === 0).map((x) => x.join(': ')).join('\n   ')
module.exports = async ({ open, ok }) => {
  let p = await open('mail', { nogl: true })
  const act = async (id, name) => { await p.click(`[data-id="${id}"] [data-glass-item-more]`); await p.waitForTimeout(350); const r = rec(p, '[data-id]'); await p.getByRole('menuitem', { name, exact: true }).click(); return r }
  const st = () => p.evaluate(() => ({ g: [...document.querySelectorAll('[data-g]')].map((g) => [...g.children].map((r) => r.dataset.id + (r.hasAttribute('data-selected') ? '!' : '') + (r.inert ? '*' : '') + (r.hasAttribute('data-folded') ? 'F' : ''))), a: document.activeElement.id + '|' + (document.activeElement.closest('[data-id]')?.dataset.id ?? document.activeElement.tagName), log: window.log.splice(0) }))
  const say = async (n) => { await p.waitForTimeout(500); console.log('##', n, JSON.stringify(await st())) }
  console.log(short(await act('Mei', 'Delete'))); await say('deleted the selected')
  await p.click('[data-undo]'); await say('undo')
  // undo while it still folds
  await p.click('[data-id="Bilal"] [data-glass-item-more]'); await p.waitForTimeout(350)
  await p.evaluate(() => { const u = document.querySelector('[data-undo]'); setTimeout(() => u.click(), 160) }); let r = rec(p, '[data-id]', 900); await p.getByRole('menuitem', { name: 'Delete' }).click(); console.log(short(await r)); await say('undo at 160 ms or so')
  console.log(short(await act('Kwame', 'Unpin'))); await say('unpin')
  console.log(short(await act('Ana', 'Unpin'))); await say('the last of a section')
  await p.fill('input', 'k'); await say('filter k'); await act('Kwame', 'Archive'); await say('archived under filter'); await p.fill('input', ''); await say('filter off')
  // two at once
  await act('Priya', 'Delete'); await act('Kofi', 'Delete'); await say('two')
  // keyboard
  await p.focus('[data-id="Lena"] [data-glass-item-more]'); await p.keyboard.press('Enter'); await p.waitForTimeout(350); await p.keyboard.press('End'); await p.keyboard.press('Enter'); await say('keyboard delete of Lena')
  for (const v of ['vpad', 'vabs']) {
    p = await open(v, { nogl: true }); await p.evaluate(() => { document.querySelector('[data-scroll]').scrollTop = 4800 }); await p.waitForTimeout(300)
    await p.click(`[data-id="Row 102"] [data-glass-item-more]`); await p.waitForTimeout(350)
    r = rec(p, '[data-id]'); await p.getByRole('menuitem', { name: 'Delete' }).click(); r = await r; console.log(v, '\n   ' + short(r)); console.log('scrollTop', await p.evaluate(() => document.querySelector('[data-scroll]').scrollTop))
    await p.click(`[data-id="Row 104"] [data-glass-item-more]`); await p.waitForTimeout(350); await p.getByRole('menuitem', { name: 'Star' }).click(); await p.waitForTimeout(500)
    r = rec(p, '[data-id]', 900); await p.evaluate(() => { document.querySelector('[data-scroll]').scrollTop += 400 }); console.log(' scrolled away after a star\n   ' + short(await r))
  }
}
