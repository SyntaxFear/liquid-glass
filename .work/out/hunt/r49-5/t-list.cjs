module.exports = async (L) => {
  for (const how of (process.env.HOW ?? ',Sheet,Dialog').split(',')) {
    let f = await L.app('virtual-list-basic', how), { p } = f; const vp = p.locator('[data-inside] [data-slot=scroll-area-viewport]').first(), top = () => vp.evaluate((e) => Math.round(e.scrollTop)), rows = () => p.locator('[data-inside] li[data-index]').count()
    const st = async () => `top ${await top()} page ${await f.y()} body ${JSON.stringify(await f.body())} rows ${await rows()} layer ${await p.locator('[data-inside]').count()} sel ${await p.locator('[data-inside] [aria-current],[data-inside] [aria-pressed=true],[data-inside] [aria-selected=true],[data-inside] [data-selected]').first().innerText().catch(() => '-')}`.replace(/\n/g, ' ')
    L.log('VL', how || 'page', (await f.seen(vp)).r, 'wide', await f.wide(), await st())
    await f.drag(vp, 0, -200, { n: 10, gap: 20 }); L.log(' slow drag up', await st(), await f.clicks())
    await f.drag(vp, 0, -150, { n: 3, gap: 8 }); await f.s(900); L.log(' flick', await st(), await f.clicks())
    await f.drag(vp, 150, 0, { n: 10 }); L.log(' sideways', await st(), await f.clicks())
    const row = p.locator('[data-inside] li[data-index]').nth(5); await f.tap(await (async () => { const [x, y] = await f.at(vp); return [x, y] })()); L.log(' tap row', await st(), await f.clicks())
    const [x, y, b] = await f.at(vp); await f.hold([x, y], 700); L.log(' hold row', await st(), await f.clicks())
    // the bar
    const bar = p.locator('[data-inside] [data-slot*=scrollbar]').first(); L.log(' bar', await bar.count(), await p.evaluate(() => [...new Set([...document.querySelectorAll('[data-inside] [data-slot]')].map((e) => e.dataset.slot))]))
    await f.drag([b.x + b.width - 6, b.y + 20], 0, 150, { n: 12 }); L.log(' drag at right edge', await st())
    for (const n of ['Last', 'First', 'Chosen']) { await f.tapAll(p.locator('[data-inside]').getByRole('button', { name: n, exact: true }), 900); L.log(' ' + n, await st()) }
    await p.setViewportSize({ width: 760, height: 390 }); await f.s(400); L.log(' turned', (await f.seen(vp)).r, await st()); await p.setViewportSize({ width: 390, height: 760 }); await f.s(400); L.log(' back', await st()); L.log('told', await f.told()); await f.done()
    f = await L.app('virtual-list-more', how); p = f.p; const v = p.locator('[data-inside] [data-slot=scroll-area-viewport]').first()
    for (let i = 0; i < 9; i++) { await f.drag(v, 0, -240, { n: 4, gap: 8, after: 700 }); } await f.s(1200); L.log(' more', await v.evaluate((e) => [e.scrollTop, e.scrollHeight]), await p.locator('[data-inside] li').last().innerText(), await f.told()); if (how === '') await f.shot('vl-more'); await f.done()
  }
}
