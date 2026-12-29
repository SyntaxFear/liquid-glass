module.exports = async ({ open, ok, settle }) => {
  for (const s of ['Media', 'Own']) for (const how of ['Sheet', 'Dialog', 'Here']) for (const reduced of [false, true]) {
    const p = await open('lyr2/' + s, { nogl: true, height: 800, reduced }); await settle(p, 300); await p.evaluate(() => { document.querySelector('audio').currentTime = 27.5 }); await settle(p, 200)
    await p.getByRole('button', { name: how, exact: true }).click(); const t = []
    for (let i = 0; i < 6; i++) { t.push(await p.evaluate(() => { const l = document.querySelector('[role=dialog] [data-sung]'), u = document.querySelector('[role=dialog] ul'); let b = u?.parentElement; while (b && !/auto|scroll/.test(getComputedStyle(b).overflowY)) b = b.parentElement; if (!b) return null; const r = b.getBoundingClientRect(), q = l?.getBoundingClientRect(); return [b.scrollTop | 0, q ? +((q.y + q.height / 2 - r.y) / r.height).toFixed(2) : 'none'] }).catch(() => 0)); await settle(p, 350) }
    const e = t.at(-1); ok(`${s} ${how} ${reduced ? 'reduced' : ''}: the sung line is in sight`, e && e[1] > 0.2 && e[1] < 0.8, JSON.stringify(t)); await p.done()
  }
}
