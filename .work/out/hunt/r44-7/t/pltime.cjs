module.exports = async ({ go, ok, settle, HOW, slow }) => {
  for (const rate of [1, 4]) for (const how of HOW) {
    const p = await go(`Playlist&how=${how}`, { rate }); await p.locator('[data-glass-item-row]').nth(3).click({ position: { x: 120, y: 20 } }); await settle(p, 1200)
    const r = await p.evaluate(async () => { const b = [...document.querySelectorAll('button')].find((x) => /next/i.test(x.ariaLabel ?? x.innerText)); const t0 = performance.now(), log = []; let was = window.v, stop = false; const look = () => { if (window.v !== was) log.push(`${was = window.v}@${Math.round(performance.now() - t0)}`); stop || requestAnimationFrame(look) }; look(); window.said = []; const at = []; for (let i = 0; i < 3; i++) { at.push(Math.round(performance.now() - t0)); b.click(); await new Promise((r) => setTimeout(r, 180)) } await new Promise((r) => setTimeout(r, 1500)); stop = true; return { at, said: window.said, log } })
    console.log(rate, how, JSON.stringify(r)); await p.done()
  }
  ok('told', true)
}
