const { go } = require('./lab.cjs'), { rec, wait } = require('./rec.cjs')
const SEL = { sort: '[data-sortable-row],#after', tree: '[role=treeitem],#after', table: 'tbody tr,#after', item: '[data-glass-item-row],#after', att: '[role=list]>*,#after' }
go(process.argv[2], async ({ fresh }) => {
  for (const [k, dir, red] of [['sort', 'ltr'], ['tree', 'ltr'], ['table', 'ltr'], ['item', 'ltr'], ['sort', 'ltr', 1], ['tree', 'rtl', 1], ['table', 'rtl', 1], ['item', 'rtl', 1]]) { if (process.env.ONLY && !process.env.ONLY.split(',').includes(k)) continue
    const p = await fresh('none', { nogl: true, dir, height: 1000, reducedMotion: red ? 'reduce' : 'no-preference' }); await p.evaluate((k) => { window.kind = k; return mount(['z-del']) }, k); await wait(600)
    const del = (...ids) => p.evaluate((ids) => rows((w) => w.filter((r) => !ids.includes(r.id))), ids), d = ['after', 'v13', 'Row 13', 'Item v13 A line ']
    console.log(`# ${k} ${dir} ${red ? 'reduced' : ''}`)
    console.log(' one', await rec(p, SEL[k], () => del('v2'), 700, { dump: ['after'] }))
    console.log(' the last two', await rec(p, SEL[k], () => del('v13', 'v12'), 700, { dump: ['after'] }))
    console.log(' four at 70', await rec(p, SEL[k], async () => { for (const i of [3, 5, 6, 0]) { await del('v' + i); await wait(70) } }, 800, { dump: ['after'] }))
    console.log(' all back, then gone midway, then back', await rec(p, SEL[k], async () => { await p.evaluate(() => rows(all)); await wait(100); await del('v1', 'v2', 'v3', 'v4'); await wait(100); await p.evaluate(() => rows(all)) }, 900, { dump: ['after'] }))
    console.log(' turned', await rec(p, SEL[k], () => p.evaluate(() => rows((w) => [...w].reverse())), 800, { dump: ['after'] }))
    console.log(' all but one, all', await rec(p, SEL[k], async () => { await p.evaluate(() => rows((w) => w.slice(0, 1))); await wait(120); await p.evaluate(() => rows([])); await wait(120); await p.evaluate(() => rows(all)) }, 900, { dump: ['after'] }))
    console.log(' style left', await p.evaluate(() => [...document.querySelectorAll('#box [style]')].map((e) => e.getAttribute('style')).filter((s) => /height|overflow|min-width/.test(s)).slice(0, 5)))
    await p.context().close() }
})
