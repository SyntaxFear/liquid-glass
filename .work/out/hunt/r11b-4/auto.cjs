// Every row of the props tables: value at first (does it change anything?), changed later (same page as when set at first?), and back.  PART=1/4 [ONLY=slug,slug] node lab.cjs auto.cjs
const fs = require('fs'), pages = JSON.parse(fs.readFileSync(__dirname + '/pages.json'))
const SRC = '/home/user/liquid-glass/src/components/liquid-glass/'
const all = fs.readdirSync(SRC).filter((f) => f.endsWith('.tsx')).map((f) => fs.readFileSync(SRC + f, 'utf8')).join('\n')
const LAB = {}; for (const m of all.matchAll(/type (Glass\w*Labels) = [^{]*\{([\s\S]*?)\n\}/g)) { LAB[m[1]] = {}; for (const l of m[2].matchAll(/^  (\w+)\??: (.*)$/gm)) LAB[m[1]][l[1]] = /=>/.test(l[2]) }
const [n, of] = (process.env.PART || '1/1').split('/').map(Number), only = process.env.ONLY?.split(',')
const split = (s) => { const o = []; let d = 0, c = ''; for (let i = 0; i < s.length; i++) { const x = s[i]; if ('({[<'.includes(x)) d++; if (')}]'.includes(x) || (x === '>' && s[i - 1] !== '=')) d--; if (!d && s.startsWith(' / ', i)) { o.push(c); c = ''; i += 2 } else c += x } return [...o, c] }
const values = (name, type, def, slug) => {
  if (/^(on[A-Z]|default|controller|children$|ref$|storageKey|toaster|imageProps|constraints|target)/.test(name) && !/^default/.test(name)) return null
  const L = type.match(/Partial<(\w+)>/); if (L && LAB[L[1]]) return [{ $: 'labels', v: LAB[L[1]] }]
  if (name === 'labels' ) return null
  const lit = [...type.matchAll(/'([^']*)'/g)].map((m) => m[1]); const bare = type.replace(/'[^']*'/g, '').replace(/[|\s]/g, '')
  if (lit.length > 1 && !/[{(\[]/.test(bare)) return lit.concat(/boolean/.test(bare) ? [true, false] : [])
  const nums = type.match(/^\d+( \| \d+)+$/) && type.split(' | ').map(Number); if (nums) return nums
  if (type === '1 – 6') return [1, 2, 3, 4, 5, 6]
  if (/^locale$|^lang$/.test(name)) return /code-block/.test(slug) ? ['python', 'text'] : ['tr', 'ka', 'ar-EG', 'ja']
  if (/^(size|tone|side|align|surface|tempo|variant|edges|orientation)$/.test(name) && lit.length) return lit
  if (name === 'className' || /ClassName$/.test(name)) return ['opacity-50 w-[210px] bg-pink-500', { $: 'undef' }]
  if (/^(value|page|date|month|step|index|skinTone|selected|expanded|collapsed|pressed|checked|filter|sort|view|match|active)$/.test(name) || name.startsWith('default')) {
    if (/boolean/.test(type)) return [true, false]
    if (/string\[\]/.test(type) && !/, or/.test(type)) return [{ $: 'nth', n: 1, arr: true }, []]
    if (/^string/.test(type)) return [{ $: 'nth', n: 1 }, { $: 'nth', n: 0 }].concat(/null/.test(type) ? [null] : [])
    if (/^number/.test(type)) return [2, 3].concat(/null/.test(type) ? [null] : [])
    return null
  }
  if (/^boolean/.test(type)) return [true, false]
  if (/^number\b/.test(type)) { const d = +def; return !def || Number.isNaN(d) ? [1, 3, 200] : [...new Set([d / 2, d * 2 || 3, 1])] }
  if (/\[\]/.test(type)) return [{ $: 'dropfirst' }, { $: 'droplast' }, { $: 'reverse' }, { $: 'grow' }, { $: 'relabel' }, { $: 'one' }, []]
  if (/color/i.test(name)) return ['#ff0000', 'rgb(0 200 0)']
  if (/^\(.*=> string/.test(type)) return [{ $: 'fn' }]
  if (/NumberFormatOptions/.test(type)) return [{ minimumFractionDigits: 2 }, { style: 'currency', currency: 'EUR' }]
  if (/icon|media|avatar|^art$|^mark$|cover/i.test(name) && /ReactNode/.test(type)) return [{ $: 'svg' }, { $: 'undef' }]
  if (/ReactNode/.test(type)) return ['Zebra', { $: 'node' }, { $: 'undef' }]
  if (/^string/.test(type)) return ['Zebra', { $: 'undef' }]
  return null
}
const SNAP = () => {
  const ids = new Map(), out = [], id = (s) => s.replace(/(?:«r[^»]*»|_r_\w+_|\bglass-[a-z-]*\d+\b|[\w-]*[«»][\w«»-]*)/g, (m) => { if (!ids.has(m)) ids.set(m, '#' + ids.size); return ids.get(m) })
  const go = (e, d) => {
    if (/^(SCRIPT|STYLE|CANVAS)$/.test(e.tagName) || (e.hasAttribute('data-closed') && e.hasAttribute('data-glass-popup')) || e.hasAttribute('data-glass-canvas')) return
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e), at = [...e.attributes].filter((a) => a.name !== 'style').map((a) => a.name + '=' + id(a.value)).sort().join(' ')
    out.push(`${d} ${e.tagName.toLowerCase()} ${at} {${[r.x, r.y, r.width, r.height].map((v) => Math.round(v)).join(',')} ${cs.opacity} ${cs.color} ${cs.backgroundColor} ${cs.visibility === 'hidden' ? 'hid' : ''}}${'value' in e && typeof e.value !== 'object' ? ' v=' + e.value : ''}${e.checked ? ' chk' : ''}${e.indeterminate ? ' ind' : ''}`)
    for (const c of e.childNodes) if (c.nodeType === 3) { if (c.data.trim()) out.push(`${d}  "${c.data.trim()}"`) } else if (c.nodeType === 1) go(c, d + 1)
  }
  for (const c of document.body.children) go(c, 0); return out
}
const short = (l) => (l ?? '-').replace(/class=((?:(?! [\w-]+=| \{).)*)/, (m, c) => 'class=' + (c.length > 60 ? c.slice(0, 60) + '…' : c)).slice(0, 330)
const same = (a, b) => { if (a.length !== b.length) return false; const R = /\{(-?\d+),(-?\d+),(-?\d+),(-?\d+) /; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) { const x = a[i].match(R), y = b[i].match(R); if (!x || !y || a[i].replace(R, '') !== b[i].replace(R, '')) return false; for (let k = 1; k < 5; k++) if (Math.abs(x[k] - y[k]) > 1) return false } return true }
const DEMOS = '/home/user/liquid-glass/src/docs/demos/', texts = Object.fromEntries(fs.readdirSync(DEMOS).filter((f) => f.endsWith('.tsx')).map((f) => [f.slice(0, -4), fs.readFileSync(DEMOS + f, 'utf8')]))
module.exports = async ({ open }) => {
  const list = pages.filter((p, i) => (only ? only.includes(p.slug) : i % of === n - 1))
  const queue = [...list]; const work = async () => { for (let pg; (pg = queue.shift()); ) {
    let buf = ''; const out = (...a) => { buf += a.join(' ') + '\n' }
    out('\n###', pg.slug)
    const p = await open('', { height: 1200 }); const t0 = Date.now()
    try {
      const settle = async () => { let last = null; for (let i = 0; i < 14; i++) { await p.waitForTimeout(i ? 100 : 170); const s = (await p.evaluate(SNAP)); const j = s.join('\n'); if (j === last) return s; last = j } return last.split('\n') }
      let press = false
      const mount = async (o) => { await p.evaluate((o) => window.mount(o), o); let s = await settle(); if (press) { const t = p.locator('[data-stage] :is([aria-haspopup]:not([aria-haspopup=false]),[role=combobox])').first(); if (await t.count()) { await t.click({ timeout: 1500 }).catch(() => {}); await p.mouse.move(2, 2); s = await settle() } } return s }
      const change = async (o) => { await p.evaluate((o) => window.change(o), o); return settle() }
      const demos = [...new Set([pg.hero, ...pg.blocks.filter((b) => b.t === 'demo').map((b) => b.x)])].filter(Boolean).slice(0, 9), plain = {}, has = {}
      const cur = { id: null }; const use = async (d) => { if (cur.id !== d) { await p.evaluate((d) => window.load(d), d); cur.id = d } }
      for (const d of demos) { await use(d); await mount(null).catch((e) => out('ERR mount', d, e.message.slice(0, 80))); has[d] = await p.evaluate(() => Object.keys(window.O.seen)) }
      const rows = []; for (const b of pg.blocks) if (b.t === 'props') for (const [nm, ty, df, de] of b.rows) { let c = pg.name, k = nm; const m = nm.match(/^((?:Glass|[A-Z])\w+) (.+)$/); if (m) { c = m[1]; k = m[2] } const ks = split(k), ts = split(ty), ds = split(df); ks.forEach((x, i) => rows.push([c, x.trim(), (ts[i] ?? ts[0]).trim(), (ds[i] ?? (ds.length === 1 ? ds[0] : '')).trim()])) }
      const isOpen = rows.some((r) => /open/i.test(r[1]) && /^(defaultO|o)pen$/.test(r[1])) && !/alert|banner|sidebar|trace|collapsible|voice/.test(pg.slug)
      const canPress = await (async () => { for (const d of demos.slice(0, 4)) { await use(d); await p.evaluate(() => window.mount(null)); await p.waitForTimeout(150); if (await p.locator('[data-stage] :is([aria-haspopup]:not([aria-haspopup=false]),[role=combobox])').count()) return true } return false })()
      for (const [c, k, ty, df] of rows) {
        const vs = values(k, ty, df, pg.slug); if (!vs) { out('skip', c + '.' + k, '|', ty); continue }
        let where = demos.filter((d) => has[d]?.includes(c)); if (!where.length) { const more = Object.keys(texts).filter((d) => new RegExp('<' + c + '[\\s>]').test(texts[d])).slice(0, 12), hit = []; for (const d of more) { if (hit.length > 1) break; if (!has[d]) { await use(d); await mount(null).catch(() => {}); has[d] = await p.evaluate(() => Object.keys(window.O.seen)) } if (has[d].includes(c)) hit.push(d) } where = hit } if (!where.length) { out('nodemo', c + '.' + k); continue }
        let res = '', done = false
        for (const opened of isOpen ? [true, false, 'press'] : [false, 'press']) {
          if (done) break; press = opened === 'press'; if (press && !canPress) break
          for (const d of where.slice(0, 4)) {
            await use(d); p.errs.length = 0
            const root = pg.name, base = opened === true ? { [root]: { defaultOpen: true } } : {}
            const wth = (v) => ({ ...base, [c]: { ...(base[c] ?? {}), [k]: v } })
            const fresh = []; for (const v of vs) fresh.push(await mount(wth(v)).catch((e) => ['ERR ' + e.message.slice(0, 200)]))
            const none = await mount(base)
            const diff = fresh.map((f) => !same(f, none)); if (!diff.some(Boolean)) { res ||= 'NOEFFECT'; continue }
            done = true; res = `ok(${d}${opened === true ? ' open' : press ? ' pressed' : ''}) effect ${diff.map((x) => +x).join('')}`
            // changed later: none -> v0 -> v1 -> … -> none, each against its fresh one
            const bad = []
            if (!k.startsWith('default')) {
              await mount(base)
              for (let i = 0; i <= vs.length; i++) { const s = await change(i < vs.length ? wth(vs[i]) : base), f = i < vs.length ? fresh[i] : none
                if (!same(s, f)) { const S = new Set(s), F = new Set(f), a = s.filter((l) => !F.has(l)), b = f.filter((l) => !S.has(l)); bad.push(`   LATER ${i < vs.length ? JSON.stringify(vs[i]).slice(0, 60) : 'back'}: +${a.length} -${b.length}\n      now   ${short(a[0])}\n      fresh ${short(b[0])}`) } }
            }
            if (bad.length) res += '\n' + bad.join('\n')
            break
          }
        }
        const e = [...new Set(p.errs)]; out(res.startsWith('NOE') ? 'NOEFFECT' : /LATER/.test(res) ? 'DIFF' : 'same', c + '.' + k, '|', ty.slice(0, 60), '|', res.startsWith('NOE') ? '' : res, e.length ? '\n   ERR ' + e.slice(0, 3).join(' || ').slice(0, 500) : '')
      }
    } catch (e) { out('ERR', e.message.slice(0, 300)) }
    out('time', Math.round((Date.now() - t0) / 1000) + 's'); fs.appendFileSync(`${__dirname}/auto-${process.env.TAG || n}.txt`, buf); console.log(pg.slug, Math.round((Date.now() - t0) / 1000) + 's'); await p.context().close()
    } }
  await Promise.all(Array.from({ length: +process.env.N || 3 }, work))
}
