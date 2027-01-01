module.exports = async (x) => {
  const { settle, ok } = x, { p, step, tab, key } = await require('/home/user/liquid-glass/.work/out/hunt/r56-7/lib.cjs').start(x, 'desk/App', 'pg')
  await settle(p, 1200)
  const at = () => p.evaluate(() => { const r = document.querySelector('[role=region][aria-label="Five days in Harbour Town"]'); const s = r.scrollHeight > r.clientHeight + 50 ? r : [...r.querySelectorAll('*')].find((e) => e.scrollHeight > e.clientHeight + 300); return [...s.querySelectorAll('canvas')].map((c) => Math.round(c.getBoundingClientRect().top - s.getBoundingClientRect().top)) })
  const good = async (n) => { const a = await at(); ok(`${n}: the chapter begins at its top`, a.some((y) => Math.abs(y - 16) < 4), a.join()) }
  await tab(/option/)
  for (const gap of [33, 60, 90, 120, 160]) for (const n of [2, 3]) {
    for (let i = 0; i < n; i++) { await p.keyboard.press('ArrowDown'); await settle(p, gap) }
    await settle(p, 1000); await good(`${n} x down, ${gap} ms`)
    await p.keyboard.press('Home'); await settle(p, 1200)
  }
  await good('home')
  const r = p.getByRole('option', { name: /harbour/i }); await p.getByRole('option', { name: /What is/ }).click(); await settle(p, 250); await r.click(); await settle(p, 1100); await good('two chapters pressed by mouse')
  await p.done()
}
