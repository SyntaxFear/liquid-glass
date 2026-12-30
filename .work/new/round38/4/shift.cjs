// A notice appears above: panes that were pushed down show what is under them now. HEAL=scroll|move: does anything ordinary put it right?
const cp = require('child_process')
module.exports = async ({ open, ok }) => { const p = await open('shift/S', { width: 420, height: 560, wait: 2500, timeout: 45000 }); await p.evaluate(() => add()); await p.waitForTimeout(5000); const shot = (n) => p.screenshot({ path: `${__dirname}/pic/s${n}.png` })
  const other = (a, b) => +cp.execFileSync('python3', ['-c', `from PIL import Image;import numpy as np;a,b=[np.asarray(Image.open('${__dirname}/pic/s'+k+'.png').convert('RGB')).astype(int) for k in ('${a}','${b}')];print(int((abs(a-b).max(2)>24).sum()))`], { encoding: 'utf8' })
  await shot('1'); await p.mouse.move(100, 530); await p.waitForTimeout(1500); await p.mouse.move(400, 5); await p.waitForTimeout(1500); await shot('h'); await p.mouse.wheel(0, 40); await p.waitForTimeout(1500); await p.mouse.wheel(0, -40); await p.waitForTimeout(2500); await shot('w')
  await p.evaluate(() => dispatchEvent(new Event('resize'))); await p.waitForTimeout(3000); await shot('2'); const [a, b, c] = [other(1, 2), other('h', 2), other('w', 2)]
  ok('pushed panes show what is under them', a < 200, `${a} px other; after a pointer over the button ${b}; after a scroll ${c}`); await p.done() }
