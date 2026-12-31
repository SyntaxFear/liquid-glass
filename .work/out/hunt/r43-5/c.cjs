const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  let p = await open('c/Ends', { nogl: true })
  const g = (f, a) => p.evaluate(f, a), set = async (o, t = 700) => { await g((o) => window.set(o), o); await settle(p, t) }
  console.log(await p.getByRole('tree').ariaSnapshot())
  await p.getByRole('treeitem', { name: 'Kim' }).last().locator('[data-card]').click(); await p.locator('[data-card=k1]').click(); await p.locator('[data-card=ana] ').getByText('Owner').click(); await settle(p, 500); console.log(J(await g(() => window.value)))
  await p.locator('[data-card=mateo] [class*=-bottom-5]').click(); await settle(p, 600); console.log('fold', J(await g(() => window.exp)), await p.locator('[data-card=mateo]').innerText(), await p.locator('[data-card=k2]').isVisible())
  await p.locator('[data-card=ana]').press('ArrowDown').catch(() => {}); 
  await set({ locale: 'ar-EG' }); console.log('loc', await p.locator('[data-card=mateo]').innerText())
  await set({ disabled: true }); await p.locator('[data-card=lena]').click({ force: true }); await p.locator('[data-card=zoe] [class*=-bottom-5]').click({ force: true }); await settle(p, 400); console.log('disabled', J(await g(() => [window.value, window.exp])))
  await set({ items: [] }); console.log('empty', await p.locator('#v').innerText()); await set({ items: [], empty: 'Leer' }); console.log(await p.locator('#v').innerText()); await set({ items: [], empty: null }); console.log('null', J(await p.locator('#v').innerText()))
  await set({ value: 'nobody' }); console.log('unknown', await p.locator('[aria-selected=true]').count()); await set({ value: 'k1' }); console.log('off one chosen', await p.locator('[aria-selected=true]').count()); await set({ defaultExpanded: [] , expanded: [] }); console.log('none exp', await p.locator('[data-card]:visible').count())
  await p.done()
  p = await open('c/Held', { nogl: true }); const out = () => p.locator('output').innerText()
  console.log(await out()); await p.getByText('open', { exact: true }).click(); await settle(p, 700); ok('open', await p.locator('[data-card=k2]').isVisible()); await p.locator('[data-card=ana] [class*=-bottom-5]').click(); await settle(p, 600); console.log(await out()); await p.getByText('none', { exact: true }).click(); await settle(p, 400); console.log(await out(), await p.locator('[aria-selected=true]').count()); await p.done()
  for (const [w, th] of [[1280, 'light'], [390, 'dark']]) { p = await open('c/Demos', { width: w, height: w > 500 ? 1300 : 1900, theme: th, wait: 4000 }); await p.screenshot({ path: `${__dirname}/pic-${w}.png` }); ok('width ' + w, await g(() => document.documentElement.scrollWidth <= innerWidth)); await p.done() }
}
