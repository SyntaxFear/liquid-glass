module.exports = async ({ open, ok, settle }) => {
  const act = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute('role') ?? ''} ${a.getAttribute('aria-label') ?? a.textContent.slice(0, 30)}` })
  for (const back of [false, true]) for (const second of [false, true]) {
    const p = await open('stack/Stack', { nogl: true }); const ans = (id) => p.getByRole('button', { name: `Answer ${id}` })
    if (back) { await p.getByRole('button', { name: 'Next card' }).click(); await settle(p, 900); await p.getByRole('button', { name: 'Previous card' }).click(); await settle(p, 900) }
    if (second) { await p.getByRole('button', { name: 'come' }).click(); await settle(p, 900); await p.keyboard.press('Tab'); await ans('d').click(); await settle(p, 1200); console.log(' after d', await act(p)); await p.keyboard.press('ArrowLeft'); await settle(p, 1200); console.log(' left', await act(p)); await ans('z').click() } else await ans('d').click()
    await p.evaluate(() => { window.f = []; const t0 = performance.now(); const t = () => { const a = document.activeElement; const s = a.getAttribute('aria-label') ?? a.tagName; if (window.f.at(-1)?.[1] !== s) window.f.push([Math.round(performance.now() - t0), s]); if (performance.now() - t0 < 1500) requestAnimationFrame(t) }; t() })
    await settle(p, 1600); ok(`focus kept, back ${back} second ${second}`, !(await act(p)).startsWith('BODY'), await act(p) + ' ' + JSON.stringify(await p.evaluate(() => window.f))); await p.done()
  }
}
