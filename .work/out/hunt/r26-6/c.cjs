// A cascader: a way kept by ids, of lists that are fetched, is shown by its names
module.exports = async ({ open, ok, settle }) => {
  const b = (p) => p.locator('main button').first(), flat = (s) => s.replace(/\s+/g, ' ')
  let p = await open('c/Kept', { nogl: true }); await settle(p, 800)
  ok('names, not ids', /Clients \/ Harbour Museum \/ Photos/.test(flat(await b(p).innerText())), flat(await b(p).innerText())); console.log('calls', await p.locator('#calls').innerText())
  await b(p).click(); await settle(p, 900); ok('lists', /Contracts/.test(await p.getByRole('dialog').innerText()), flat(await p.getByRole('dialog').innerText())); console.log('calls', await p.locator('#calls').innerText())
  await p.getByRole('option', { name: 'Contracts' }).click(); await settle(p, 300); await p.keyboard.press('Escape'); await settle(p, 400); ok('changed', /Contracts/.test(await b(p).innerText()) && await p.locator('#v').innerText() === '["f1","f12","f121"]', flat(await b(p).innerText())); await p.done()
  p = await open('c/Down', { nogl: true }); await settle(p, 800); console.log('down', flat(await b(p).innerText()), await p.locator('#calls').innerText()); await b(p).click(); await settle(p, 900); ok('says it failed', /Could not load/.test(await p.getByRole('dialog').innerText()), flat(await p.getByRole('dialog').innerText())); await p.done()
  p = await open('c/None', { nogl: true }); await settle(p, 500); ok('nothing asked', await p.locator('#calls').innerText() === '0'); await b(p).click(); await settle(p, 600); await p.getByRole('option', { name: 'Clients' }).click(); await settle(p, 700); ok('fetched once', await p.locator('#calls').innerText() === '1', await p.locator('#calls').innerText()); await p.done()
}
