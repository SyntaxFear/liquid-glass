// real glass: the second and the 39th person, before and after a change
const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const shot = async (p, f) => { const t = Date.now(); await p.screenshot({ path: D + '/' + f, timeout: 25000 }).then(() => console.log(f, Date.now() - t), () => console.log('NONE', f)) }
  for (const [s, n, theme, o] of [['Four', 'Ben', 'dark', {}], ['Forty', 'P20', 'light', {}], ['Forty', 'P39', 'dark', { dir: 'rtl' }], ['Two', 'Ben', 'light', { reduced: true }]]) {
    const p = await open('gl/' + s, { width: 390, height: 780, touch: true, theme, ...o }); await p.getByRole('button', { name: new RegExp('^' + n + '\\b') }).tap(); await settle(p, 1500); await shot(p, `gl-${s}-${n}.png`); await p.keyboard.press('PageUp'); await settle(p, 1500); await shot(p, `gl-${s}-${n}-up.png`); await p.done()
  }
  const p = await open('gl/Forty', { width: 1600, height: 900, theme: 'light' }); await p.getByRole('button', { name: /^P20/ }).click(); await settle(p, 1500); await shot(p, `gl-wide.png`); await p.done()
}
