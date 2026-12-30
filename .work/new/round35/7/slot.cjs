module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.ONLY || 'Dock,Control,Conf,Onb').split(',')) for (const [theme, width] of [['light', 1000], ['dark', 390]]) { const p = await open('slot/' + s, { theme, width, height: 900 }); await settle(p, 900); await p.screenshot({ path: `${__dirname}/slot-${s}-${theme}.png`, fullPage: true }); console.log(s, width, 'page over', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); if (theme === 'light') console.log((await p.locator('main main').ariaSnapshot()).slice(0, 1800)); await p.done() }
}
