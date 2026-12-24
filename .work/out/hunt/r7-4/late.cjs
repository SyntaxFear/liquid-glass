const fs = require('fs')
module.exports = async ({ open, dir, tree }) => {
  const p = await open('', { viewport: { width: 760, height: 470 } })
  const png = async (c) => Buffer.from((await p.evaluate((c) => { const k = document.createElement('canvas'); k.width = 340; k.height = 200; const x = k.getContext('2d'); x.fillStyle = c; x.fillRect(0, 0, 340, 200); x.fillStyle = '#fff'; for (let i = 0; i < 340; i += 40) x.fillRect(i, 0, 14, 200); return k.toDataURL() }, c)).split(',')[1], 'base64')
  const a = await png('#e11'), b = await png('#16e'); let go; const later = new Promise((r) => (go = r))
  await p.route('**/late.png', async (r) => { await later; r.fulfill({ body: a, contentType: 'image/png' }) }); await p.route('**/late-bg.png', async (r) => { await later; r.fulfill({ body: b, contentType: 'image/png' }) }); await p.route('**/late.woff2', async (r) => { await later; r.fulfill({ body: fs.readFileSync(process.env.FONTF), contentType: 'font/woff2' }) })
  await p.addStyleTag({ content: "@font-face{font-family:LateFont;src:url(/late.woff2);font-display:swap}" })
  await p.evaluate(() => window.mount(['late'], true)); await p.waitForTimeout(3500); fs.writeFileSync(`${dir}/late-${tree}-1.png`, Buffer.from((await (await p.context().newCDPSession(p)).send('Page.captureScreenshot')).data, 'base64'))
  go(); await p.waitForTimeout(4000); await p.screenshot({ path: `${dir}/late-${tree}-2.png` })
  await p.setViewportSize({ width: 761, height: 470 }); await p.waitForTimeout(2500); await p.screenshot({ path: `${dir}/late-${tree}-3.png` })
}
