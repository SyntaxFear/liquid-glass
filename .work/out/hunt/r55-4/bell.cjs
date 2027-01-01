// The page must stand still as the bell opens and is cleared (raw presses: Playwright's own click scrolls under a toast)
module.exports = async ({ open, ok }) => {
  const p = await open('radio/App', { nogl: true, width: 1280, height: 860 }), B = (n) => p.getByRole('button', { name: n, exact: true })
  await B('Continue with email').click(); await p.getByRole('heading', { name: 'Contacts' }).waitFor(); await p.waitForTimeout(1400)
  await p.getByRole('link', { name: 'On the air' }).click(); await p.waitForTimeout(500); await B('Join').click(); await p.waitForTimeout(7500)
  const y = () => p.evaluate(() => scrollY), raw = async (l) => { const b = await l.boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(900) }
  const seen = [await y()]; await raw(p.getByRole('button', { name: /Notifications/ })); seen.push(await y()); await raw(B('Clear').first()); seen.push(await y(), await p.getByText('No notifications').count())
  console.log(seen); ok('the page stands still', seen[1] === seen[0] && seen[2] === seen[0], seen.join())
  await p.done()
}
