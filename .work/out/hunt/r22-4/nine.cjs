module.exports = async ({ open, ok, settle }) => {
  const names = ['Dock', 'Island', 'Control', 'Center', 'Bell', 'User', 'Apps', 'Work', 'Tabs', 'Radial', 'Theme', 'Like', 'Follow', 'Hold', 'Down'].slice(...(process.env.S ?? '0,15').split(',').map(Number))
  for (const n of names) { let line = n
    for (const [at, width] of [[undefined, 390], ['Flex', 390], ['Column', 390], ['Grid', 390], ['Panel', 320], ['Card', 320], ['Dialog', 320]]) { const p = await open('nine/' + n, { nogl: true, in: at, width, wait: 350, theme: at === 'Grid' ? 'dark' : 'light', reduced: at === 'Card' })
      const r = await p.locator('[data-t]').first().evaluate((e) => { const a = e.getBoundingClientRect(); return [a.width | 0, a.height | 0, document.documentElement.scrollWidth - innerWidth, a.left | 0, innerWidth - a.right | 0] }).catch(() => [0]); line += ` | ${at ?? '-'} ${r[0]}x${r[1]}`; if (!r[0] || r[2] > 0 || r[3] < 0 || r[4] < 0) ok(n + ' in ' + at + ' ' + width, false, r.join(' ')); await p.done() }
    console.log(line) }
}
