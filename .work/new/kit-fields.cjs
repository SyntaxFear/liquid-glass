module.exports = async ({ open, ok, settle }) => {
  const look = (p) => p.evaluate(() => { const down = document.querySelector('[data-step=down]'); return { pad: getComputedStyle(document.querySelector('[data-t]')).paddingLeft, down: getComputedStyle(down).opacity } })
  const alone = await open('kit-fields/Alone'), a = await look(alone); await alone.done()
  const beside = await open('kit-fields/Basic'), b = await look(beside); await beside.done()
  ok('a text area and a field that is off in the same pane change nothing in their neighbours', a.pad === '0px' && JSON.stringify(a) === JSON.stringify(b), JSON.stringify([a, b]))
  const p = await open('kit-fields/Behind'); await p.getByText('Open').click(); await settle(p, 900)
  ok('a Field behind an open dialog is no field that is off', (await p.evaluate(() => { let n = document.querySelector('input'), o = 1; for (; n; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o })) === 1); await p.done()
  // A control with its own label in a Field that is off: off itself, and its words no dimmer than the rest of it
  const q = await open('kit-fields/Labelled', { nogl: true }), state = () => q.evaluate(() => ['Volume', 'Length', 'Side'].map((name) => { const label = [...document.querySelectorAll('[data-slot=field-label]')].find((e) => e.textContent === name), root = label.closest('[data-slot=field]'), c = root.querySelector('input[type=range],[role=radio]'); let o = 1; for (let n = label; n; n = n.parentElement) o *= +getComputedStyle(n).opacity; return { name, off: c.matches(':disabled') || c.ariaDisabled === 'true', words: +o.toFixed(2) } }))
  let s = await state(); ok('Knob, Slider and Radio Group with a label of their own are off with the Field around them', s.every((x) => x.off && x.words === 0.4), JSON.stringify(s))
  const knob = q.locator('input[type=range]').first(), before = await knob.inputValue(), at = await q.getByText('Volume').boundingBox(); await q.mouse.move(at.x + at.width / 2, at.y - 40); await q.mouse.down(); await q.mouse.move(at.x + at.width / 2, at.y - 120); await q.mouse.up(); ok('and are not moved', (await knob.inputValue()) === before, await knob.inputValue())
  await q.getByText('Turn').click(); await settle(q, 60); s = await state(); ok('and on again with it', s.every((x) => !x.off && x.words === 1), JSON.stringify(s)); await q.done()
}
