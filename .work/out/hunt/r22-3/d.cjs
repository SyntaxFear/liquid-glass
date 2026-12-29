module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider]', val = (p, n = 0) => p.locator(S).nth(n).getAttribute('aria-valuetext'), o = { nogl: true, wait: 700 }
  const text = (p) => p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '))
  const hit = async (p, n) => { await p.locator('[data-poll-answer]').nth(n).click({ position: { x: 90, y: 20 } }); await settle(p, 200) }
  let p = await open('d/Votes', o); await hit(p, 1); await hit(p, 2); await hit(p, 3); console.log('voted', await text(p)); await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 900); console.log('sent', await text(p))
  await p.getByText('reset').click(); await settle(p, 300); console.log('reset', await text(p)); await hit(p, 0); await p.evaluate(() => window.options([{ value: 'b', label: 'B', votes: 7 }, { value: 'c', label: 'C', votes: 1 }])); await settle(p, 400); console.log('other answers', await text(p)); await p.done()
  p = await open('d/Late', o); await hit(p, 1); const l1 = await text(p); await settle(p, 900); console.log('late', l1, '→', await text(p)); await hit(p, 0); await hit(p, 1); await settle(p, 900); console.log(await text(p)); await p.done()
  p = await open('d/Synced', { ...o, height: 1300 }); let b = await p.locator(S).nth(0).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 100); await settle(p, 300); console.log(await val(p, 0), '|', await val(p, 1), '|', await val(p, 2)); b = await p.locator(S).nth(1).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 20); await settle(p, 300); console.log(await val(p, 0), '|', await val(p, 1), '|', await val(p, 2)); await p.screenshot({ path: '.work/out/hunt/r22-3/synced.png' }); await p.done()
  p = await open('d/Rate', { ...o, width: 500, height: 300 }); await p.screenshot({ path: '.work/out/hunt/r22-3/rate.png' }); await p.done()
}
