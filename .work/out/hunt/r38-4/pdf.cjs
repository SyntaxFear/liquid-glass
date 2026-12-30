const cp = require('child_process'), { rest } = require('./rig.cjs')
// The height of the viewer changes: its bar shows what lies under it, as after a nudge.
module.exports = async ({ open, ok }) => { const p = await open('pdf/Pdf', { width: 640, height: 600, timeout: 45000 }); await rest(p, 6000); const seen = []
  for (const n of ['short', 'a']) { await p.evaluate((x) => H.go(x), n); await p.waitForTimeout(5000); await p.screenshot({ path: `${__dirname}/pic/h${n}.L.png` }); await p.evaluate(() => dispatchEvent(new Event('resize'))); await p.waitForTimeout(4000); await p.screenshot({ path: `${__dirname}/pic/h${n}.F.png` })
    const out = cp.execFileSync('python3', ['-c', `from PIL import Image;import numpy as np;a,b=[np.asarray(Image.open('${__dirname}/pic/h${n}.'+k+'.png').convert('RGB')).astype(int) for k in 'LF'];print(int((abs(a-b).max(2)>24).sum()))`], { encoding: 'utf8' }).trim(); ok(`height to ${n}: the bar is drawn where it lies`, +out < 60, out + ' px other') }
  await p.done() }
