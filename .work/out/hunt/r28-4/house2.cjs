module.exports = async ({ open, ok, settle }) => {
  const st = (p) => p.evaluate(() => state)
  const act = (p) => p.evaluate(() => { const a = document.activeElement; return (a.getAttribute('aria-label') + ' ' + a.getAttribute('aria-valuetext')).slice(0, 120) })
  if (process.env.ONLY !== 'gantt') { let p = await open('house/House', { nogl: true, width: 1280, height: 900 })
    await p.getByRole('button', { name: 'Report', exact: true }).click(); await settle(p, 1000); await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 700); await p.screenshot({ path: __dirname + '/h-ask.png' }); await p.done() }
  const p = await open('house/House', { nogl: true, width: 1280, height: 900 })
  // roof bar, 442..637 at y 252 ; a day is 19.6 px
  await p.mouse.move(540, 252); await settle(p, 500); ok('read, and the flow with it', (await st(p)).on === 'roof'); await p.screenshot({ path: __dirname + '/h-read.png' })
  await p.mouse.down(); await p.mouse.move(580, 252, { steps: 6 }); await p.mouse.move(618, 252, { steps: 6 }); await settle(p, 200); await p.mouse.up(); await settle(p, 1200); console.log((await st(p)).tasks.join(' | '), await p.evaluate(() => String(Lmoved)))
  await p.getByRole('button', { name: 'Undo' }).click(); await settle(p, 900); ok('undone', (await st(p)).tasks[1] === 'roof 2026-10-12 2026-10-21', (await st(p)).tasks.join(' | '))
  await p.locator('#flow').getByText('Windows').first().hover().catch(() => {}); await p.mouse.move(732, 645); await settle(p, 500); ok('flow leads the plan', (await st(p)).on === 'windows', (await st(p)).on); await p.screenshot({ path: __dirname + '/h-flow.png' })
  await p.getByRole('radio', { name: 'Across' }).or(p.getByRole('tab', { name: 'Across' })).first().click(); await settle(p, 1000); await p.screenshot({ path: __dirname + '/h-across.png' })
  // keys
  await p.locator('#plan [role=slider], #plan [role=application], #plan [tabindex="0"]').first().focus(); for (const k of ['Home', 'ArrowDown', 'ArrowDown', 'ArrowDown', ' ', 'ArrowRight', 'ArrowRight', 'Shift+ArrowRight', ' ']) { await p.keyboard.press(k === ' ' ? 'Space' : k); await settle(p, 200); console.log(k, await act(p)) }
  await settle(p, 900); console.log((await st(p)).tasks.join(' | '), (await st(p)).on)
  for (let i = 0; i < 1; i++) { await p.keyboard.press('Space'); for (let k = 0; k < 30; k++) await p.keyboard.press('ArrowRight'); await p.keyboard.press('Space'); await settle(p, 1200) } ok('refused by the server: back', !(await st(p)).tasks[4].includes('2026-12'), (await st(p)).tasks.join(' | ')); await p.screenshot({ path: __dirname + '/h-late.png' }); await p.done()
}
