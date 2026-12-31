// A board of notes: "Delete" pressed with the mouse twice in the same place. No column may stand empty while another has two.
module.exports = async ({ open, ok, settle }) => { for (const touch of [false, true]) { const p = await open('m/Board', { nogl: true, width: 1000, touch })
  const at = await p.locator('[data-del]').nth(1).boundingBox(); const x = at.x + at.width / 2, y = at.y + at.height / 2
  const cols = () => p.getByRole('listitem').evaluateAll((e) => { const c = {}; for (const i of e) { const x = Math.round(i.getBoundingClientRect().x); c[x] = (c[x] || 0) + 1 } return c })
  for (let i = 0; i < 2; i++) { touch ? await p.touchscreen.tap(x, y) : await p.mouse.click(x, y); await settle(p, 500); console.log(JSON.stringify(await cols())) }
  if (!touch) await p.mouse.move(990, 750); await settle(p, 1500); const c = await cols(); ok(`no empty column, ${touch ? 'finger' : 'mouse'}`, Object.keys(c).length === 4, JSON.stringify(c)); await p.done() } }
