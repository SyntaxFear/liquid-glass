const S=__dirname
module.exports = async ({ open, ok }) => {
  const doing = async (name, fn) => { try { await fn() } catch (e) { ok(name + ' ran', false, e.message.slice(0, 300)) } }
  await doing('trace', async () => {
    const p = await open('glass-trace-tools')
    const line = p.getByRole('button', { name: /Thought about who drives/ }); ok('folded', await line.getAttribute('aria-expanded') === 'false'); await line.hover(); await p.waitForTimeout(250); await p.screenshot({ path: S + '/s-trace-hover.png' })
    await line.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(500); ok('opens by key', await line.getAttribute('aria-expanded') === 'true')
    await p.getByRole('button', { name: /find_jeeps/ }).click(); await p.waitForTimeout(500); await p.screenshot({ path: S + '/s-trace-open.png' })
    const top = p.getByRole('button', { name: /Worked for/ }); await top.click(); await p.waitForTimeout(500); ok('all folds', await top.getAttribute('aria-expanded') === 'false'); await p.context().close()
    const c = await open('glass-trace-citations'); await c.locator('p a').first().hover(); await c.waitForTimeout(1200); await c.screenshot({ path: S + '/s-cite.png' }); ok('card', await c.getByText('Winter tyres').count() > 0)
    const chip = c.locator('ul[aria-label=Sources] a').first(); const b = await chip.boundingBox(); ok('chip 28', Math.abs(b.height - 28) < .6); await chip.focus(); ok('chip focus ring', await chip.evaluate((e) => e.matches(':focus')) ); await c.context().close()
  })
  await doing('questionnaire', async () => {
    const p = await open('glass-questionnaire-basic', { theme: 'light' })
    const next = p.getByRole('button', { name: 'Next' }); const b = await next.boundingBox(); ok('next 48', Math.abs(b.height - 48) < .6); ok('off until answered', await next.getAttribute('aria-disabled') === 'true' && await next.evaluate((e) => getComputedStyle(e).opacity) === '0.4')
    await p.getByText('Just me').click(); await p.waitForTimeout(150); await p.screenshot({ path: S + '/s-q-picked.png' }); await p.waitForTimeout(1300); ok('goes on by itself', await p.getByText('What should there be time for?').count() > 0)
    await p.keyboard.press('2'); await p.waitForTimeout(400); await p.screenshot({ path: S + '/s-q-multi.png' }); ok('number chooses', await p.getByRole('checkbox').nth(1).getAttribute('aria-checked') === 'true')
    await p.keyboard.press('Enter'); await p.waitForTimeout(900); await p.screenshot({ path: S + '/s-q-scale.png' }); await p.getByRole('radio').nth(2).click(); await p.waitForTimeout(1400)
    await p.screenshot({ path: S + '/s-q-text.png' }); const skip = p.getByRole('button', { name: 'Skip' }); ok('skip bare 70', await skip.evaluate((e) => getComputedStyle(e).opacity) === '0.7'); await skip.click(); await p.waitForTimeout(1000)
    const row = p.getByRole('button', { name: /Who is coming/ }); await row.hover(); await p.waitForTimeout(250); await p.screenshot({ path: S + '/s-q-summary.png' }); ok('summary row', await row.getAttribute('data-glass-item') === '')
    await row.click(); await p.waitForTimeout(900); ok('goes back to it', await p.getByRole('radio').count() >= 4); await p.getByRole('button', { name: 'Back' }).click(); await p.waitForTimeout(900)
    const send = p.locator('[data-glass-host] button').last(); await send.click(); await p.waitForTimeout(300); await p.screenshot({ path: S + '/s-q-busy.png' }); ok('busy, not dimmed', await send.getAttribute('aria-busy') === 'true' && await send.evaluate((e) => getComputedStyle(e).opacity) === '1'); await p.waitForTimeout(1500); await p.screenshot({ path: S + '/s-q-done.png' }); await p.context().close()
    const r = await open('glass-questionnaire-single', { reduced: true, theme: 'dark' }); await r.getByText('24 and 25 April').click(); await r.waitForTimeout(600); await r.screenshot({ path: S + '/s-q-single.png' }); await r.getByRole('button', { name: 'Done' }).click(); await r.waitForTimeout(700); ok('sent', await r.getByText('Booked for the 24th').count() === 1); await r.context().close()
  })
  await doing('scroller', async () => {
    const p = await open('glass-message-scroller-basic', { theme: 'light' }); await p.locator('[data-slot=scroll-area-viewport]').hover(); await p.mouse.wheel(0, -260); await p.waitForTimeout(1200); await p.screenshot({ path: S + '/s-scroll-up.png' })
    const j = p.getByRole('button', { name: 'Go to the newest' }); ok('jump there', await j.count() === 1); await j.click(); await p.waitForTimeout(1200); ok('at the end', await p.locator('[data-slot=scroll-area-viewport]').evaluate((e) => e.scrollHeight - e.clientHeight - e.scrollTop < 3))
    await p.locator('textarea').fill('Hello'); await p.locator('textarea').press('Enter'); await p.waitForTimeout(3600); ok('answer came', await p.getByText('Did anybody ask about the dog?').count() > 0); await p.context().close()
    const d = await open('glass-marker-sticky', { theme: 'dark' }); await d.locator('[data-slot=scroll-area-viewport]').hover(); await d.mouse.wheel(0, 120); await d.waitForTimeout(700); await d.screenshot({ path: S + '/s-sticky.png' }); await d.context().close()
  })
}
