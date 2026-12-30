// Opening the bell: how large its contents are drawn, frame by frame, to the end of the opening. The last step must not be a jump.
module.exports = async ({ open, ok }) => { const p = await open('bell/Shut', { width: 480, height: 560 }); await p.waitForTimeout(1500)
  for (const [goal, name] of [[true, 'opening'], [false, 'closing']]) {
    const t = await p.evaluate((goal) => new Promise((done) => { const out = [], t0 = performance.now(); let last = '', since = t0; setOpen(goal)
      const f = () => { const now = performance.now(); const e = [...document.querySelectorAll('*')].find((x) => x.children.length === 0 && x.textContent === 'Mail 1')
        const v = e ? +(e.getBoundingClientRect().width / e.offsetWidth).toFixed(4) : -1; if (v !== last) { since = now; last = v } out.push([Math.round(now - t0), v])
        if ((now - since > 6000 && now - t0 > 9000) || (goal && v < 0 && now - t0 > 1500) || (!goal && v < 0) || now - t0 > 14000) done(out); else requestAnimationFrame(f) }; requestAnimationFrame(f) }), goal)
    const v = t.map((x) => x[1]).filter((x) => x > 0); console.log(name, 'frames', t.length, 'ms', t.at(-1)[0], v.filter((x, i) => x !== v[i - 1]).join(' '))
    const late = v.findIndex((x, i) => i > 8 && x > 0.95), step = Math.max(...v.slice(late + 1).map((x, i) => Math.abs(x - v[late + i])))
    if (goal) { ok('comes to its full size', Math.abs(v.at(-1) - 1) < 0.003, v.at(-1)); ok('no jump at the end of the opening', step < 0.03, 'largest step past 0.95: ' + step.toFixed(4)) } }
  await p.done() }
