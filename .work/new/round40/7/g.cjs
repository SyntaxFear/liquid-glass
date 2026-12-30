module.exports = async ({ open, settle }) => { for (const [s, t] of [['A', 'light'], ['A', 'dark'], ['B', 'dark'], ['C', 'light'], ['C', 'dark']]) { const p = await open('g/' + s, { theme: t, width: 390, height: 1000, touch: true, wait: 1800 }); const D = __dirname + `/g-${s}-${t}.png`
  if (s === 'A') { await p.getByLabel('Next card').tap(); await p.getByLabel('Next card').tap(); await settle(p, 900) }
  if (s === 'B') { await p.getByRole('button', { name: '5', exact: true }).tap(); await p.getByRole('textbox').last().fill('AB123'); await p.getByRole('button', { name: /Timer/ }).tap(); await settle(p, 1200) }
  if (s === 'C') { await p.getByRole('button', { name: /Lamp/ }).tap(); await settle(p, 900) }
  await p.screenshot({ path: D }); await p.done() } }
