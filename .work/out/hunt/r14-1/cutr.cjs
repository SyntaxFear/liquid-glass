const T = process.env.PATCH ? '-fix' : process.env.OLD ? '-old' : ''
module.exports = async ({ open }) => { const p = await open('Cut', { at: 'rtl', width: 330, height: 200, shape: 3, wait: 3500 })
  await p.screenshot({ path: `${__dirname}/cut-rest${T}.png` })
  const b = await p.locator('[aria-label=cut] [data-slot=segmented-control-item]').nth(1).boundingBox()
  await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.waitForTimeout(4000); await p.screenshot({ path: `${__dirname}/cut-hold${T}.png` })
  console.log(await p.evaluate(() => { const q = document.querySelectorAll('[aria-label=cut] [data-slot=segmented-control-item] span'); return [...q].map((e) => { if (!e.firstChild) return ''; const r = document.createRange(); r.selectNodeContents(e); return e.textContent + ' range ' + Math.round(r.getBoundingClientRect().width) + ' box ' + Math.round(e.getBoundingClientRect().width) }).join('; ') })); await p.mouse.up() }
