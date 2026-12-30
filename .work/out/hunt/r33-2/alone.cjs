const { wrap, reset, read } = require('./watch.cjs')
module.exports = async ({ open, browser }) => {
  wrap(browser)
  for (const [what, tick, more] of [['viewer-auto', true], ['viewer-auto', false], ['map', false, { defaultSelected: 'a' }], ['map', true, { defaultSelected: 'a' }], ['dock', false], ['cookie-consent', false], ['radial-menu', false, { defaultOpen: true }], ['tree-table', true, { defaultExpanded: ['travel', 'far'] }]]) {
    const p = await open('kit/Rig', { nogl: false, wait: 100 })
    await p.evaluate(([what, tick, more]) => rig({ what, tick, more }), [what, tick, more ?? {}])
    await p.waitForTimeout(3500); const first = await p.evaluate(() => (window.log ?? []).join(' ').slice(0, 200)); await reset(p); await p.waitForTimeout(3000); const r = await read(p)
    console.log(`${what} tick=${tick} raf ${r.raf} timers ${r.timers} muts ${r.muts} task ${r.ms}ms before[${first}] calls ${r.log.length} ${r.log.slice(0, 4)}\n   ${r.by.filter(Boolean).join('\n   ').slice(0, 600)}`)
    await p.done()
  }
}
