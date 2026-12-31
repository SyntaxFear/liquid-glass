module.exports = async ({ open, ok, settle }) => {
  for (const S of ['Only', 'Before', 'After', 'BeforeYours', 'AfterYours']) {
    const p = await open('gone/' + S, { nogl: true }), seat = (n) => p.locator(`[data-seat="${n}"]`), go = p.getByRole('button', { name: 'Take it' }), said = p.getByText('Somebody was quicker')
    await seat('1A').click(); await go.click(); await settle(p, 1500)
    ok(`${S}: why it was refused is still there`, await said.count() > 0 && await said.first().isVisible(), (await p.locator('form').innerText()).replace(/\s+/g, ' '))
    if (S !== 'Only') ok(`${S}: the seat is let go`, (await p.locator('[aria-checked=true]').count()) === 0)
    await seat('1B').click(); await settle(p, 1200); ok(`${S}: another seat takes the words away`, !(await said.first().isVisible().catch(() => false)))
    await go.click(); await settle(p, 1300); ok(`${S}: it says that it was sent`, await p.getByText('The seat is yours').count() > 0, (await p.locator('form').innerText()).replace(/\s+/g, ' ')); await p.done()
  }
}
