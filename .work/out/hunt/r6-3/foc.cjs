module.exports = async ({ open }) => {
  const f = (p) => p.evaluate(() => { const a = document.activeElement; return [a === document.body ? 'BODY' : a.tagName + ' ' + (a.getAttribute('aria-label') || a.innerText?.slice(0, 40) || a.name), Math.round(scrollY)] })
  const p = await open('travel', { nogl: true, width: 390, height: 700 }), w = () => p.waitForTimeout(900)
  await p.locator('[data-trip]').first().getByRole('button', { name: 'See it' }).press('Enter'); await w(); console.log('page changed', await f(p)); await p.getByText('Book this trip').click(); await w()
  await p.locator('[name=first]').fill('a'); await p.locator('[name=last]').fill('b'); await p.locator('form').last().locator('[role=spinbutton]').first().click(); await p.keyboard.type('03141990'); await p.locator('select[name=country]').selectOption({ index: 1 }); await p.locator('[name=email]').fill('a@b.co'); await p.locator('label').filter({ hasText: 'I have read' }).first().click()
  await p.locator('[name=email]').press('Enter'); await w(); console.log('form -> setStep', await f(p))
  await p.getByRole('button', { name: 'Next', exact: true }).press('Enter'); await w(); console.log('Next', await f(p))
  await p.getByRole('button', { name: 'Back', exact: true }).press('Enter'); await w(); console.log('Back', await f(p))
}
