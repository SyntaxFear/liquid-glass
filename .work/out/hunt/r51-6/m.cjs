const { finger, shot, tree, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r51-6/lib.cjs')
const st = (p) => p.evaluate(() => { const a = document.querySelector('audio'); return { on: !a.paused, t: +a.currentTime.toFixed(1), head: document.querySelector('[data-glass-audio]')?.getAttribute('aria-label'), lyr: document.querySelector('[aria-current=true],[aria-current=step]')?.innerText } })
module.exports = async ({ open, ok, settle }) => {
  const step = async (p, n, f) => { try { await f() } catch (e) { ok('step ' + n, false, e.message.slice(0, 200)) } await settle(p, 500); console.log('#', n, '|', JSON.stringify(await st(p)), '|', await foc(p), '| said', await said(p)) }
  if (!process.env.ONLY || process.env.ONLY === 'mouse') {
  const p = await open('m/App', { width: 1280, height: 900, wait: 2500, quiet: true, nogl: !process.env.GL, theme: process.env.THEME ?? 'light', touch: !!process.env.T }); await shot(p, 'm1'); console.log(await tree(p))
  await step(p, 'play tram', () => p.getByRole('button', { name: 'Night Tram', exact: true }).click())
  await step(p, 'lyric line', () => p.getByRole('button', { name: /Rain writes/ }).click())
  await step(p, 'flip', () => p.getByRole('button', { name: 'Turn over' }).click())
  await settle(p, 600); await step(p, 'translate', () => p.getByRole('button', { name: 'Translate the words' }).click()); await shot(p, 'm2')
  await step(p, 'remove on', async () => { await p.getByRole('button', { name: /More.*Night Tram/ }).click(); await settle(p, 400); await p.getByRole('menuitem', { name: 'Remove' }).click() }); await shot(p, 'm3')
  await step(p, 'undo', () => p.getByRole('button', { name: 'Undo' }).click())
  await step(p, 'lamps (dead)', () => p.getByRole('button', { name: 'Lamps Go On', exact: true }).click()); console.log(await p.locator('[role=alert]').allInnerTexts()); await shot(p, 'm4')
  await step(p, 'rain', () => p.getByRole('button', { name: 'Rain on Rustaveli', exact: true }).click()); await settle(p, 7000); await step(p, 'after rain ended', async () => {})
  await step(p, 'tab rank', () => p.getByRole('tab', { name: 'Listeners' }).click()); await shot(p, 'm5'); console.log((await tree(p)).slice(0, 1800))
  await step(p, 'next week', () => p.getByRole('button', { name: 'Next week' }).click()); await settle(p, 900); await shot(p, 'm6')
  await step(p, 'open ana', () => p.getByRole('button', { name: /Ana Beridze/ }).first().click()); await settle(p, 500); await shot(p, 'm7')
  await step(p, 'unfollow', () => p.getByRole('button', { name: 'Unfollow' }).click()); await settle(p, 800); await shot(p, 'm8')
  await step(p, 'gear', () => p.getByRole('tab', { name: 'Devices' }).click()); await shot(p, 'm9')
  await step(p, 'connect early', () => p.getByRole('button', { name: 'Connect' }).click()); await shot(p, 'm10')
  await step(p, 'case', () => p.getByRole('button', { name: 'Put in the case' }).click())
  await step(p, 'bell', () => p.getByRole('button', { name: /Notifications/ }).first().click()); await settle(p, 500); await shot(p, 'm11'); console.log(await p.getByRole('dialog').first().ariaSnapshot().catch(() => 'no dialog'))
  await p.done() }
}
