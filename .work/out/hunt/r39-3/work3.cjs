// real glass on a phone: menu of workspaces, new words in the cloud while the lens reads, icon pane, theme turned with a pane open
const L = require('./lib39.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('work/Work&seed=' + encodeURIComponent(JSON.stringify({ month: '2026-03' })), { theme: 'dark', width: 390, height: 844, touch: true, wait: 2500 }), T = Date.now(), log = (...a) => console.log(`  ${((Date.now() - T) / 1000).toFixed(0)}s`, ...a)
  const word = await p.locator('svg text, [data-word], [data-mark]').first().count(); const b = await p.getByRole('slider').or(p.locator('[aria-label="What guests wrote"]')).first().boundingBox(); log(word, JSON.stringify(b))
  await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await settle(p, 1500); await p.screenshot({ path: __dirname + '/w3-a.png' })
  await p.getByRole('button', { name: /^Workspace/ }).tap(); await settle(p, 2500); await p.screenshot({ path: __dirname + '/w3-b.png' }); await p.getByRole('menuitemradio', { name: /North/ }).tap(); await settle(p, 3500); await p.screenshot({ path: __dirname + '/w3-c.png' })
  await p.getByRole('button', { name: /Icon of/ }).tap(); await settle(p, 3500); await p.screenshot({ path: __dirname + '/w3-d.png' }); log('done'); await p.done()
}
