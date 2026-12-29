const path = require('path'), { execFileSync } = require('child_process')
const T = process.env.PATCH ? 'fixed' : 'main', dark = process.env.THEME === 'dark'
module.exports = async ({ open, ok }) => {
  const f = (n) => path.join(__dirname, 'gl', `m-${T}-${dark ? 'dark' : 'light'}-${n}.png`)
  for (const n of ['All', 'TopOnly', 'Near']) { const p = await open(`m/${n}`, { theme: dark ? 'dark' : 'light', width: 420, height: 380, timeout: 8000 }); await p.waitForTimeout(6000); await p.screenshot({ path: f(n), timeout: 60000 }); await p.context().close() }
  const n = +execFileSync('python3', ['-c', "import sys\nfrom PIL import Image,ImageChops\na,b=[Image.open(x).convert('RGB').crop((40,110,220,245)) for x in sys.argv[1:]]\nprint(sum(1 for p in ImageChops.difference(a,b).getdata() if max(p)>5))", f('All'), f('TopOnly')]).toString()
  ok(`${T}, ${dark ? 'dark' : 'light'}: the button looks as if the hidden ones were not there`, n < 40, `${n} other pixels`)
}
