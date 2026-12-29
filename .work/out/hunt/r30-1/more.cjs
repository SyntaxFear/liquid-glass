module.exports = async ({ open, ok, settle }) => {
  const at = (p) => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'BODY' : (e.getAttribute('aria-label') || e.textContent || e.tagName).slice(0, 40) })
  const log = (p) => p.evaluate(() => { const l = window.log.map((x) => x.join(' ')); window.log = []; return l.join('; ') })
  const b = (p, n) => p.getByRole('button', { name: n }).first()
  const draw = async (p, dy = 0) => { const r = await p.getByRole('application').boundingBox(); await p.mouse.move(r.x + 40, r.y + 40 + dy); await p.mouse.down(); await p.mouse.move(r.x + 160, r.y + 90 + dy, { steps: 10 }); await p.mouse.up(); await settle(p, 250) }
  const sketch = async (p, title) => {
    await b(p, 'Open').click(); await settle(p, 700); await draw(p); await draw(p, 30)
    const l = await log(p); ok('each stroke told once', l === 'drawn 1; drawn 2', l)
    ok('still open', (await p.getByRole('dialog').count()) === 1)
    await b(p, /^Color/).click(); await settle(p, 500); console.log('menu items', await p.getByRole('menuitemradio').count(), await at(p))
    await p.keyboard.press('Escape'); await settle(p, 500)
    ok('Escape shuts the menu alone', !(await p.getByRole('menuitemradio').count()) && (await p.getByRole('dialog').count()) === 1, await at(p))
    await b(p, /^Color/).click(); await settle(p, 400); await p.getByRole('menuitemradio').nth(1).click(); await settle(p, 500); console.log('after colour', await at(p))
    await p.getByRole('application').focus(); await p.keyboard.press('Control+z'); await settle(p, 200); const u = await log(p); ok('undo', u === 'drawn 1', u)
    await p.keyboard.press('Control+Shift+z'); await settle(p, 200); const r = await log(p); ok('redo', r === 'drawn 2', r)
    await p.keyboard.press('Escape'); await settle(p, 700); ok('Escape shuts it, focus back', !(await p.getByRole('dialog').count()) && /^Open/.test(await at(p)), await at(p))
  }
  const T = {
    Board: async (p) => {
      await b(p, 'Menu 3').focus(); await p.keyboard.press('Enter'); await settle(p, 500); await p.getByRole('menuitem', { name: 'Rename' }).click(); await settle(p, 800)
      ok('dialog has focus', (await at(p)) === 'Name', await at(p)); await p.keyboard.press('Escape'); await settle(p, 800); ok('focus back to the menu', /^Menu 3/.test(await at(p)), await at(p))
      await b(p, 'Menu 1').click(); await settle(p, 500); await p.getByRole('menuitem', { name: 'Copy' }).click(); await settle(p, 700); ok('copy is there', await p.getByText('Card 6').isVisible(), await at(p))
      await b(p, 'Menu 2').click(); await settle(p, 500); await p.getByRole('menuitem', { name: 'Delete' }).click(); await settle(p, 900)
      const r = await p.evaluate(() => [...document.querySelectorAll('p')].filter((e) => /^Card/.test(e.textContent)).map((e) => { const q = e.parentElement.getBoundingClientRect(); return [e.textContent, q.left, q.top, q.right, q.bottom].map((x) => typeof x === 'number' ? Math.round(x) : x) }))
      ok('gone, none over another', r.length === 5 && !r.some((a, i) => r.some((c, j) => j > i && a[1] < c[3] && c[1] < a[3] && a[2] < c[4] && c[2] < a[4])), JSON.stringify(r)); ok('nothing left open', !(await p.getByRole('menu').count()), await at(p))
    },
    DrawPop: sketch, DrawBox: sketch,
    Candles: async (p) => {
      await b(p, 'Open').click(); await settle(p, 700); await p.getByRole('slider').focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await settle(p, 300); console.log(await log(p))
      await p.keyboard.press('Escape'); await settle(p, 500); ok('Escape: lens first', (await p.getByRole('dialog').count()) === 1 && (await p.getByText('none', { exact: true }).count()) === 1, await log(p))
      await p.keyboard.press('Escape'); await settle(p, 700); ok('then the popover', !(await p.getByRole('dialog').count()) && /^Open/.test(await at(p)), await at(p))
    },
  }
  for (const n of (process.env.ONLY ?? 'Board,DrawPop,DrawBox,Candles').split(',')) { console.log('==', n); const p = await open('more/' + n, { nogl: true, wait: 500, timeout: 6000 }); try { await T[n](p) } catch (e) { ok(n + ' ran', false, e.message.slice(0, 400)) } await p.done() }
}
