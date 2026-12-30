module.exports = async ({ open, ok, settle }) => {
  const S = (p) => p.evaluate(() => ({ tab: window.state.tab, f: window.state.files.map((f) => `${f.name}|${f.icon}|${f.text.length}|${f.drawing?.strokes.length ?? 0}`), foc: document.activeElement?.getAttribute('aria-label') || document.activeElement?.textContent?.slice(0, 30) || document.activeElement?.tagName }))
  let p = await open('ide/Ide', { nogl: true }); await settle(p, 600)
  console.log(await S(p))
  // mouse: type in code
  await p.locator('textarea').first().click(); await p.keyboard.press('Control+End'); await p.keyboard.type(' oops'); await settle(p, 200)
  console.log('problems', await p.locator('[id$=problems] li').allInnerTexts())
  await p.getByRole('tab', { name: /prices/ }).click(); await settle(p, 300); await p.keyboard.press('Tab'); 
  await p.getByRole('tab', { name: /theme/ }).click(); await settle(p, 300)
  ok('text kept', (await p.locator('textarea').first().inputValue()).endsWith('oops'))
  // rename: focus stays
  await p.getByLabel('Name', { exact: true }).fill('A very long name of a theme that is cut.json'); await settle(p, 300)
  console.log(await S(p))
  // icon
  await p.getByRole('button', { name: /Icon of the file/ }).click(); await settle(p, 500); await p.keyboard.type('sun'); await p.keyboard.press('Enter'); await settle(p, 600); console.log('icon', await S(p))
  // close unsaved w/ cross, keep, then discard
  await p.locator('[data-sortable-row=theme]').hover(); await p.locator('[data-sortable-row=theme] button').click(); await settle(p, 600)
  await p.getByRole('button', { name: 'Keep' }).click(); await settle(p, 600); console.log('kept', await S(p))
  await p.getByRole('tab', { name: /theme/ }).focus(); await p.keyboard.press('Delete'); await settle(p, 600); console.log('dialog', await p.getByRole('dialog').count())
  await p.keyboard.press('Tab'); await p.getByRole('button', { name: 'Discard' }).focus(); await p.keyboard.press('Enter'); await settle(p, 800); console.log('discarded', await S(p))
  // draw
  const box = await p.locator('svg.absolute, [data-glass-drawing-canvas] svg').first().boundingBox().catch(() => null); const sheet = p.locator('[role=application],[role=img][tabindex]').first(); console.log('sheet', await p.locator('[role=application]').count())
  const b = await p.locator('[role=application]').first().boundingBox(); console.log(b)
  await p.mouse.move(b.x + 40, b.y + 60); await p.mouse.down(); await p.mouse.move(b.x + 200, b.y + 120, { steps: 8 }); await p.mouse.up(); await settle(p, 200); console.log('drawn', await S(p))
  await p.getByRole('tab', { name: /prices/ }).click(); await settle(p, 300); await p.getByRole('tab', { name: /Sketch/ }).click(); await settle(p, 300)
  console.log('paths', await p.locator('[role=application] path').count(), 'undo', await p.getByRole('button', { name: 'Undo' }).getAttribute('aria-disabled'))
  // reopen last closed, add
  await p.getByRole('button', { name: 'More' }).last().click(); await settle(p, 400); await p.getByRole('menuitem', { name: /last closed/ }).click(); await settle(p, 700); console.log('reopened', await S(p))
  await p.getByRole('button', { name: 'New tab' }).click(); await settle(p, 500); console.log('added', await S(p))
  await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 200); await p.getByRole('tab', { name: /Untitled/ }).first().click(); await settle(p, 900); console.log(await S(p), await p.evaluate(() => window.said))
  console.log('wide', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); await p.done()
  for (const [theme, width] of [['light', 1100], ['dark', 390]]) { p = await open('ide/Ide', { theme, width, height: 760, touch: width < 500 }); await settle(p, 1200); await p.screenshot({ path: `${process.env.DIR}/ide-${theme}.png` }); await p.getByRole('tab', { name: /Sketch/ }).click(); await settle(p, 900); await p.screenshot({ path: `${process.env.DIR}/ide-${theme}-2.png` }); console.log('w', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); await p.done() }
}
