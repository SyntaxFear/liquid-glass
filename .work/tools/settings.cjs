// node settings.cjs <main|tree> [demo ids…]   Two walks for people with other settings, PASS or FAIL per demo, in React's development build under StrictMode, without WebGL2.
//   focus: Tab through the demo in forced colours: every stop has a mark (a field one writes in: its caret), none is a trap, and React has nothing to say.
//   server: the server's HTML with no script beside the living page: as tall, and the same words in sight.
// ONLY=focus|server; THEME=light|dark (dark); PART=1/4: a quarter of the demos, to stay under 100 s; REUSE=1: the build of the last run of this tree; V=1 says what was measured.
process.env.SSR = '1'; process.env.EXTRA = '../r6-6/none.tsx'
const fs = require('fs'), path = require('path'), W = path.resolve(__dirname, '..')
const L = require(W + '/out/hunt/r4-7/lab.cjs'), { PNG } = require('/home/user/liquid-glass/.work/deps/axe/node_modules/pngjs')
const [t, ...given] = process.argv.slice(2), site = `${W}/out/${t}/settings-site`, theme = process.env.THEME || 'dark', only = process.env.ONLY
const [n, of] = (process.env.PART || '1/1').split('/').map(Number)
const ids = given.length ? given : fs.readFileSync(W + '/ids.txt', 'utf8').trim().split('\n').filter((_, i) => i % of === n - 1)
const make = L.build
L.build = (tree) => { if (process.env.REUSE && fs.existsSync(site + '/html.json')) return site; const out = make(tree); fs.rmSync(site, { recursive: true, force: true }); fs.cpSync(out, site, { recursive: true }); return site }
// What only a script can know, with why: its words are not in the server's HTML by design (AGENTS.md).
const TODAY = 'what day it is, or the reader\'s own clock, is known in the browser alone', SERVER = {
  'glass-date-reel-basic': 'the drums are built round the value by a script', 'glass-calendar-basic': TODAY, 'glass-event-calendar-basic': TODAY, 'glass-card-basic': TODAY, 'glass-badge-basic': TODAY, 'glass-timeline-basic': TODAY,
  'glass-table-of-contents-basic': 'the headings are read off the page', 'glass-floating-window-basic': 'it takes its corner once the screen is measured', 'glass-chart-basic': 'drawn once its width is known; the table is there', 'glass-trace-basic': 'its answer is written while one looks',
}

const HERE = () => {
  const e = document.activeElement; if (!e || e === document.body) return null
  const seen = window.G.get(e) || 0; window.G.set(e, seen + 1)
  // It, and what is around it: a card or a row wears the mark for what is pressed in it.
  const boxes = []; for (let q = e; q && !q.dataset.stage && boxes.length < 6; q = q.parentElement) { const b = q.getBoundingClientRect(); if (b.width >= 6 && b.height >= 6) boxes.push([b.x, b.y, b.width, b.height]) }
  // (Or a mark of its own somewhere in it or beside it: a stepper's well, the lens on a compare slider's line.)
  for (const q of document.querySelectorAll('body *')) { const s = getComputedStyle(q); if (s.outlineStyle === 'none' || parseFloat(s.outlineWidth) < 2) continue; const b = q.getBoundingClientRect(), k = parseFloat(s.outlineOffset) + 1; if (b.width + 2 * k >= 6 && b.height + 2 * k >= 6) boxes.push([b.x - k, b.y - k, b.width + 2 * k, b.height + 2 * k]) }
  const writes = e.isContentEditable || e.tagName === 'TEXTAREA' || (e.tagName === 'INPUT' && !/checkbox|radio|range|button|file/.test(e.type))
  return { seen, boxes, writes, name: `${e.tagName.toLowerCase()}.${e.dataset.slot || e.getAttribute('role') || e.type || ''}«${(e.getAttribute('aria-label') || e.textContent || e.value || '').trim().slice(0, 30)}»` }
}
/** The share of a box's edge, 6 px to either side of it, along which something changed. */
const marked = (A, B, [x, y, w, h]) => {
  const diff = (px, py) => { if (px < 0 || py < 0 || px >= B.width || py >= B.height) return false; const i = (py * B.width + px) * 4; return Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i + 1] - B.data[i + 1]) + Math.abs(A.data[i + 2] - B.data[i + 2]) > 60 }
  let hit = 0, all = 0
  const at = (cx, cy, dx, dy) => { all++; for (let k = -6; k <= 6; k++) if (diff(Math.round(cx + k * dx), Math.round(cy + k * dy))) { hit++; return } }
  for (let i = 2; i < w - 2; i += 2) { at(x + i, y, 0, 1); at(x + i, y + h, 0, 1) }
  for (let i = 2; i < h - 2; i += 2) { at(x, y + i, 1, 0); at(x + w, y + i, 1, 0) }
  return hit / all
}
const WORDS = () => {
  const o = {}, s = document.querySelector('[data-stage]'), w = document.createTreeWalker(s, NodeFilter.SHOW_TEXT)
  for (let n; (n = w.nextNode()); ) {
    if (!n.data.trim() || /STYLE|SCRIPT|NOSCRIPT/.test(n.parentElement.tagName) || n.parentElement.closest('.sr-only')) continue
    let op = 1; for (let q = n.parentElement; q; q = q.parentElement) op *= +getComputedStyle(q).opacity
    const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect(), k = n.data.trim()
    o[k] = o[k] || (op > 0.1 && r.width > 1 && getComputedStyle(n.parentElement).visibility !== 'hidden')
  }
  return { words: Object.keys(o).filter((k) => o[k]), h: Math.round(s.getBoundingClientRect().height) }
}

