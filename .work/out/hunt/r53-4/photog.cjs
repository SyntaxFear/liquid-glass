module.exports = require('./drv.cjs')('photog/App', 'q', async ({ p, w, btn, step, key }) => {
  await step('look', () => btn(/Dance.jpg/).click(), 3000)
  await step('share over it', () => p.getByRole('dialog').getByRole('button', { name: 'Share' }).click(), 3500)
  await key('Escape'); await w(1500); await key('Escape'); await w(1500)
  await step('arch', () => btn('The arch').click(), 3000)
  await key('Escape'); await w(1500)
  await step('music', () => btn(/^Music/).click(), 2500)
})
