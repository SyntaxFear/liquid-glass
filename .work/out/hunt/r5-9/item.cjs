// Item: from the menu, twice quickly, a swipe reversed, one that stays; focus after
const { go } = require('./lab.cjs'), { rec, wait } = require('./rec.cjs')
go(process.argv[2], async ({ fresh }) => {
  for (const [dir, red, touch] of [['ltr'], ['rtl'], ['ltr', 1], ['ltr', 0, 1], ['rtl', 0, 1]]) { const p = await fresh('none', { nogl: true, dir, width: 420, height: 1000, reducedMotion: red ? 'reduce' : 'no-preference', ...(touch ? { hasTouch: true, isMobile: true } : {}) }); await p.evaluate(() => { window.kind = 'item'; return mount(['z-del']) }); await wait(600)
    const S = '[data-glass-item-row],#after', foc = () => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : (a.closest('[data-glass-item-row]')?.textContent ?? '').slice(0, 9) + '|' + (a.getAttribute('aria-label') || a.textContent).slice(0, 20) })
    console.log(`# ${dir} ${red ? 'reduced' : ''} ${touch ? 'touch' : ''}`)
    if (!touch) { const menu = async (i, name) => { await p.locator('[data-glass-item-more]').nth(i).click(); await wait(350); return p.getByRole('menuitem', { name }).first() }
      for (const [i, name] of [[1, 'Archive'], [3, 'Delete']]) { const m = await menu(i, name); console.log(' ' + name, await rec(p, S, () => m.click(), 700, { dump: ['after'] }), 'focus', await foc()) }
      // by keys, last row, then two quickly
      const m = await menu(1, 'Archive'); console.log(' two within 150 ms', await rec(p, S, async () => { await m.click(); await wait(20); await p.locator('[data-glass-item-more]').nth(4).click({ timeout: 2000 }).catch(() => console.log('no click')); await wait(60); await p.getByRole('menuitem', { name: 'Archive' }).first().click({ timeout: 3000 }).catch((e) => console.log('no second')) }, 800, { dump: ['after'] }), 'focus', await foc())
      const n = await p.locator('[data-glass-item-row]').count(); const l = await menu(n - 1, 'Archive'); console.log(' the last', await rec(p, S, () => l.click(), 700, { dump: ['after'] }), 'focus', await foc()) ; console.log(' left', await p.locator('[data-glass-item-row]').count())
    } else { const cdp = await p.context().newCDPSession(p); const T = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); const sg = dir === 'rtl' ? 1 : -1
      const drag = async (i, to, back) => { const b = await p.locator('[data-glass-item-row]').nth(i).boundingBox(); const x0 = dir === 'rtl' ? 60 : 360, y = b.y + 20; await T('touchStart', x0, y); for (let s = 1; s <= 10; s++) { await T('touchMove', x0 + sg * to * s / 10, y); await wait(12) } if (back) for (let s = 1; s <= 8; s++) { await T('touchMove', x0 + sg * to * (1 - s / 8), y); await wait(12) } await T('touchEnd') }
      const RS = S + ',[data-glass-item-row] button'
      console.log(' full', await rec(p, S, () => drag(1, 290), 800, { dump: ['after'] })); console.log(' there and back', await rec(p, S, () => drag(1, 290, true), 700)); console.log(' two rows', await rec(p, S, async () => { await drag(1, 290); await drag(3, 290) }, 900, { dump: ['after'] })); console.log(' left', await p.locator('[data-glass-item-row]').count()) }
    await p.context().close() }
})
