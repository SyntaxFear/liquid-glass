// In place against freshly mounted: the same state, a picture and the boxes of both.
const fs = require('fs'), path = require('path'), cp = require('child_process')
const OUT = __dirname + '/pics'; fs.mkdirSync(OUT, { recursive: true })
const J = (v) => JSON.stringify(v)
exports.lab = (p, name) => {
  const use = (o, e) => p.evaluate(([o, e]) => { const fix = (x) => { for (const k in x) if (typeof x[k] === 'string' && x[k].startsWith('fn:')) x[k] = (0, eval)('(' + x[k].slice(3) + ')'); return x }; window.use(fix(o ?? {}), e ?? {}) }, [o, e])
  const page = (o) => p.evaluate((o) => { const r = document.documentElement; if (o.dir) r.dir = o.dir; if (o.lang) r.lang = o.lang; if (o.theme) r.dataset.theme = o.theme }, o)
  const shot = () => p.screenshot({ caret: 'hide' })
  const rest = async (max = 9000) => { const t = Date.now(); let a = await shot(), same = 0; while (Date.now() - t < max) { await p.waitForTimeout(250); const b = await shot(); if (Buffer.compare(a, b) === 0) { if (++same >= 2) return b } else same = 0; a = b } a.moving = true; return a }
  const boxes = () => p.evaluate(() => { const out = []; const walk = (el, at) => { const r = el.getBoundingClientRect(); if (r.width || r.height) out.push([at, Math.round(r.x * 2) / 2, Math.round(r.y * 2) / 2, Math.round(r.width * 2) / 2, Math.round(r.height * 2) / 2, el.children.length ? '' : (el.textContent || '').slice(0, 40)].join(' ')); let i = 0; for (const c of el.children) walk(c, at + '>' + c.tagName.toLowerCase() + i++) }; walk(document.querySelector('[data-stage]'), ''); return out })
  const html = () => p.evaluate(() => document.querySelector('[data-stage]').innerText)
  const ax = () => p.evaluate(() => [...document.querySelectorAll('[data-stage] *')].filter((e) => !e.closest('[aria-hidden=true]')).map((e) => [...e.attributes].filter((a) => /^(aria-(label|valuenow|valuetext|valuemin|valuemax|expanded|checked|disabled|hidden|busy|pressed|selected|current|sort|level|setsize|posinset)|role|disabled|tabindex|inert|href)$/.test(a.name)).map((a) => a.name + '=' + a.value).join(' ')).filter(Boolean).join('\n'))
  let n = 0
  /** What stands there now, against the same mounted anew. */
  const same = async (what, { keep, limit = 60 } = {}) => {
    const file = `${name}-${++n}-${what.replace(/\W+/g, '_').slice(0, 50)}`
    const a = await rest(), ab = await boxes(), at = await html(), ax0 = await ax()
    await p.evaluate(() => window.mount(false)); await p.waitForTimeout(80); await p.evaluate(() => window.mount(true)); await p.waitForTimeout(600)
    const b = await rest(), bb = await boxes(), bt = await html()
    fs.writeFileSync(`${OUT}/${file}.a.png`, a); fs.writeFileSync(`${OUT}/${file}.b.png`, b)
    const d = JSON.parse(cp.execFileSync('python3', [__dirname + '/diff.py', `${OUT}/${file}`], { encoding: 'utf8' }))
    const lost = ab.filter((x) => !bb.includes(x)), more = bb.filter((x) => !ab.includes(x)), aa = ax0, ba = await ax(), bad = d.n > limit || aa !== ba
    console.log(`${bad ? 'DIFF' : 'same'} ${name}: ${what} | px ${d.n} max ${d.max} ${d.box ?? ''}${a.moving ? ' STILL MOVING' : ''}${b.moving ? ' fresh moving' : ''}${aa !== ba ? `\n     aria ${aa.split('\n').filter((x) => !ba.split('\n').includes(x)).slice(0, 3).join(' ; ')} / anew ${ba.split('\n').filter((x) => !aa.split('\n').includes(x)).slice(0, 3).join(' ; ')}` : ''}${bad && lost.length + more.length ? ` | boxes -${lost.length} +${more.length}\n     - ${lost.slice(0, 3).join('\n     - ')}\n     + ${more.slice(0, 3).join('\n     + ')}` : ''}${bad && at !== bt ? `\n     text ${J(at).slice(0, 300)}\n     anew ${J(bt).slice(0, 300)}` : ''}`)
    if (!bad && !keep) { fs.unlinkSync(`${OUT}/${file}.b.png`) }
  }
  /** One after another, each looked at in place and anew. [name, props, env, page, {soon: second change within 200 ms}] */
  /** [what, props, env, page, then props, then env] */
  const go = async (steps, from = 0, base = 0, most = 60000) => {
    const T0 = Date.now()
    for (const [i, [what, o, e, g, then, thenE]] of steps.entries()) {
      if (i < from) { if (g) await page(g); await use(o, e); if (then || thenE) await use(then, thenE); continue }
      if (Date.now() - T0 > most) return false
      if (g) await page(g); await use(o, e); if (then || thenE) { await p.waitForTimeout(180); await use(then, thenE) }
      try { await same(what); console.log('#' + (base + i)) } catch (x) { console.log('ERR', what, x.message.slice(0, 300)) }
    }
    return true
  }
  /** Mounted while its page slides in, against one that stands still. */
  const slides = async (steps, from = 0, base = 0, most = 60000) => { const T0 = Date.now(); for (const [i, [what, o, e, g]] of steps.entries()) { if (g) await page(g); if (i < from) { await use(o, e); continue } if (Date.now() - T0 > most) return false
    await p.evaluate(() => window.mount(false)); await p.evaluate(([o, e]) => { window.S = { p: { ...window.S.p, ...o }, e: { ...window.S.e, ...e, slide: true } } }, [o ?? {}, e ?? {}]); await p.waitForTimeout(80); await p.evaluate(() => window.mount(true)); await p.waitForTimeout(1500); await rest(); await p.evaluate(() => { window.S.e.slide = false })
    try { await same('slides in, ' + what); console.log('#' + (base + i)) } catch (x) { console.log('ERR', what, x.message.slice(0, 300)) } } return true }
  const pic = async (f) => { await rest(); fs.writeFileSync(`${OUT}/${name}-${f}.png`, await shot()) }
  return { slides, use, page, rest, same, go, pic, boxes }
}
