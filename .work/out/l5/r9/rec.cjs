// rec(page, sel, act, ms): each element matched by `sel` (key = its text) frame by frame; steps, overshoot, start and end
const wait = (ms) => new Promise((r) => setTimeout(r, ms)); exports.wait = wait
exports.rec = async (p, sel, act, ms = 700, { min = 6, dump } = {}) => {
  await p.evaluate((sel) => { window.__r = []; window.__go = true; const t0 = performance.now(); const l = () => { if (!__go) return; const m = {}; for (const e of document.querySelectorAll(sel)) { if (e.closest('[inert]')) continue; const b = e.getBoundingClientRect(), k = e.id || (e.dataset.k ?? (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 16)); m[k] = [b.x, b.y, b.width, b.height, +getComputedStyle(e).opacity] } __r.push([performance.now() - t0, m, document.documentElement.scrollWidth]); requestAnimationFrame(l) }; l() }, sel)
  await act(); await wait(ms); const r = await p.evaluate(() => { __go = false; return __r }); const keys = new Set(r.flatMap(([, m]) => Object.keys(m))), out = []
  for (const k of keys) { const v = r.filter(([, m]) => m[k]).map(([t, m]) => [t, ...m[k]]); if (v.length < 2) { out.push(`${k}: seen ${v.length} frame`); continue }
    for (const [n, i] of [['x', 1], ['y', 2], ['w', 3], ['h', 4]]) { const a = v[0][i], z = v.at(-1)[i], q = v.map((x) => x[i]); let w = 0, at = 0, dt = 0; for (let j = 1; j < q.length; j++) if (Math.abs(q[j] - q[j - 1]) > Math.abs(w)) { w = q[j] - q[j - 1]; at = v[j][0]; dt = v[j][0] - v[j - 1][0] }
      const hi = Math.max(...q) - Math.max(a, z), lo = Math.min(a, z) - Math.min(...q), net = z - a, over = Math.max(hi, lo), frames = new Set(q.map((x) => x.toFixed(1))).size
      if (Math.abs(w) < min) continue; const jump = frames < 4 || (Math.abs(w) > 0.5 * Math.max(Math.abs(net), over) && dt < 30)
      out.push(`${jump ? 'JUMP ' : '     '}${k} ${n} ${a.toFixed(0)}>${z.toFixed(0)} worst ${w.toFixed(0)} in ${dt.toFixed(0)}ms @${at.toFixed(0)} over ${over.toFixed(0)} f${frames}`) } }
  const W = r.map((x) => x[2]); if (Math.max(...W) > Math.max(W[0], W.at(-1))) out.push('PAGE WIDER ' + W[0] + '>' + Math.max(...W))
  if (dump) for (const k of dump) out.push('   ' + k + ' ' + r.map(([t, m]) => m[k] ? `${Math.round(t)}:${m[k].slice(0, 2).map(Math.round)}/${Math.round(m[k][3])}` : `${Math.round(t)}:-`).filter((x, i, a) => !i || x.split(':')[1] !== a[i - 1].split(':')[1]).join(' '))
  return `n${r.length}` + (out.length ? '\n    ' + out.join('\n    ') : ' ok') }
