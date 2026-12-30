module.exports = async ({ open, ok, settle }) => {
  for (const theme of ['light', 'dark']) { const p = await open('receipt/Ends', { width: 390, height: 1900, theme }); await p.screenshot({ path: __dirname + `/receipt-${theme}.png` })
    const t = async (id) => (await p.locator('#' + id).innerText()).replace(/\n+/g, ' | ')
    for (const id of ['r1', 'none', 'free']) console.log(id, await t(id))
    for (let i = 0; i < 3; i++) { await p.click('text=less'); await settle(p, 60) } ; console.log('r1 emptied', await t('r1'))
    ok('no wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done() } }
