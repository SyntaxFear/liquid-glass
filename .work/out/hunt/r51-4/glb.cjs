module.exports = async ({ open, ok, settle }) => {
  let n = 4
  { const p = await open('glb/Bank', { theme: 'dark', width: 390, height: 844, touch: true, wait: 1800 }); const b = (x) => p.getByRole('button', { name: x, exact: true }); const s = () => p.screenshot({ path: `${__dirname}/w${++n}.png` })
    await b('Continue with email').tap(); await settle(p, 1800); for (const d of '25') await b(d).tap(); await s(); for (const d of '80') await b(d).tap(); await settle(p, 2200)
    await p.getByRole('button', { name: /^Icon of Trip/ }).tap(); await settle(p, 1600); await s(); await p.keyboard.press('Escape'); await settle(p, 700); await p.getByRole('tab', { name: 'Pay' }).tap(); await settle(p, 900); await b('4').tap(); await b('Split').tap(); await settle(p, 1500); await s()
    await p.keyboard.press('Escape'); await settle(p, 900); await p.getByRole('tab', { name: 'Past' }).tap(); await settle(p, 900); await b('Receipt Tom').tap(); await settle(p, 1500); await s(); await p.done() }
}
