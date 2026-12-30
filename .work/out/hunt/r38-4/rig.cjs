// Compares a state reached live with the same state freshly mounted: boxes, colours, pictures.
const fs = require('fs'), path = require('path'), cp = require('child_process')
const PIC = path.join(__dirname, 'pic')
const snap = (p) => p.evaluate(() => {
  const out = []
  for (const e of document.body.querySelectorAll('*')) {
    if (/^(SCRIPT|STYLE|LINK|HEAD)$/.test(e.tagName) || e.closest('[data-glass-shot],noscript,[role=status]') || e.closest('.t-reel') || e.querySelector(':scope > .t-reel') || e.previousElementSibling?.matches('.t-reel') || (e.children.length===0 && (e.nextElementSibling?.querySelector?.('.t-reel')))) continue
    const r = e.getBoundingClientRect(), c = getComputedStyle(e)
    if (c.display === 'none' || (e.tagName !== 'INPUT' && !r.width && !r.height)) continue
    const own = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join('').trim().slice(0, 40)
    const R = (n) => Math.round(n)
    out.push([e.tagName.toLowerCase() + (e.getAttribute('role') ? `[${e.getAttribute('role')}]` : ''), own || e.value || '', [R(r.x), R(r.y), R(r.width), R(r.height)].join(','), c.color, c.backgroundColor, (+c.opacity).toFixed(2), c.visibility, e.getAttribute('aria-label') || '', e.getAttribute('aria-checked') || e.getAttribute('aria-selected') || e.getAttribute('aria-pressed') || e.getAttribute('aria-disabled') || ''].join(' | '))
  }
  return out
})
const rest = async (p, most = 9000, least = 900) => { await p.waitForTimeout(least); let last = '', t = Date.now(); while (Date.now() - t < most) { const b = (await p.screenshot()).toString('base64'); if (b === last) return b; last = b; await p.waitForTimeout(450) } return last }
const pairs = []
const diff = (a, b) => { const A = new Map(); for (const x of a) A.set(x, (A.get(x) || 0) + 1); const more = []; for (const x of b) { const n = A.get(x) || 0; if (n) A.set(x, n - 1); else more.push(x) } return { live: [...A].flatMap(([x, n]) => Array(n).fill(x)), fresh: more } }
exports.rig = async (p, tag, { ok }) => {
  await p.mouse.move(2, 2)
  const freshes = new Map()
  const see = async (label, name, key) => {
    const live = await rest(p), ls = await snap(p)
    await p.evaluate((n) => window.H.fresh(n), name)
    const f = await rest(p), fs_ = await snap(p)
    const d = diff(ls, fs_), same = !d.live.length && !d.fresh.length
    const base = `${tag}-${label}`.replace(/[^\w.-]+/g, '_')
    fs.writeFileSync(path.join(PIC, base + '.L.png'), Buffer.from(live, 'base64')); fs.writeFileSync(path.join(PIC, base + '.F.png'), Buffer.from(f, 'base64'))
    pairs.push(base)
    console.log(same ? 'same' : 'DIFF', tag, label, same ? '' : `\n   live  ${d.live.slice(0, 5).join('\n         ')}\n   fresh ${d.fresh.slice(0, 5).join('\n         ')}`)
  }
  return { see, go: (n) => p.evaluate((x) => window.H.go(x), n), fresh: (n) => p.evaluate((x) => window.H.fresh(x), n), env: (o) => p.evaluate((x) => { const r = document.documentElement; for (const k in x) k === 'theme' ? (r.dataset.theme = x[k]) : k === 'hide' ? (document.querySelector('[data-box]').style.display = x[k] ? 'none' : '') : k === 'width' ? (document.querySelector('[data-box]').style.width = x[k]) : k === 'above' ? (document.querySelector('[data-above]').style.height = x[k]) : k === 'ground' ? (document.querySelector('[data-ground]').style.background = x[k]) : (r[k] = x[k]) }, o) }
}
/** All cases of a scene in place from the first and back, then quickly one after another, then the page around it. */
exports.walk = async (x, scene, { cases, quick = true, env = true, ...o } = {}) => {
  const p = await x.open(scene, { width: 640, height: 600, timeout: 45000, ...o }); const tag = scene.replace('/', '.') + (o.theme === 'dark' ? '.dark' : '') + (o.tag || '')
  try {
    const r = await exports.rig(p, tag, x), names = cases || await p.evaluate(() => window.H.names)
    if (cases !== null && cases?.length !== 0) for (const n of names.slice(1)) { await r.fresh(names[0]); await rest(p, 4000, 500); await r.go(n); await r.see(`to_${n}`, n); if (!o.noback && !process.env.NOBACK) { await p.waitForTimeout(700); await r.go(names[0]); await r.see(`back_${n}`, names[0]) } }
    if (quick) { for (const n of names) { await r.go(n); await p.waitForTimeout(110) } await r.go(names[0]); await r.see('quick', names[0]) }
    if (env) { await r.go(names[0]);
      const E = [['dark', { theme: 'dark' }], ['light', { theme: 'light' }], ['rtl', { dir: 'rtl', lang: 'ar' }], ['ltr', { dir: 'ltr', lang: 'de' }], ['narrow', { width: '280px' }], ['wide', { width: '' }], ['above', { above: '90px', lang: 'en' }], ['ground', { ground: '#0a2a6b' }]]
      for (const [l, e] of E) { await r.env(e); if (e.theme) await p.emulateMedia({ colorScheme: e.theme }); await r.see(l, names[0]) }
      await r.env({ hide: true }); await p.waitForTimeout(500); if (names[1]) await r.go(names[1]); await p.waitForTimeout(300); await r.env({ hide: false }); await r.see('shown', names[1] || names[0])
    }
  } finally { await p.done(); exports.pixels() }
}
exports.pixels = () => { if (!pairs.length) return; const r = cp.spawnSync('python3', [path.join(__dirname, 'cmp.py'), ...pairs.splice(0)], { cwd: PIC, encoding: 'utf8' }); console.log('pixels', r.stdout + r.stderr) }
exports.rest = rest; exports.snap = snap