L.run(t, async ({ browser, url }) => {
  const NOGL = () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } }
  const html = JSON.parse(fs.readFileSync(site + '/html.json')), css = fs.readdirSync(site + '/assets').filter((f) => f.endsWith('.css'))
  const open = async (id, o = {}) => { const c = await browser.newContext({ viewport: { width: 900, height: 1000 }, colorScheme: theme, ...o }); await c.addInitScript(NOGL); const p = await c.newPage(); p.setDefaultTimeout(20000); p.said = []; p.on('pageerror', (e) => p.said.push(e.message.slice(0, 160))); p.on('console', (m) => m.type() === 'error' && !/404|favicon/.test(m.text()) && p.said.push(m.text().slice(0, 160))); await p.goto(`${url}index.html?d=${id}&theme=${theme}`); await p.waitForSelector('[data-stage] > *', { state: 'attached', timeout: 60000 }); await p.waitForTimeout(900); return p }
  const focus = async (id) => {
    const bad = [], p = await open(id, { forcedColors: 'active', reducedMotion: 'reduce' })
    await p.evaluate(() => { window.G = new Map() }); await p.mouse.move(2, 990)
    const rest = PNG.sync.read(await p.screenshot({ caret: 'initial' })); let A = rest, stops = 0
    for (; stops < 60; stops++) {
      await p.keyboard.press('Tab'); await p.waitForTimeout(300)
      const r = await p.evaluate(HERE); if (!r) break; if (r.seen) break // (round again, or an end that keeps the focus)
      const B = PNG.sync.read(await p.screenshot({ caret: 'initial' })); r.boxes.push(...((await p.evaluate(HERE))?.boxes ?? [])) // (what counts seconds has another width by now)
      const share = Math.max(0, ...r.boxes.map((b) => Math.max(marked(A, B, b), marked(rest, B, b)))) // (the last stop's mark may have been in the same place)
      if (process.env.V) console.log('  ', id, r.name, share.toFixed(2), r.writes ? '(writes)' : '')
      if (!r.writes && share < (id === 'glass-trace-basic' ? 0.4 : 0.5) /* (its seconds run on under the ring) */) bad.push(`no mark on ${r.name} (${Math.round(share * 100)}%)`)
      A = B
    }
    if (stops === 60) bad.push('60 stops and no end'); bad.push(...p.said)
    await p.context().close(); return bad
  }
  const server = async (id) => {
    const bad = [], c = await browser.newContext({ viewport: { width: 900, height: 1000 }, colorScheme: theme, javaScriptEnabled: false }), p = await c.newPage(), f = `static-${id}.html`
    if (html[id].startsWith('ERR')) return [html[id].slice(0, 200)]
    fs.writeFileSync(`${site}/${f}`, `<!doctype html><html lang="en" data-theme="${theme}"><head><meta charset="utf-8">${css.map((h) => `<link rel="stylesheet" href="./assets/${h}">`).join('')}</head><body><div id="root" class="mx-auto flex max-w-[860px] flex-col gap-6 p-4"><section data-stage class="relative flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-stage px-4 py-10 sm:px-8">${html[id]}</section></div></body></html>`)
    await p.goto(url + f); await p.waitForTimeout(400); const a = await p.evaluate(WORDS); await c.close(); fs.unlinkSync(`${site}/${f}`)
    const q = await open(id); const b = await q.evaluate(WORDS); await q.context().close()
    // (Figures: a counter's are drums once there is a script, a clock goes on.)
    const gone = b.words.filter((k) => !a.words.includes(k) && /\p{L}/u.test(k) && !/^\d/.test(k)), known = SERVER[id]
    if (Math.abs(a.h - b.h) > 2 && !known) bad.push(`${a.h} px tall from the server, ${b.h} alive`)
    if (gone.length && !known) bad.push(`not in sight before the script: ${gone.slice(0, 5).join('; ')} (${gone.length})`)
    return bad
  }
  const q = [...ids]; let failed = 0
  await Promise.all(Array.from({ length: 4 }, async () => { for (let id; (id = q.shift()); ) { const bad = []; for (const [k, f] of [['focus', focus], ['server', server]]) if (!only || only === k) try { bad.push(...(await f(id)).map((m) => `${k}: ${m}`)) } catch (e) { bad.push(`${k}: ${e.message.slice(0, 160)}`) } if (bad.length) failed++; console.log(bad.length ? 'FAIL' : 'PASS', id, bad.join(' | ')) } }))
  if (failed) throw new Error(`${failed} of ${ids.length} demos`)
})
