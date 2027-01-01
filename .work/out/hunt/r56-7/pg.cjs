module.exports = async (x) => {
  const { settle } = x, { p, step, tab, key } = await require('/home/user/liquid-glass/.work/out/hunt/r56-7/lib.cjs').start(x, 'desk/App', 'pg')
  await settle(p, 1200)
  const at = () => p.evaluate(() => { const r = document.querySelector('[role=region][aria-label="Five days in Harbour Town"]'); const s = r.scrollHeight > r.clientHeight + 50 ? r : [...r.querySelectorAll('*')].find((e) => e.scrollTop > 0) ?? r; return [Math.round(s.scrollTop), s.scrollHeight, [...s.querySelectorAll('canvas')].map((c) => Math.round(c.getBoundingClientRect().top - s.getBoundingClientRect().top))].join(' ') })
  await step('chapter', async () => { await tab(/option/); await key('ArrowDown', 'ArrowDown') }, 900); console.log(await at())
  await settle(p, 1000); console.log(await at())
  await step('tab', () => key('Tab'), 500); console.log(await at())
  await step('tab', () => key('Shift+Tab'), 500); console.log(await at())
  await step('up', () => key('ArrowUp'), 1200); console.log(await at())
  await step('down slowly', () => key('ArrowDown'), 1200); console.log(await at())
  await step('tab', () => key('Tab'), 900); console.log(await at())
  await p.done()
}
