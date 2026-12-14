module.exports = async ({ open }) => {
  const S = __dirname + '/', ds = process.env.D.split(',')
  for (const d of ds) {
    const p = await open(d, { nogl: !process.env.GL, theme: 'dark', width: 900, height: 1000 }); await p.waitForTimeout(1200)
    await p.locator('[data-stage]').screenshot({ path: S + `ch-${d}.png` })
    for (const c of await p.locator('[data-c]').all()) {
      const n = await c.getAttribute('data-c'); const t = c.locator('[tabindex="0"]').first(); if (!(await t.count())) { console.log(d, n, 'no stop'); continue }
      await t.focus(); const o = []
      const say = () => c.evaluate((c) => { const f = document.activeElement; const live = [...c.querySelectorAll('[role=status],[aria-live]')].map((x) => x.textContent).join('/'); const pane = [...c.querySelectorAll('[data-glass-host]')].map((h) => { const r = h.getBoundingClientRect(), b = c.getBoundingClientRect(); return [Math.round(r.left - b.left), Math.round(r.top - b.top), Math.round(b.right - r.right), +getComputedStyle(h).opacity] }); return (f.getAttribute('aria-valuetext') ?? f.getAttribute('aria-label')) + ' ~' + live + ' ' + JSON.stringify(pane) })
      for (const k of ['ArrowRight', 'ArrowRight', 'End', 'ArrowRight', 'Home', 'ArrowLeft']) { await p.keyboard.press(k); await p.waitForTimeout(450); o.push(k + ': ' + await say()); if (k === 'End') await p.locator('[data-stage]').screenshot({ path: S + `ch-${d}-${n}.png` }) }
      await p.keyboard.press('Escape'); console.log(d, n, '\n   ' + o.join('\n   ').slice(0, 1500))
    }
  }
}
