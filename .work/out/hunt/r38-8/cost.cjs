module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.S ?? 'Ticks Arabic Slide').split(' ')) {
    const p = await open(`cost/${s}`, { wait: 100 })
    await p.evaluate(() => { window.pics = 0; window.draws = 0; window.dirs = 0; for (const C of [WebGL2RenderingContext]) for (const [k, v] of [['texImage2D', 'pics'], ['texSubImage2D', 'pics'], ['drawArrays', 'draws']]) { const f = C.prototype[k]; C.prototype[k] = function (...a) { window[v]++; return f.apply(this, a) } }
      new MutationObserver((l) => { window.dirs += l.length }).observe(document.documentElement, { subtree: true, attributeFilter: ['dir'] }) })
    await settle(p, 5000)
    const read = () => p.evaluate(() => { const r = [window.pics, window.draws, window.dirs]; window.pics = window.draws = window.dirs = 0; return r })
    await read(); await settle(p, 2000); const idle = await read()
    if (s === 'Slide') { const t = await p.locator('[role=slider],input[type=range]').first().boundingBox(); await p.mouse.move(t.x + t.width / 2, t.y + t.height / 2); await p.mouse.down(); for (let i = 0; i < 10; i++) { await p.mouse.move(t.x + t.width / 2 + i * 8, t.y + t.height / 2); await settle(p, 100) } await p.mouse.up() }
    else if (s === 'Watch') { await p.getByRole('button', { name: /start/i }).click(); await settle(p, 4000); await read(); await settle(p, 4000) }
    else for (let i = 0; i < 5; i++) { await p.evaluate(() => window.tick()); await settle(p, 1000) }
    if (s !== 'Watch') await settle(p, 2500); const busy = await read()
    ok(`${s}: the glass beside a number that changes is not drawn anew`, busy[2] === 0, JSON.stringify({ idle, 'pics,draws,dirs': busy })); await p.done()
  }
}
