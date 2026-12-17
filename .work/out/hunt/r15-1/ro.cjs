module.exports = async ({ open }) => {
  const vals = (p) => p.evaluate(() => JSON.stringify([...new FormData(document.querySelector('#f')).entries()]))
  let p = await open('Reel', { nogl: true, height: 1000 })
  const turn = async (i) => { const b = await p.locator('[data-reel=month]').nth(i).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); for (let k = 0; k < 3; k++) { await p.mouse.wheel(0, 60); await p.waitForTimeout(60) } await p.waitForTimeout(1200) }
  console.log('start', await vals(p)); await turn(0); await turn(1); await turn(2); console.log('turned', await vals(p))
  await p.click('#t'); await p.waitForTimeout(1200); console.log('date', await vals(p)); await p.screenshot({ path: __dirname + '/reel' + (process.env.OLD ? '-old' : '') + (process.env.PATCH ? '-fix' : '') + '.png' })
  await turn(0); console.log('turned', await vals(p)); await p.click('#t'); await p.waitForTimeout(1200); console.log('datetime', await vals(p), await p.locator('#log').innerText()); await p.context().close()
}
