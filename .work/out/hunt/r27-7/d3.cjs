const O = '/home/user/liquid-glass/.work/out/hunt/r27-7/'
module.exports = async ({ open, ok, settle }) => {
  let p

  p = await open('d3/Offers', { nogl: true, height: 800 }); const b = (id) => p.locator('#' + id + ' button').last()
  await b('one').click(); await settle(p, 120); console.log(await b('one').innerText()); await settle(p, 900); console.log(await b('one').innerText(), await p.evaluate(() => log)); await b('one').click({ force: true }); await settle(p, 700); console.log('again', await p.evaluate(() => log))
  await b('no').click(); await settle(p, 600); console.log(await b('no').innerText()); await p.screenshot({ path: O + 'g1.png' }); await settle(p, 2500); console.log(await b('no').innerText()); await b('mine').click(); await settle(p, 300); await b('mine2').click(); await settle(p, 400); console.log(await b('mine').innerText(), await b('mine2').innerText()); await p.click('text=Take it out'); await settle(p, 2600); console.log(await b('mine').innerText(), await b('mine2').innerText(), await b('old').innerText()); await p.done()
}
const was = module.exports; module.exports = async (x) => { await was(x); const { open, settle } = x
  for (const theme of ['light', 'dark']) { const p = await x.open('d3/Offers', { theme, height: 800, wait: 2500 }); await p.screenshot({ path: O + `g-${theme}.png`, timeout: 40000 }); await p.done() }
  for (const [n, w] of [['Disk', 800], ['Pay', 390]]) { const p = await x.open('d3/' + n, { theme: n === 'Pay' ? 'dark' : 'light', width: w, height: 800, wait: 2000, touch: w < 500 }); if (n === 'Disk') { await p.click('#load') } else { await p.locator('#card').tap(); await p.keyboard.type('40000000000000021') ; await p.keyboard.type('1') } await settle(p, 2000); await p.screenshot({ path: O + `h-${n}.png`, timeout: 40000 }); await p.done() } }
