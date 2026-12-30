module.exports = async ({ open, ok }) => {
  const want = (process.env.ONLY ?? 'back,coupled,pairs,nested').split(',')
  if (want.includes('back')) {
    const p = await open('pair/Back', { nogl: true, width: 1000 })
    for (const s of ['leaderboard', 'org_chart', 'storage_meter', 'weather_card', 'hold_button', 'candlestick_chart', 'funnel_chart', 'masonry_grid', 'like_button', 'call_controls', 'tilt_card', 'notification_center', 'month_picker']) {
      for (const how of ['same', 'data', 'width', 'both']) {
        await p.evaluate(([s]) => { setS(''); setV(0); setHid(false); setFresh(false); setWide(420) }, [s]); await p.waitForTimeout(60)
        await p.evaluate((s) => setS(s), s); await p.waitForTimeout(900)
        await p.evaluate(() => setHid(true)); await p.waitForTimeout(150)
        await p.evaluate((h) => { if (h !== 'same' && h !== 'width') setV(1); if (h === 'width' || h === 'both') setWide(300) }, how); await p.waitForTimeout(150)
        await p.evaluate(() => { setHid(false); setFresh(true) }); await p.waitForTimeout(1700)
        const d = await p.evaluate(() => { const list = (q) => { const r = document.querySelector(q), z = r.getBoundingClientRect(); return [...r.querySelectorAll('*')].filter((e) => !e.closest('style')).map((e) => { const b = e.getBoundingClientRect(); return `${e.tagName}${e.dataset.mark ?? e.dataset.card ?? ''} ${Math.round(b.x - z.x)} ${Math.round(b.y - z.y)} ${Math.round(b.width)} ${Math.round(b.height)} ${e.getAttribute('d') ?? ''} ${e.children.length ? '' : e.textContent}` }) }; const a = list('[data-a]'), b = list('[data-b]'); if (a.length !== b.length) return `count ${a.length} ${b.length}`; for (const l of [a, b]) l.forEach((x, i) => { if (/^\S+ \S+ \S+ 0 0 /.test(x)) l[i] = '' }); const o = a.map((x, i) => (x === b[i] ? 0 : `${x} | ${b[i]}`)).filter(Boolean); return o.length ? `${o.length}: ${o.slice(0, 3).join(' ;; ')}` : '' })
        ok(`${s} back, ${how}`, !d, d.slice(0, 500))
      }
    }
    await p.done()
  }
  if (want.includes('coupled')) {
    const p = await open('pair/Coupled', { nogl: true }), a = () => p.textContent('#a')
    const b = await p.locator('[role=slider]').first().boundingBox()
    await p.mouse.move(b.x + 200, b.y + 100); await p.waitForTimeout(200); const one = await a()
    await p.mouse.down(); await p.waitForTimeout(100); const two = await a(); await p.mouse.up(); await p.waitForTimeout(300); const three = await a()
    ok('two charts read together: a press in one keeps what is read', one !== 'null' && one === two && two === three, `${one} ${two} ${three}`)
    const b2 = await p.locator('[role=slider]').nth(1).boundingBox(); await p.mouse.move(b2.x + 100, b2.y + 100); await p.waitForTimeout(150); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(200); ok('and in the other one', (await a()) !== 'null', await a())
    await p.click('#else'); ok('a press elsewhere puts it away', (await a()) === 'null', await a()); await p.keyboard.press('Shift+Tab'); const k1 = await a(); await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(100); ok('and with Tab', k1 !== 'null' && (await a()) !== 'null', k1 + ' ' + (await a())); await p.done()
    const t = await open('pair/Coupled', { nogl: true, touch: true }), c = await t.locator('[role=slider]').first().boundingBox(), e = await t.locator('[role=slider]').nth(1).boundingBox(), at = () => t.textContent('#a')
    const got = []; for (const [x, y] of [[c.x + 200, c.y + 90], [c.x + 200, c.y + 90], [e.x + 100, e.y + 90], [c.x + 200, c.y + 90]]) { await t.touchscreen.tap(x, y); await t.waitForTimeout(300); got.push(await at()) }
    await t.tap('#else'); await t.waitForTimeout(200); got.push(await at()); ok('taps read, and one elsewhere puts away', got.slice(0, 4).every((x) => x !== 'null') && got[4] === 'null', got.join(' ')); await t.done()
  }
  if (want.includes('pairs')) {
    const p = await open('pair/Pairs', { nogl: true, height: 900 })
    const look = () => p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); const twice = ids.filter((x, i) => ids.indexOf(x) !== i); const lost = []; for (const a of ['aria-labelledby', 'aria-controls', 'aria-describedby', 'aria-owns', 'aria-activedescendant']) for (const e of document.querySelectorAll(`[${a}]`)) for (const i of e.getAttribute(a).split(/\s+/)) if (i && !document.getElementById(i)) lost.push(`${a} ${e.tagName} ${e.closest('[data-pair]')?.dataset.pair}`); return { twice, lost, wrong: [...document.querySelectorAll('[data-pair]')].flatMap((c) => [...c.querySelectorAll('[aria-labelledby],[aria-describedby]')].filter((e) => { const t = document.getElementById(e.getAttribute('aria-labelledby')?.split(' ')[0] ?? ''); return t && !c.contains(t) }).map(() => c.dataset.pair)) } })
    console.log(JSON.stringify(await look()))
    for (const [k, sel, inn] of [['bell', 'button[aria-haspopup]', '[role=dialog]'], ['month_picker', '[data-month-field] button', '[role=dialog]'], ['share_sheet', 'button', '[role=dialog]']]) for (const i of [1, 0]) {
      await p.locator(`[data-pair=${k}${i}] ${sel}`).first().click(); await p.waitForTimeout(700); const n = await p.locator(inn).count(), l = await look(); ok(`${k}${i} opens alone`, n === 1 && !l.twice.length, `${n} ${JSON.stringify(l)}`); await p.keyboard.press('Escape'); await p.waitForTimeout(700)
      ok(`${k}${i} shuts and gives the focus back`, (await p.locator(inn).count()) === 0 && (await p.evaluate(() => document.activeElement?.closest('[data-pair]')?.dataset.pair)) === k + i)
    }
    await p.locator('[data-pair=leaderboard1] button').first().focus(); await p.locator('[data-pair=org_chart1] [data-card=lena]').click(); await p.waitForTimeout(400)
    ok('org chart: the other one keeps its own', (await p.evaluate(() => [0, 1].map((i) => document.querySelector(`[data-pair=org_chart${i}] [aria-selected=true] [data-card]`)?.dataset.card).join())) === 'mateo,lena')
    await p.done()
  }
  if (want.includes('nested')) {
    const p = await open('pair/Nested', { nogl: !process.env.GL, height: 900 })
    const inner = await p.locator('[data-inner]').boundingBox(), outer = await p.locator('[data-outer]').boundingBox()
    const lay = () => p.evaluate(() => [getComputedStyle(document.querySelector('[data-layer]')).transform, document.querySelector('[data-inner]').style.transform, document.querySelector('[data-outer]').style.transform, getComputedStyle(document.querySelector('[data-layer]')).getPropertyValue('--glass-tilt-x')])
    console.log('rest', await lay()); await p.mouse.move(outer.x + outer.width - 20, outer.y + 20); await p.waitForTimeout(700); console.log('outer', await lay())
    await p.mouse.move(inner.x + 20, inner.y + 20); await p.waitForTimeout(700); console.log('inner', await lay())
    await p.mouse.move(900, 5); await p.waitForTimeout(900); console.log('away', await lay())
    await p.click('[data-month-field] button'); await p.waitForTimeout(900); const d = await p.locator('[role=dialog]').boundingBox(), f = await p.locator('[data-month-field]').boundingBox(); console.log('month in tilt', JSON.stringify([d, f])); if (process.env.GL) await p.screenshot({ path: __dirname + '/nested.png' }); await p.locator('[role=gridcell]').nth(3).click(); await p.waitForTimeout(700); console.log(await p.innerText('[data-month-field]'))
    const h = await p.locator('button:has-text("Hold to delete")').boundingBox(); await p.mouse.move(h.x + 20, h.y + 10); await p.mouse.down(); await p.waitForTimeout(600); await p.mouse.up(); ok('held in a grid', (await p.evaluate(() => window.done)) === 1)
    console.log(await p.evaluate(() => [...document.querySelectorAll('[data-in] > *')].map((e) => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height].map(Math.round).join() }).join(' ')))
    await p.done()
  }
}
