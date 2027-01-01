const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('radio/App', { width: 800, height: 760, theme: process.env.TH || 'light' }); const tab = (n) => p.getByRole('tab', { name: n }).click()
  await settle(p, 800); await pic(p, 'q4a'); await tab('Log'); await settle(p, 1200); await pic(p, 'q4b'); await tab('Map'); await settle(p, 900); await p.getByRole('button', { name: /^Asha,/ }).click(); await settle(p, 3500); await pic(p, 'q4c'); await tab('Tape'); await settle(p, 1400); await pic(p, 'q4d')
  await p.done()
}
