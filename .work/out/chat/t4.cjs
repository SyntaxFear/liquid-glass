module.exports = async ({ open, ok }) => {
  const p = await open('glass-questionnaire-basic')
  await p.getByText('Just me').click(); await p.waitForTimeout(1500)
  for (const go of ['Skip', 'Skip', 'Skip']) { await p.getByRole('button', { name: go }).click(); await p.waitForTimeout(1200) }
  const seen = await p.evaluate(async () => { const b = [...document.querySelectorAll('button')].find((x) => /Done/.test(x.textContent)); b.click(); await new Promise((r) => setTimeout(r, 500)); return [b.getAttribute('aria-busy'), getComputedStyle(b).opacity, getComputedStyle([...document.querySelectorAll('button')].find((x) => x.textContent === 'Back')).opacity] })
  ok('busy: whole, Back dimmed', seen[0] === 'true' && seen[1] === '1' && +seen[2] < 1, seen.join(' '))
  await p.waitForTimeout(1800); ok('a record: no buttons', await p.locator('[data-glass-host] button').count() === 0); await p.context().close()
  const r = await open('glass-questionnaire-single', { reduced: true, theme: 'dark' }); await r.getByText('24 and 25 April').click(); await r.waitForTimeout(600); await r.screenshot({ path: __dirname + '/s-q-single.png' }); await r.getByRole('button', { name: 'Done' }).click(); await r.waitForTimeout(900); ok('sent, reduced motion', await r.getByText('Booked for the 24th').count() === 1); await r.context().close()
  const o = await open('glass-questionnaire-single'); await o.getByText('10 and 11 April').click(); await o.waitForTimeout(200); await o.keyboard.press('ArrowDown'); await o.waitForTimeout(300); ok('arrow keys choose', await o.getByRole('radio').nth(1).getAttribute('aria-checked') === 'true'); await o.context().close()
}
