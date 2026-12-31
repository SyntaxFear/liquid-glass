module.exports = async ({ open, ok, settle }) => {
  const p = await open('fest/App', { nogl: true, width: 1000, height: 760 })
  const foc = () => p.evaluate(() => document.activeElement === document.body ? 'BODY' : (document.activeElement.getAttribute('aria-label') || document.activeElement.textContent))
  await p.getByRole('button', { name: /Hall/ }).first().click(); await settle(p, 900)
  const d = p.getByRole('dialog', { name: 'Stories' })
  await d.getByRole('button', { name: 'Share' }).focus(); await settle(p, 200)
  await p.keyboard.press('ArrowRight'); await settle(p, 700); console.log(await foc(), 'code', await d.getByRole('textbox').count())
  ok('the focus is still in the viewer', (await foc()) !== 'BODY')
  await p.keyboard.press('ArrowLeft'); await settle(p, 700); ok('left goes back', await d.getByRole('button', { name: 'Share' }).count() === 1); console.log(await foc())
  await p.keyboard.press('Space'); await settle(p, 400); console.log('play?', await d.getByRole('button', { name: /Play|Pause/ }).first().getAttribute('aria-label'))
  await p.keyboard.press('Escape'); await settle(p, 900); ok('escape', await d.count() === 0 || !(await d.isVisible())); console.log(await foc())
  await p.done()
}
