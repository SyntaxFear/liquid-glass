// does the Tab Bar forget what lay behind it in the panel before?
module.exports = async ({ open, ok, settle }) => {
  const p = await open('qso/App', { width: 820, height: 800, wait: 2500 })
  const shot = async (n) => { const q = await p.locator('[role=tablist]').boundingBox(); await p.screenshot({ path: `${__dirname.replace(/\/t\/.*/, '')}/tb-${n}.png`, clip: { x: q.x - 20, y: q.y - 20, width: q.width + 40, height: q.height + 30 } }) }
  const t = (n) => p.getByRole('tab', { name: n }).click()
  await t('Card'); for (const x of [1,2,3,4]) { await settle(p, 2000); await shot('a-card' + x) }
  await p.getByRole('button', { name: 'Turn over' }).click(); await settle(p, 2500); await shot('b-turned')
  await t('Mast'); for (const x of [1,2,3,4,5]) { await settle(p, 2500); await shot('c-mast' + x) }
  await t('Log'); await settle(p, 3000); await shot('d-log')
  await p.done()
}
