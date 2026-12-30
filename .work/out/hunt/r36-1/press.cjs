process.env.DIR = __dirname; const lib = require('../../../tools/scenes.cjs')
const M = { plain: {}, pe: { cls: 'pointer-events-none', own: 'pointer-events-auto' }, scaled: { cls: 'scale-95 opacity-80' }, turned: { cls: 'rotate-1 will-change-transform' }, clip: { per: 'overflow-hidden rounded-3xl isolate' }, sel: { cls: 'select-none cursor-pointer' } }
lib.run('main', ['hand'], async ({ open, ok, settle }) => {
  const p = await open('hand/Wrapped', { nogl: true, width: 1400, height: 1150 }), q = (n) => p.locator(`[data-p=${n}]`)
  const t = async (n, what, f) => { try { const r = await f(); ok(`${n} ${what}`, r === true, String(r)) } catch (e) { ok(`${n} ${what}`, false, e.message.slice(0, 200)) } }
  p.setDefaultTimeout(4000)
  for (const v of (process.env.V || Object.keys(M).join(' ')).split(' ')) {
    console.log('==', v); await p.evaluate((o) => window.put(o), M[v]); await settle(p, 800)
    await t(v, 'coupon', async () => { await q('coupon').getByRole('button', { name: /Apply/ }).click(); await settle(p, 700); return /Applied/.test(await q('coupon').ariaSnapshot()) })
    await t(v, 'xy', async () => { const b = await q('xy').locator('[data-carousel-no-drag]').boundingBox(); await p.mouse.move(b.x + b.width * 0.75, b.y + b.height * 0.25); await p.mouse.down(); await p.mouse.move(b.x + b.width * 0.8, b.y + b.height * 0.2, { steps: 4 }); await p.mouse.up(); const r = await q('xy').locator('input[type=range]').evaluateAll((a) => a.map((x) => +x.value)); return Math.abs(r[0] - 83) < 3 && Math.abs(r[1] - 84) < 4 || String(r) })
    await t(v, 'draw', async () => { const b = await q('draw').boundingBox(); const [x, y] = [b.x + 60, b.y + 150]; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 90, y + 60, { steps: 8 }); await p.mouse.up(); await settle(p, 200); const r = await q('draw').locator('svg path').evaluateAll((a) => a.map((e) => e.getBoundingClientRect()).filter((r) => r.width > 60).map((r) => [r.x, r.y, r.width, r.height])); const c = r[0]; return !!c && Math.abs(c[0] - x) < 6 && Math.abs(c[1] - y) < 6 || JSON.stringify([r, x, y]) })
    await t(v, 'card', async () => { const i = q('card').locator('input').first(); await i.click(); return (await i.evaluate((e) => document.activeElement === e)) })
    await t(v, 'flip', async () => { await q('flip').getByText('Porto').click(); await settle(p, 900); return await q('flip').getByText('Three nights').isVisible() })
    await t(v, 'price', async () => { await q('price').getByText('Monthly').click(); await settle(p, 900); return /15/.test(await q('price').ariaSnapshot()) && /a month\b/.test(await q('price').innerText()) })
    await t(v, 'steps', async () => { await q('steps').getByText('Bring your friends').click(); await settle(p, 500); return await q('steps').getByText('They see the plan.').isVisible() })
    await t(v, 'steps tick', async () => { await q('steps').getByRole('checkbox').last().click(); await settle(p, 500); return /2 of 3/.test(await q('steps').innerText()) })
    await t(v, 'sign', async () => { await q('sign').getByText('Continue with work').click(); await settle(p, 200); return true })
    await t(v, 'news more', async () => { await q('news').getByText('1 more').click(); await settle(p, 600); return await q('news').getByText('Hollis Grant').isVisible() })
    const pop = async (n, name, see) => { const b = name ? q(n).getByRole('button', { name }).first() : q(n).locator('button').first(); const at = await b.boundingBox(); await b.click(); await settle(p, 1100); const o = await see(); const bx = await o.boundingBox(); const near = Math.abs(bx.x - at.x) < 330 && Math.abs(bx.y - at.y) < 420; await o.click({ trial: true }); await p.keyboard.press('Escape'); await settle(p, 700); return near || JSON.stringify([at, bx]) }
    await t(v, 'news menu', () => pop('news', /More|Inès/, async () => p.getByRole('menuitem').first()))
    await t(v, 'clock menu', () => pop('clock', /More/, async () => p.getByRole('menuitem').first()))
    await t(v, 'icon', () => pop('icon', null, async () => p.getByRole('dialog').getByRole('gridcell').first()))
    await t(v, 'lang', () => pop('lang', null, async () => p.getByRole('menuitemradio').first()))
    await t(v, 'island', () => pop('island', null, async () => p.getByRole('button', { name: 'Stop' }).first()))
    await p.screenshot({ path: `${__dirname}/p-${v}.png` })
  }
  await p.done()
})
