module.exports = async ({ open, ok, settle }) => {
  const p = await open('th2/Site', { width: 700, height: 420 })
  console.log(await p.evaluate(() => new Promise((done) => { const t0 = performance.now(), log = []; let n = 0; const three = document.querySelector('#three'); const card = three.closest('[data-glass-tone]')
    const f = () => { n++; const now = `${card.dataset.glassTone}`; if (!log.length || log.at(-1)[2] !== now) log.push([n, Math.round(performance.now() - t0), now]); if (performance.now() - t0 < 4000) requestAnimationFrame(f); else done(JSON.stringify([log, n])) }
    document.querySelector('#nav').click(); f() })))
  await p.done()
}
