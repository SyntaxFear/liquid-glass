module.exports = async ({ open }) => {
  const p = await open('sub0', { nogl: true, theme: 'dark', width: 700, height: 700 }); p.setDefaultTimeout(8000)
  for (const n of ['dlg', 'sht']) for (const v of ['', 'Nino', 'Enter']) {
    await p.evaluate(() => { window.log.length = 0 })
    if (!(await p.locator('[role=dialog]').count())) await p.getByRole('button', { name: n, exact: true }).click(); await p.waitForTimeout(700)
    if (v) await p.locator('[role=dialog] input').first().fill(v)
    if (n === 'sht' && v === 'Nino') await p.screenshot({ path: __dirname + `/${process.env.TREE}-sub-1.png` })
    const type = await p.getByRole('button', { name: 'Save' }).getAttribute('type')
    if (v === 'Enter') await p.keyboard.press('Enter'); else await p.getByRole('button', { name: 'Save' }).click(); await p.waitForTimeout(900)
    if (n === 'sht' && v === 'Nino') await p.screenshot({ path: __dirname + `/${process.env.TREE}-sub-2.png` })
    console.log(n, JSON.stringify(v), 'type of Save:', type, 'submitted:', JSON.stringify(await p.evaluate(() => window.log)), 'open after:', await p.locator('[role=dialog]').count())
  }
}
