module.exports = async ({ open, ok, settle }) => {
  let p = await open('f/M', { nogl: true })
  const t = async (l, first, second, want) => { const f = p.getByLabel(l, { exact: true }); await f.click(); await p.keyboard.press('Control+a'); await p.keyboard.type(first); const a = await f.inputValue(); await p.keyboard.press('Control+a'); await p.keyboard.type(second); const b = await f.inputValue(); ok(`${l}: ${first} (${a}), all chosen, ${second}`, b === want, b) }
  await t('zip', '94', '1', '1'); await t('zip', '94103', '10001', '10001'); await t('zips', '94103', '10001', '10001'); await t('zips', '941031234', '10001', '10001'); await t('tax', '1234', '98', '98'); await t('tax', '1234', '987654321', '98-7654321')
  await t('phone', '+447911123456', '+12025550123', '+1 202 555 0123'); await t('phone', '+12025550123', '+447911123456', '+44 7911 123456'); await t('serial', '1234', '5678', 'SN-5678'); await t('serial', 'SN1234', 'SN5678', 'SN-5678'); await t('year', '2025', '2031', '2031'); await t('year', '2025', '2025', '2025'); await t('year', '2025', '31', '2031'); await t('plate', 'ab1', 'cd2', 'CD-2'); await t('def', '10001', '20002', '20002')
  await p.done()
  p = await open('f/Tab', { nogl: true }); await settle(p, 800); await p.getByText('Map', { exact: true }).click(); await settle(p, 900)
  const n = (l) => p.locator(`[aria-label="${l}"]`).evaluate((m) => (m.textContent.match(/Shop \d+/g) ?? []).length + ' ' + m.innerText.replace(/\n/g, '|').slice(0, 150))
  for (const l of ['there', 'late']) console.log(l, await n(l)); await settle(p, 1500); console.log('late2', await n('late2')); await p.screenshot({ path: __dirname + '/f-tab.png' })
  await p.getByText('Map', { exact: true }).click(); await settle(p, 300); await p.getByText('Map', { exact: true }).click(); await settle(p, 500); for (const l of ['there', 'late', 'late2']) console.log('again', l, await n(l)); await p.done()
}
