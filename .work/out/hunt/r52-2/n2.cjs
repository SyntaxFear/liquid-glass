module.exports = async (x) => { const { open, ok, settle } = x, D = '/home/user/liquid-glass/.work/out/hunt/r52-2/'
  const p = await open('news/News', { nogl: true, width: 1280, height: 800, wait: 300 })
  await p.getByRole('link', { name: 'The desk' }).last().click(); await settle(p, 2500); await p.screenshot({ path: D + 'x1.png', clip: { x: 260, y: 80, width: 640, height: 380 } })
  console.log(await p.evaluate(() => [...document.querySelectorAll('[role=treeitem]')].map(e => e.getAttribute('aria-label') + e.getAttribute('aria-selected') + e.getAttribute('data-highlighted')+ e.tabIndex).join(' | ')))
  await p.done() }
