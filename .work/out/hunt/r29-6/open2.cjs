module.exports = async ({ open }) => {
  for (const th of ['light', 'dark']) {
    const p = await open('demos/Dialog/cascader-folders', { theme: th, width: 390, height: 780, wait: 1200 })
    await p.locator('[role=dialog] button[aria-haspopup]').first().click(); await p.waitForTimeout(6000)
    await p.screenshot({ path: __dirname + `/s-casc-${th}.png` })
    await p.getByRole('option', { name: 'Harbour Museum' }).click({ timeout: 4000 }).catch((e) => console.log(e.message.slice(0, 200))); await p.waitForTimeout(800)
    console.log(th, await p.locator('[role=dialog] button[aria-haspopup]').first().innerText()); await p.done()
  }
}
