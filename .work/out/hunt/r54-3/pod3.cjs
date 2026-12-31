const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  let p = await open('podcast/App', { nogl: true, width: 1280, height: 900 })
  const go = (n) => p.getByRole('link', { name: n, exact: true }).click(), log = () => p.locator('[data-log]').textContent()
  await p.keyboard.press('Control+Shift+p'); ok('bound', (await log()) === 'play', await log())
  await go('Keys'); await settle(p, 400)
  const cut = p.getByRole('button', { name: /^Cut/ }).first(); await cut.click(); await settle(p, 300); await pic(p, 'p3a'); await p.keyboard.press('Control+Shift+p'); await settle(p, 400); await pic(p, 'p3b'); ok('refused, not run', (await log()) === 'play', await log())
  await p.keyboard.press('Alt+x'); await settle(p, 300); ok('taken, not run', (await log()) === 'play', await log()); await p.keyboard.press('Alt+x'); ok('runs', (await log()) === 'play cut', await log()); await p.keyboard.press('Control+e'); ok('the old one does not', (await log()) === 'play cut', await log()); console.log('focus', await focus(p))
  await p.getByRole('button', { name: /^Mark/ }).first().click(); await p.keyboard.press('b'); await settle(p, 300); await pic(p, 'p3c'); await p.keyboard.press('Escape'); await settle(p, 200)
  await p.getByRole('button', { name: /^Mark/ }).first().focus(); await p.keyboard.press('Enter'); await settle(p, 200); await p.keyboard.press('Control+b'); await settle(p, 400); await pic(p, 'p3d'); console.log('mod+b taken from the sidebar', await log()); await p.keyboard.press('Control+b'); await settle(p, 600); await pic(p, 'p3e'); console.log('then', await log())
  await p.getByRole('button', { name: 'As they were' }).click(); await settle(p, 400); await pic(p, 'p3f'); await p.keyboard.press('Control+e'); console.log('reset', await log())
  // listening, and another page is pressed
  await cut.click(); await go('Sound'); await settle(p, 400); await p.keyboard.press('Control+e'); console.log('left while listening', await log())
  await go('Sound'); await p.getByRole('button', { name: 'Back to plain' }).waitFor(); const s = p.getByRole('group', { name: 'Voice' }).getByRole('slider').first(); await s.focus(); for (let i = 0; i < 4; i++) { await p.keyboard.press('ArrowRight'); await settle(p, 120) } await settle(p, 1200); await go('News'); await settle(p, 500); await pic(p, 'p3g'); console.log(await focus(p))
  await p.getByRole('button', { name: /Options/ }).first().click().catch((e) => console.log('no options', e.message.slice(0, 80))); await settle(p, 500); await pic(p, 'p3h'); await p.getByRole('menuitem', { name: /Mark as/ }).click(); await settle(p, 500); await pic(p, 'p3i'); console.log(await focus(p))
  await p.done()
}
