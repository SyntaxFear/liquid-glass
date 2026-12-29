module.exports = async ({ open, ok, settle }) => {
  for (const n of ['Kept', 'Cleared']) {
    const p = await open('sign-in-again/' + n, { nogl: true }), said = () => p.locator('[role=alert]').textContent(), B = p.getByRole('button')
    await B.click(); await settle(p, 500); ok(n + ': the first time it says so', (await said()) === 'This account is locked.'); await B.click(); await settle(p, 80); ok(n + ': gone while it runs', (await said()) === ''); await settle(p, 500); ok(n + ': the second time too', (await said()) === 'This account is locked.', JSON.stringify(await said()))
    await p.evaluate(() => (window.fine = 1)); await B.click(); await settle(p, 500); console.log(n, 'after a good one:', await said()); await p.done()
  }
}
