const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('podcast/App', { nogl: true, width: 1280, height: 900 })
  const go = (n) => p.getByRole('link', { name: n, exact: true }).click(), snd = () => p.locator('[data-sound]').textContent()
  if (0) {
  const pad = p.getByRole('group', { name: 'Voice' }), f = await pad.getByRole('slider').first().evaluate((e) => { let n = e; while (n && n.getBoundingClientRect().height < 80) n = n.parentElement; const r = n.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } }); console.log(JSON.stringify(f))
  await p.mouse.move(f.x + f.w * 0.5, f.y + f.h * 0.6); await p.mouse.down(); await p.mouse.move(f.x + f.w * 0.8, f.y + f.h * 0.4, { steps: 8 }); await settle(p, 200); await pic(p, 'p2b'); await p.mouse.up(); await settle(p, 200); console.log('let go', await snd())
  await settle(p, 1100); await pic(p, 'p2c'); console.log('failed', await snd()); await p.getByRole('button', { name: 'Try again' }).click(); await settle(p, 1200); console.log('again', await snd()); await pic(p, 'p2d')
  // by the keys, held Shift; a preset; a double press takes it to the middle
  await pad.getByRole('slider').first().focus(); await p.keyboard.press('Shift+ArrowLeft'); await p.keyboard.press('ArrowUp'); await settle(p, 900); console.log('keys', await snd(), await focus(p))
  await p.getByRole('combobox').or(p.getByRole('button', { name: /Preset/ })).first().click(); await settle(p, 600); await p.getByRole('option', { name: 'Radio' }).click(); await settle(p, 1000); console.log('preset', await snd()); await pic(p, 'p2e')
  await p.getByRole('button', { name: 'Back to plain' }).click(); await settle(p, 900); console.log('plain', await snd(), await focus(p))
  }
  await go('Cover'); await settle(p, 500); await pic(p, 'p2f')
  await p.getByRole('button', { name: /^Icon/ }).click(); await settle(p, 800); await pic(p, 'p2g'); console.log('picker', await focus(p)); await p.keyboard.type('nig'); await settle(p, 400); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 700); console.log('taken', await focus(p)); await pic(p, 'p2h')
  await p.getByRole('button', { name: /^Choose a gradient/ }).click(); await settle(p, 800); await pic(p, 'p2i')
  await p.getByRole('dialog').getByRole('button', { name: 'Meadow' }).or(p.getByRole('dialog').getByRole('radio', { name: 'Meadow' })).first().click(); await settle(p, 400); await pic(p, 'p2j'); await p.keyboard.press('Escape'); await settle(p, 600); console.log('colours', await focus(p))
  await p.getByRole('button', { name: 'Turn over' }).click(); await settle(p, 900); await pic(p, 'p2k'); await p.getByRole('button', { name: 'Front' }).click(); await settle(p, 900)
  await p.getByRole('button', { name: 'Save', exact: true }).click(); await settle(p, 1500); await pic(p, 'p2l'); console.log('failed', await focus(p)); await p.getByRole('button', { name: 'Save', exact: true }).click(); await settle(p, 1500); await pic(p, 'p2m'); console.log('saved', await focus(p))
  await p.getByRole('button', { name: /^Icon/ }).click(); await settle(p, 700); await p.getByRole('gridcell', { name: /coffee/ }).first().click(); await settle(p, 500); await p.getByRole('button', { name: 'Undo' }).click(); await settle(p, 500); console.log('undo', await p.getByRole('button', { name: /^Icon/ }).textContent(), await p.getByRole('button', { name: /^Icon/ }).evaluate((e) => e.getAttribute('aria-label') + '|' + e.getAttribute('aria-labelledby')?.split(' ').map((i) => document.getElementById(i)?.textContent).join('+'))); await pic(p, 'p2n')
  await p.done()
}
