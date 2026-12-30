// what a person sees, what the store holds, what the server got
module.exports = ({ open, ok, settle }) => {
  const K = {}
  K.start = async (scene, o = {}) => { const p = await open('app/' + scene, { nogl: true, quiet: true, width: 1200, height: 860, timeout: 6000, ...o }); return p }
  K.got = (p) => p.evaluate(() => { const g = window.got; window.got = []; return g.join(' | ') })
  K.kept = (p, k) => p.evaluate((k) => localStorage.getItem('desk-' + k), k)
  K.focus = (p) => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'BODY' : `${e.getAttribute('role') ?? e.tagName.toLowerCase()}:${(e.getAttribute('aria-label') || e.innerText || e.value || '').slice(0, 50).replace(/\n/g, ' ')}` })
  K.eq = (n, a, b) => ok(n, a === b, `${a}  (wanted ${b})`)
  K.fail = (p, what, n = 1) => p.evaluate(([a, n]) => { window.fails = { ...window.fails, [a]: n } }, [what, n])
  K.run = async (n, f) => { const only = process.env.ONLY; if (only && !only.split(' ').includes(n)) return; console.log('·', n); try { await f() } catch (e) { ok(`${n} ran`, false, e.message.slice(0, 600)) } }
  K.toasts = (p) => p.evaluate(() => [...document.querySelectorAll('[data-slot^=toast]')].map((x) => x.innerText).filter(Boolean)[0]?.replace(/\n/g, ' ') ?? '')
  return K
}
