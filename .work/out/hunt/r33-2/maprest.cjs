const { wrap, reset, read } = require('./watch.cjs')
module.exports = async ({ open, browser }) => {
  wrap(browser)
  for (const [tick, more] of [[false, { defaultSelected: 'a' }], [false, {}], [true, {}], [true, { defaultSelected: 'a' }]]) {
    const p = await open('kit/Rig', { nogl: false, wait: 100 })
    await p.evaluate(([tick, more]) => rig({ what: 'map', tick, more }), [tick, more])
    for (let i = 0; i < 7; i++) { await reset(p); await p.waitForTimeout(2000); const r = await read(p); console.log(`tick=${tick} ${JSON.stringify(more)} ${i * 2}s raf ${r.raf} timers ${r.timers} task ${r.ms}ms`) }
    await p.done()
  }
}
