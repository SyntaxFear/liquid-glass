module.exports = async (x) => { const { T } = require('./gen.cjs').kit(x)
  const Q = { RangeSlider: [`{ value: 30, onChange: (v) => { window.log.push('ch ' + v); window.put({ value: v }) } }`, 'input[type=range]', 120, 0],
    GlassKnob: [`{ defaultValue: 30, 'aria-label': 'k', onValueChange: on('ch'), onValueCommit: on('commit') }`, 'input[type=range]', 0, -60],
    GlassCompareSlider: [`{ defaultValue: 30, before: 'a', after: 'b', className: 'h-40', onValueChange: on('ch'), onValueCommit: on('commit') }`, 'input[type=range]', 120, 0],
    GlassSlideToConfirm: [`{ children: 'Slide', onConfirm: on('yes'), className: 'w-80' }`, '[data-glass-value]', 100, 0],
    GlassTabs: [`{ options: [1,2,3].map((v) => ({ value: 'v' + v, label: 'Label ' + v })), value: 'v1', 'aria-label': 't', onValueChange: on('ch') }`, '[role=radio]', 90, 0],
    GlassSignaturePad: [`{ onValueChange: on('ch') }`, '[role=group]', 80, 20],
    GlassSortableList: [`{ defaultItems: ['a','b','c','d'].map((v) => ({ value: v, label: 'Row ' + v })), 'aria-label': 's', onItemsChange: on('items'), className: 'w-80' }`, 'button[aria-label^="Move"],button[aria-label*="Row a"]', 0, 70],
    GlassColorPanel: [`{ defaultValue: '#336699', onValueChange: on('ch') }`, '[role=slider]', 40, 20],
    GlassRating: [`{ defaultValue: 1, 'aria-label': 'r', onValueChange: on('ch') }`, 'label,[role=radio]', 60, 0],
  }
  for (const [c, [pr, sel, dx, dy]] of Object.entries(Q)) await T(c + ' disabled mid drag', `(on) => ({ c: '${c}', p: ${pr} })`, async (p, s) => {
    const b = await p.locator('[data-stage] ' + sel).first().boundingBox(); const X = c === 'RangeSlider' || c === 'GlassCompareSlider' ? b.x + b.width * 0.3 : c === 'GlassSlideToConfirm' ? b.x + 24 : b.x + b.width / 2, Y = b.y + b.height / 2
    await p.mouse.move(X, Y); await p.mouse.down(); await p.waitForTimeout(100); for (let i = 1; i <= 5; i++) { await p.mouse.move(X + dx * i / 5, Y + dy * i / 5); await p.waitForTimeout(40) }
    s('dragged:', (await p.logs()).slice(-2)); await p.put('{ disabled: true }', 500); const L = await p.logs(); await p.mouse.move(X + dx * 1.3, Y + dy * 1.3); await p.waitForTimeout(150); s('disabled:', L, 'moved on:', await p.logs()); await p.mouse.up(); await p.waitForTimeout(600); s('let go:', await p.logs(), await p.evaluate(() => [...document.querySelectorAll('[data-dragging],[data-pressed],[data-held],[data-glass-lifted],[data-active]')].map((e) => e.tagName + [...e.attributes].filter((a) => /drag|press|held|lift|active/.test(a.name)).map((a) => a.name)).slice(0, 3)))
    await p.put('{ disabled: false }', 400); await p.mouse.move(X + 10, Y + 300); await p.waitForTimeout(200); s('on, hovering away:', await p.logs()) })
}
