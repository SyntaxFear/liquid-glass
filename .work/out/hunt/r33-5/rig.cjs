const { arm, cost, gc } = require('./lib5.cjs')
// S=rest|scroll|go ONLY=a,b GL=1 OPEN=1
module.exports = process.env.F ? require("./" + process.env.F + ".cjs") : async ({ open, ok, browser, settle }) => {
  arm(browser); const nogl = !process.env.GL, S = process.env.S ?? 'rest'
  let p = await open('rig/Rig', { nogl })
  const names = process.env.ONLY ? process.env.ONLY.split(',') : await p.evaluate(() => names)
  const OP = { 'story-viewer': { defaultOpen: true }, 'story-held': { defaultOpen: true }, 'gradient-picker': { defaultOpen: true }, 'workspace-switcher': { defaultOpen: true }, cascader: { defaultOpen: true, defaultValue: ['eu', 'pt', 'lis'] }, 'time-zone-picker': { click: 1 }, 'country-picker': { click: 1 } }
  if (S === 'rest') for (const n of names) {
    const line = []
    for (const [label, o] of [['shut', {}], ...(OP[n] ? [['open', { p: OP[n].click ? {} : OP[n] }]] : []), ['away', { top: 2500 }]]) for (const tick of [0, 100]) {
      await p.evaluate(({ n, o, tick }) => { rig({ name: '', tick: 0, top: 0, p: {} }); calls.length = 0; rig({ name: n, ...o, tick }) }, { n, o, tick })
      if (label === 'open' && OP[n].click) await p.locator('[data-rig] input').first().click()
      await settle(p, nogl ? 1500 : 2500); const before = await p.evaluate(() => calls.join(' '))
      if (process.env.T) await p.evaluate(() => { __who = {}; __trace = 1 })
      const c = await cost(p, +process.env.MS || 1500)
      line.push(`${label}${tick ? '+tick' : ''} ${Object.entries(c).filter(([, v]) => v).map(([k, v]) => k + v).join(' ')}${before ? ' {' + before.slice(0, 160) + '}' : ''}`)
      if (process.env.T) line.push(JSON.stringify(await p.evaluate(() => { __trace = 0; return Object.entries(__who).sort((a, b) => b[1] - a[1]).slice(0, 12) }), null, 1))
      if (label === 'open') await p.keyboard.press('Escape')
    }
    console.log(n + '\n   ' + line.join('\n   '))
  }
  if (S === 'go') for (const n of names) for (const op of OP[n] && !OP[n].click ? [0, 1] : [0]) {
    const cyc = (k, wait) => p.evaluate(async ({ n, k, o, wait }) => { for (let i = 0; i < k; i++) { rig({ name: n, p: o, on: true }); await new Promise((r) => setTimeout(r, wait)); rig({ on: false }); await new Promise((r) => setTimeout(r, 15)) } }, { n, k, o: op ? OP[n] : {}, wait })
    await p.evaluate(() => rig({ on: false, tick: 0, top: 0 })); await p.locator('[data-text]').focus(); await cyc(4, 60); await settle(p, 700)
    await p.locator('[data-text]').focus(); await p.evaluate(() => scrollTo(0, 100)); await settle(p, 100)
    const d0 = await gc(p), a = await p.evaluate(() => ({ ...__m(), f: document.activeElement?.hasAttribute('data-text') })); await cyc(15, 20); await cyc(15, 70); await settle(p, 900); const d1 = await gc(p), z = await p.evaluate(() => ({ ...__m(), f: document.activeElement?.hasAttribute('data-text') }))
    const diff = []; for (const k of ['L', 'T', 'I', 'R', 'ro', 'mo', 'io', 'nodes', 'body', 'sy', 'inert', 'lock', 'anim', 'f']) if (a[k] !== z[k]) diff.push(`${k} ${a[k]}→${z[k]}`)
    for (const k in z.by) if (z.by[k] !== a.by[k]) diff.push(`${k} ${a.by[k] ?? 0}→${z.by[k]}`)
    ok(`${n}${op ? ' open' : ''}: gone as it came`, !diff.length, diff.join(', ') + `  dom nodes ${d0.nodes}→${d1.nodes} listeners ${d0.jsEventListeners}→${d1.jsEventListeners}`)
  }
  await p.done()
}
