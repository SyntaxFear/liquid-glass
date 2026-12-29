module.exports = async ({ open, ok }) => {
  const q = { nogl: true, wait: 700 }
  for (const how of ['Enter', 'Enter', 'click']) {
  const p = await open('mapfocus/Spot', q); await p.locator('[data-mark]').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(1200)
  const act = () => p.evaluate(() => document.activeElement.tagName + ':' + (document.activeElement.getAttribute('aria-label') || document.activeElement.textContent).slice(0, 40))
  const card = p.locator('[data-glass-map] [role=region]:not([inert])'); const row = card.getByRole('button', { name: 'Lawyer' })
  if (how === 'Enter') { await row.focus(); await p.waitForTimeout(100); console.log('on', await act()); await p.keyboard.press('Enter') } else await row.click()
  await p.waitForTimeout(1000); ok(how + ': the focus is still in the map', !/^BODY/.test(await act()), await act()); ok('the card is Lawyer', /Second/.test(await card.innerText()), await card.innerText())
  await p.keyboard.press('Escape'); await p.waitForTimeout(500); ok('Escape closes the card', (await card.count()) === 0); await p.done()
  }
}
