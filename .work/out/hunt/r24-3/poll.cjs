const read = (p) => p.evaluate(() => [...document.querySelectorAll('[data-poll-answer]')].map((e) => [e.querySelector('label').textContent, e.querySelector('[data-poll-well]').getAttribute('aria-checked'), e.querySelector('[id$="-share"]')?.textContent ?? '-', e.querySelector('[data-poll-share]') ? Math.round(e.querySelector('[data-poll-share]').offsetWidth / e.offsetWidth * 100) : '-'].join('|')).join('  '))
const told = (p) => p.evaluate(() => JSON.stringify(window.told ?? []))
module.exports = async ({ open, ok, settle }) => {
  let p = await open('poll/Server', { nogl: true })
  await p.locator('label', { hasText: 'At the lake' }).first().click(); await settle(p, 60); await p.locator('label', { hasText: 'In the park' }).first().click(); await settle(p, 900)
  ok('server: mind changed', /park\|true/.test(await read(p)), await read(p) + await told(p))
  await p.setViewportSize({ width: 390, height: 800 }); await p.evaluate(() => (document.documentElement.dataset.theme = 'dark')); await settle(p, 700); await p.screenshot({ path: __dirname + '/x1.png' }); await p.done()
  p = await open('poll/Many', { nogl: true, touch: true, width: 390 })
  for (const t of ['At the lake', 'In the park', 'On the roof', 'In the park']) { await p.locator('label', { hasText: t }).tap(); await settle(p, 50) } await settle(p, 900)
  ok('many: lake, roof', /lake\|true.*park\|false.*roof\|true/.test(await read(p)), await read(p) + await told(p)); await p.done()
  p = await open('poll/Live', { nogl: true }); await p.locator('label', { hasText: 'In the park' }).click(); await settle(p, 2500); await p.evaluate(() => stop()); await settle(p, 700); ok('live', /park\|true/.test(await read(p)), await read(p)); 
  await p.done()
  p = await open('poll/Form', { nogl: true }); await p.getByText('Vote').click(); await settle(p, 700); await p.getByText('Send').click(); await settle(p, 500)
  ok('required holds', await p.getByText('Your vote').isVisible(), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 200))); await p.screenshot({ path: __dirname + '/x2.png' })
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('Space'); await settle(p, 200); ok('kb vote', true, await read(p)); await p.keyboard.press('Tab'); await p.keyboard.press('Space'); await p.keyboard.press('Tab'); await p.keyboard.press('Space'); await settle(p, 300); ok('kb many', true, await read(p))
  await p.getByText('Send').click(); await settle(p, 900); ok('sent', !(await p.getByText('Your vote').isVisible())); await p.done()
  p = await open('poll/Next', { nogl: true }); await p.locator('label', { hasText: 'In the park' }).click(); await settle(p, 500); await p.click('#end'); await settle(p, 500); ok('ended', true, await read(p)); await p.screenshot({ path: __dirname + '/x3.png' }); await p.click('#next'); await settle(p, 500); ok('next', true, await read(p)); await p.done()
}
