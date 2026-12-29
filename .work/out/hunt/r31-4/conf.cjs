module.exports = async ({ open, ok, settle }) => {
  const gl = !process.env.GL
  for (const o of process.env.ONE ? [{ touch: true, width: 390, height: 780 }] : [{ touch: true, width: 390, height: 780 }, { width: 1280, height: 800 }]) for (const s of process.env.S ? process.env.S.split(',') : ['Bottom', 'State', 'Right', 'Left', 'Top', 'Dialog', 'Plain']) for (const reduced of [false, true]) {
    if (reduced && !/Bottom|Right/.test(s)) continue
    const p = await open('conf/' + s, { nogl: gl, wait: 500, quiet: true, reduced, ...o })
    await p.evaluate(() => { window.seen = []; const go = () => { const c = document.querySelector('[data-glass-confetti]'); if (c && c.width) { const d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data; let n = 0, top = 1e9; for (let i = 3; i < d.length; i += 64) if (d[i] > 60) { n++; top = Math.min(top, Math.floor(i / 4 / c.width)) } window.seen.push([n, top]) } setTimeout(go, 100) }; go() })
    await p.getByRole('button', { name: 'Finish run' }).click(); await settle(p, 650); if (process.env.PIC && !reduced) await p.screenshot({ path: `${process.env.PIC}/confm-${s}-${o.width}.png` }); await settle(p, 850)
    if (process.env.PIC && !reduced) await p.screenshot({ path: `${process.env.PIC}/conf-${s}-${o.width}.png` })
    const r = await p.evaluate(() => [Math.max(0, ...window.seen.map((x) => x[0])), Math.min(...window.seen.map((x) => x[1])), JSON.stringify(window.log ?? []), innerHeight])
    ok(`${o.width} ${s}${reduced ? ' reduced' : ''}: paper is seen`, r[0] > 40, r.join(' ')); await p.done()
  }
}
