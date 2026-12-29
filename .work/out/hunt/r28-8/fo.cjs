module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : (a.getAttribute('aria-label') || a.textContent || a.getAttribute('role') || a.tagName).replace(/\s+/g, ' ').slice(0, 34) + '<' + (a.closest('[data-glass-item-row],li,[role=dialog]')?.textContent ?? '').replace(/\s+/g, ' ').slice(0, 22) + '>' })
  const go = async (n, scene, place, f) => { try { const p = await open('fo/' + scene, { nogl: true, in: place, quiet: true, wait: place ? 900 : 300 }); await f(p); await settle(p, 60); const a = await foc(p); await settle(p, 900); console.log(`${n} | ${place ?? 'Page'} | ${a} | ${await foc(p)}`); await p.done() } catch (e) { console.log(n, place, 'ERR', e.message.slice(0, 200)) } }
  const menu = async (p, i, name) => { await p.locator('[data-glass-item-more]').nth(i).focus(); await p.keyboard.press('Enter'); await settle(p, 450); await p.getByRole('menuitem', { name }).focus(); await p.keyboard.press('Enter') }
  for (const place of process.env.PL ? [process.env.PL] : [undefined, 'Sheet', 'Dialog']) {
    await go('own button, key', 'Items', place, async (p) => { await p.getByRole('button', { name: 'done bravo' }).focus(); await p.keyboard.press('Enter') })
    await go('own button, mouse', 'Items', place, async (p) => { await p.getByRole('button', { name: 'done bravo' }).click() })
    await go('last row, key', 'Items', place, async (p) => { await p.getByRole('button', { name: 'done echo' }).focus(); await p.keyboard.press('Enter') })
    await go('menu Delete', 'Items', place, (p) => menu(p, 1, 'Delete'))
    await go('menu Slow', 'Items', place, async (p) => { await menu(p, 1, 'Slow'); await settle(p, 400) })
    await go('menu Pin', 'Items', place, (p) => menu(p, 2, 'Pin'))
    await go('server', 'Items', place, async (p) => { await p.getByRole('button', { name: 'carol', exact: true }).focus(); await p.evaluate(() => window.drop('carol')) })
    await go('server moves', 'Items', place, async (p) => { await p.getByRole('button', { name: 'carol', exact: true }).focus(); await p.evaluate(() => window.first('carol')) })
    await go('cart bin', 'Cart', place, async (p) => { await p.getByRole('button', { name: /remove.*bravo/i }).focus(); await p.keyboard.press('Enter') })
    await go('to the other list', 'Two', place, async (p) => { await p.getByRole('button', { name: 'bravo' }).focus(); await p.keyboard.press('Enter') })
  }
  if (process.env.PL) return
  await go('news menu', 'News', undefined, (p) => menu(p, 0, /Clear/))
  await go('news server', 'News', undefined, async (p) => { await p.locator('[data-glass-item-more]').nth(1).focus(); await p.evaluate(() => window.drop(['alpha', 'bravo', 'carol'].find((n) => document.activeElement.closest('li').textContent.includes(n)))) })
  await go('clock', 'Clock', undefined, (p) => menu(p, 1, /Remove/))
  await go('board up', 'Board', undefined, async (p) => { await p.getByRole('button', { name: /delta/ }).focus(); await p.evaluate(() => window.score('delta', 900)) })
  await go('board down', 'Board', undefined, async (p) => { await p.getByRole('button', { name: /alpha/ }).focus(); await p.evaluate(() => window.score('alpha', 360)) })
  await go('board out', 'Board', undefined, async (p) => { await p.getByRole('button', { name: /delta/ }).focus(); await p.evaluate(() => window.drop('delta')) })
  await go('board under max', 'Board', undefined, async (p) => { await p.getByRole('button', { name: /delta/ }).focus(); await p.evaluate(() => window.score('delta', 1)) })
  await go('songs gone', 'Songs', undefined, async (p) => { await p.getByRole('button', { name: /bravo/ }).first().focus(); await p.evaluate(() => window.drop('bravo')) })
  await go('songs moved', 'Songs', undefined, async (p) => { await p.getByRole('button', { name: /carol/ }).first().focus(); await p.evaluate(() => window.first('carol')) })
  await go('sortable', 'Sort', undefined, async (p) => { await p.getByRole('button', { name: 'remove bravo' }).focus(); await p.keyboard.press('Enter') })
}
