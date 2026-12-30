process.env.DIR = __dirname
const lib = require('/home/user/liquid-glass/.work/tools/scenes.cjs')
lib.run('main', ['ch', 'comps'], async ({ open, settle }) => {
  for (const theme of ['light', 'dark']) { const p = await open('ch/Shown', { theme, width: 420, height: 420 }); for (const n of ['One', 'Two', 'Three']) { await p.getByText(n, { exact: true }).first().click(); await settle(p, 500); await p.mouse.move(150, 170); await settle(p, 900); await p.screenshot({ path: `${__dirname}/sh-${theme}-${n}.png` }) } await p.done() }
})
