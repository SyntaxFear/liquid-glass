const H = require('./h.cjs')
module.exports = async (x) => { const { p, press, step, L, get, M, keys } = await H.start(x, 'gym/App', process.env.TOUCH ? 'b' : 'a'), { settle } = x
  await press('button', 'Music'); const eq = p.getByRole('slider', { name: '60 Hz' }); const b = await p.getByRole('group', { name: 'Music' }).boundingBox()
  await step('music'); const F = L.finger ? await L.finger(p) : null
  if (M) await F.drag([b.x + 25, b.y + b.height / 2], [b.x + 30, b.y + b.height / 2 - 60]); else { await p.mouse.move(b.x + 25, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + 30, b.y + b.height / 2 - 60, { steps: 6 }); await p.mouse.up() } await settle(p, 700); await step('band up')
  await press('combobox', 'Preset'); await press('option', 'Lifting', { t: 1200 }); await step('preset'); await press('button', 'Cancel', { t: 900 }); await press('button', 'Music'); await step('again after cancel: flat?')
  await press('combobox', 'Preset'); await press('option', 'Lifting', { t: 1200 }); await press('button', 'Use it', { t: 1200 }); await press('button', 'Music'); await step('again after use'); await press('button', 'Cancel')
  await press('tab', 'Me', { t: 1000 }); await step('me'); await press('button', /^Apply/, { t: 1200 }); await step('refused'); await press('button', /Not valid|Apply/, { t: 1500 }); await step('applied')
  await press('button', 'Pause membership', { t: 1200 }); await step('sheet'); await press('button', 'Pause it', { t: 900 }); await step('too early')
  await press('button', /^From/); await step('months in the sheet'); await press('gridcell', /March/); await press('button', /^Until/); await step('until'); await press('gridcell', /May/); 
  await press('combobox', /Where/); await p.keyboard.type('holl', { delay: 40 }); await settle(p, 500); await step('holl'); await press('option', /Netherlands/); await press('button', 'Pause it', { t: 1400 }); await step('server no'); console.log(await L.tree(p, '[role=dialog]'))
  await press('button', /^From/); await press('gridcell', /September/); await step('from after until'); await press('button', 'Pause it', { t: 900 }); await step('refused by the check'); await press('button', /^Until/); await press('gridcell', /October/); await press('button', 'Pause it', { t: 1800 }); await step('paused')
  await press('button', 'Today'); await step('back'); await press('tab', 'Me'); await step('me: applied?')
  await p.done() }
