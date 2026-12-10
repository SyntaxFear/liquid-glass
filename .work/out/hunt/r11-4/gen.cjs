// helper: const { T, st } = require('./gen.cjs')
exports.kit = ({ open }) => {
  const say = (n, ...v) => console.log('  ', ...v.map((x) => typeof x === 'string' ? x : JSON.stringify(x)))
  const T = async (name, setup, fn, m = {}) => { if (process.env.F && !name.match(new RegExp(process.env.F))) return; console.log('# ' + name); let p
    try { p = await open('', m); await p.evaluate(`(() => { const h = window.h; window.log = []; window.on = (n) => (...a) => { window.log.push(n + ' ' + a.map((x) => { try { return x && x.nativeEvent ? '' : typeof x === 'object' && x && ('reason' in x) ? '{' + x.reason + '}' : JSON.stringify(x) } catch { return '?' } }).join(' ')) }; window.GEN = (${setup})(window.on) })()`)
      await p.evaluate(async () => { await load('Gen'); mount(null) }); await p.waitForTimeout(500)
      p.put = async (s, ms = 450) => { await p.evaluate(`window.put((${s}))`); await p.waitForTimeout(ms) }
      p.logs = () => p.evaluate(() => window.log.splice(0))
      p.foc = () => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'BODY' : `${e.tagName.toLowerCase()}#${e.id.slice(0, 14)}[${e.getAttribute('role') ?? ''}|${e.getAttribute('aria-label') ?? ''}|${(e.textContent || e.value || '').slice(0, 24)}]` })
      p.txt = (s = '[data-stage] > div > :nth-child(2)') => p.evaluate((s) => document.querySelector(s)?.innerText.replace(/\n/g, ' / ').slice(0, 200), s)
      p.box = (s) => p.evaluate((s) => { const r = document.querySelector(s)?.getBoundingClientRect(); return r && [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 10) / 10) }, s)
      p.key = async (k, ms = 250) => { for (const x of k.split(' ')) { await p.keyboard.press(x); await p.waitForTimeout(ms) } }
      await fn(p, (...v) => say(name, ...v)); if (p.errs.length) say(name, 'ERRS', [...new Set(p.errs)].slice(0, 3)) } catch (e) { say(name, 'ERR', e.message.slice(0, 260)) } await p?.context().close() }
  return { T }
}
