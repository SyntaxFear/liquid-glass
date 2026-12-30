// S=name,… : begun, and in the middle gone | off | blurred. What is said afterwards, what is left, and whether the page still answers.
const { arm } = require('./count.cjs')
const drag = (sel, from, to) => async (p) => { const b = await p.locator(sel).first().boundingBox(); const at = ([x, y]) => [b.x + (x < 0 ? b.width + x : x), b.y + (y < 0 ? b.height + y : y)]; await p.mouse.move(...at(from)); await p.mouse.down(); const [a, z] = [at(from), at(to)]; for (let i = 1; i <= 5; i++) { await p.mouse.move(a[0] + ((z[0] - a[0]) * i) / 5, a[1] + ((z[1] - a[1]) * i) / 5); await p.waitForTimeout(16) } }
const bar = async (p) => { const b = await p.locator('[data-mark=bar]').first().boundingBox(); return [b.x + b.width / 3, b.y + 9] }
const J = {
  'treemap hover': ['treemap', async (p) => p.mouse.move(100, 150)], 'treemap keys': ['treemap', async (p) => { await p.focus('#other'); await p.keyboard.press('Tab'); await p.keyboard.press('ArrowRight') }],
  'heatmap keys': ['heatmap', async (p) => { await p.focus('#other'); await p.keyboard.press('Tab'); await p.keyboard.press('ArrowRight') }], 'heatdays hover': ['heatdays', async (p) => { const b = await p.locator('[role=application],[role=img],[tabindex="0"]').first().boundingBox(); await p.mouse.move(b.x + 200, b.y + 40) }],
  'gantt drag': ['gantt', async (p) => { const [x, y] = await bar(p); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 20, y); await p.mouse.move(x + 60, y); await p.waitForTimeout(60) }], 'gantt edge': ['gantt', async (p) => { const [x, y] = await bar(p); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 20, y); await p.mouse.move(990, y); await p.waitForTimeout(400) }],
  'gantt lifted': ['gantt', async (p) => { await p.focus('#other'); await p.keyboard.press('Tab'); await p.keyboard.press(' '); await p.keyboard.press('ArrowRight') }],
  'hotspot open': ['hotspot', async (p) => { await p.click('button[aria-label=Sail]'); await p.waitForTimeout(80) }], 'hotspot shut': ['hotspot', async (p) => { await p.click('button[aria-label=Sail]'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); await p.waitForTimeout(60) }],
  'scanner starts': ['scanner', async (p) => { await p.evaluate(() => (window.code = 'ABC')); await p.click('[data-scanner-main]') }], 'scanner runs': ['scanning', async (p) => { await p.evaluate(() => (window.code = 'ABC')); await p.waitForTimeout(150) }],
  'code typed': ['code', async (p) => { await p.click('textarea'); await p.keyboard.type('const (') }], 'code marked': ['code', drag('textarea', [70, 24], [160, 60])],
  'font open': ['font', async (p) => { await p.click('[role=combobox]'); await p.waitForTimeout(120) }], 'font typed': ['font', async (p) => { await p.click('[role=combobox]'); await p.keyboard.type('se') }],
  'draw line': ['draw', drag('[role=application]', [40, 180], [300, 220])], 'draw keys': ['draw', async (p) => { await p.focus('[role=application]'); await p.keyboard.press(' '); await p.keyboard.press('ArrowRight') }], 'draw menu': ['draw', async (p) => { await p.click('button[aria-label^=Color]'); await p.waitForTimeout(120) }],
  'spotlight hover': ['spotlight', async (p) => { await p.mouse.move(100, 110) }],
  'icon opens': ['icon', async (p) => { await p.click('button[aria-label^="Choose"]'); await p.waitForTimeout(90) }], 'icon shuts': ['icon', async (p) => { await p.click('button[aria-label^="Choose"]'); await p.waitForTimeout(600); await p.keyboard.press('Escape'); await p.waitForTimeout(60) }],
  'stack drag': ['stack', drag('[data-glass-skip].isolate', [60, 20], [20, 22])], 'stack far': ['stack', drag('[data-glass-skip].isolate', [160, 20], [10, 22])], 'stack flies': ['stackloop', async (p) => { await p.click('button[aria-label="Next card"]'); await p.waitForTimeout(80) }],
  'keys listens': ['keys', async (p) => { await p.click('[data-glass-recorder]'); await p.keyboard.down('Shift') }], 'keys heard': ['keys', async (p) => { await p.click('[data-glass-recorder]'); await p.keyboard.down('Control'); await p.keyboard.down('j') }],
  'lyrics bar': ['lyrics', async (p) => { const b = await p.locator('[aria-label=Words]').first().boundingBox(); await p.mouse.move(b.x + b.width - 5, b.y + 40); await p.mouse.down(); await p.mouse.move(b.x + b.width - 5, b.y + 90) }], 'lyrics goes': ['lyrics', async (p) => { await p.locator('li button').nth(4).click(); await p.waitForTimeout(60) }],
}
module.exports = async (x) => {
  arm(x); const jobs = Object.keys(J).filter((n) => !process.env.S || process.env.S.split(',').some((s) => n.startsWith(s))).flatMap((n) => (process.env.H ?? 'gone,off,blur').split(',').map((h) => [n, h]))
  const one = async ([n, how]) => {
    const [c, begin] = J[n]; const p = await x.open(`kit1/Scene&c=${c}`, { nogl: !process.env.GL, timeout: 40000 }); await p.waitForTimeout(1200)
    try {
      const a = await p.evaluate(() => state()); await begin(p)
      const before = await p.evaluate((how) => { calls.push(['---']); const n = calls.length; how === 'gone' ? on(false) : how === 'off' ? off(true) : dispatchEvent(new Event('blur')); return n }, how)
      await p.waitForTimeout(700)
      const mid = await p.evaluate(() => calls.map((c) => c.join(' ').slice(0, 70))); await p.mouse.move(700, 600); await p.mouse.up(); for (const k of ['Shift', 'Control', 'j']) await p.keyboard.up(k)
      await p.waitForTimeout(500); const all = await p.evaluate(() => calls.map((c) => c.join(' ').slice(0, 70)))
      const y0 = await p.evaluate(() => scrollY); await p.mouse.move(700, 650); await p.mouse.wheel(0, 200); await p.waitForTimeout(250); const y1 = await p.evaluate(() => scrollY); await p.evaluate(() => scrollTo(0, 0))
      const hit = await p.evaluate(() => { const b = document.getElementById('other').getBoundingClientRect(); return document.elementFromPoint(b.x + 5, b.y + 5)?.id }); await p.waitForTimeout(900)
      const z = await p.evaluate(() => ({ ...state(), act: document.activeElement?.tagName, sel: getSelection()?.toString().length, cur: getComputedStyle(document.body).cursor, us: getComputedStyle(document.body).userSelect }))
      const lis = Object.fromEntries([...new Set([...Object.keys(a.lis), ...Object.keys(z.lis)])].filter((k) => (a.lis[k] ?? 0) !== (z.lis[k] ?? 0)).map((k) => [k, `${a.lis[k] ?? 0}→${z.lis[k] ?? 0}`]))
      x.ok(`${n} ${how}: the page scrolls and can be pressed`, y1 > y0 && hit === 'other', `${y0}→${y1} ${hit}`)
      console.log(`  ${n} ${how}: said ${JSON.stringify(mid)} | after up ${JSON.stringify(all.slice(mid.length))} | act ${z.act} live ${a.live}→${z.live} obs ${a.ro + a.io + a.mo}→${z.ro + z.io + z.mo} ${how === 'gone' ? JSON.stringify(lis) : ''}${z.us !== 'auto' ? ' us ' + z.us : ''}`)
    } catch (e) { x.ok(`${n} ${how} ran`, false, e.message.slice(0, 300)) }
    await p.done()
  }
  await Promise.all(Array.from({ length: Number(process.env.P ?? 5) }, async () => { while (jobs.length) await one(jobs.shift()) }))
}
module.exports.J = J
