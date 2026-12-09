// node lab.cjs <tree> pics.cjs  with NAME=before|after, BARS=1
module.exports = async ({ page }) => { const D = '/home/user/liquid-glass/.work/out/c6/', N = process.env.NAME
  let p = await page({ width: 640, height: 660 })
  for (let i = 0; i < 6; i++) { await p.evaluate(async () => { mount({ n: 20 }); await w(1500); const id = A.send('Which way is best?'); await w(400); A.upd(id, { status: 'sent' }); await A.answer(LONG, { trace: true }); await w(3000) }); await p.screenshot({ path: `${D}9.1-${N}.png` }); const g = await p.evaluate(() => [gap(), away()]); console.log('9.1', N, g); if (N === 'after' ? i === 2 : g[1]) break }
  p = await page({ gl: true, width: 640, height: 660 }); await p.evaluate(() => { window.sel = (id) => document.querySelector(`[data-id="${id}"]`) })
  await p.evaluate(async () => { mount({ place: 'tabs', n: 60, start: 500, older: 200, wait: 60 }); await w(1500); await up(700) }); if (N === 'before') await p.screenshot({ path: `${D}9.2-start.png` })
  await p.evaluate(async () => { show(false); await w(300); A.say('One more thing.'); await w(100); A.say('Bring a torch.'); await w(1500); show(true); await w(2500) }); await p.screenshot({ path: `${D}9.2-${N}.png` }); console.log('9.2', N, await p.evaluate(() => [Math.round(b().scrollTop), document.querySelectorAll('[data-id]').length])) }
