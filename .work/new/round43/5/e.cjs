const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  let p = await open('e/Ends', { nogl: true })
  const g = (f, a) => p.evaluate(f, a), set = async (o, t = 300) => { await g((o) => window.set(o), o); await settle(p, t) }, k = async (...names) => { for (const n of names) { await p.locator('#k').getByRole('button', { name: n, exact: true }).click(); await settle(p, 40) } }
  const v = (l) => p.getByLabel(l, { exact: true }).evaluate((e) => e.value ?? e.innerText)
  ok('ref, rest', await g(() => window.box.current?.id === 'k' && window.box.current.dataset.x === '1'))
  await p.getByLabel('A', { exact: true }).focus(); await k('Shift', 'Q', 'w', '123', '1', 'More signs', '€', 'ABC', 'space', 'Delete').catch((e) => console.log(e.message.slice(0, 300))); console.log('A', J(await v('A')))
  await p.getByLabel('A', { exact: true }).focus(); for (let i = 0; i < 14; i++) await k('a'); ok('maxLength', (await v('A')).length === 12, await v('A'))
  await set({ extra: ['@', '.com'] }); await p.getByLabel('B', { exact: true }).focus(); await k('m', '@', 'x', '.com'); console.log('B', J(await v('B'))); await k('return'); console.log('sent', await g(() => window.sent))
  await p.getByLabel('N', { exact: true }).focus(); await k('123', '1', '.', '5', 'ABC'); console.log('N', await v('N'))
  await p.getByLabel('T', { exact: true }).focus(); await k('a', 'return', 'b'); console.log('T', J(await v('T'))); await p.getByLabel('E', { exact: true }).focus(); await k('a', 'return', 'b'); console.log('E', J(await v('E')))
  await set({ useTarget: true }); await p.getByLabel('T', { exact: true }).focus(); await k('z'); console.log('target', J([await v('T'), await v('B')])); await set({})
  await p.getByLabel('A', { exact: true }).fill(''); await k('Shift', 'Shift'); console.log('caps', await p.locator('#k [aria-pressed=true]').getAttribute('aria-label')); await k('A', 'B'); await k('Caps lock'); await k('c'); console.log(await v('A'))
  for (const o of [{ layout: 'azerty' }, { layout: 'qwertz' }, { layout: { rows: ['ქწერტყუიოპ', 'ასდფგჰჯკლ', 'ზხცვბნმ'], shifted: ['ქჭეღთყუიოპ', 'აშდფგჰჟკლ', 'ძხჩვბნმ'] } }, { layout: { rows: ['iı', 'ab', 'cd', 'ef'] }, locale: 'tr' }, { extra: ['a', 'b', 'c', 'd', 'e', 'f', 'g'] }, { extra: ['.co.uk', 'www.'] }, { labels: { keyboard: 'Tastatur', shift: 'Umschalt', capsLock: 'Fest', delete: 'Löschen', space: 'Leer', enter: 'Senden', more: 'Mehr' } }, { size: 'sm' }, { size: 'lg' }, { className: 'h-80 w-96' }, { disabled: true }]) {
    await set(o); const b = p.locator('#k button'); const t = await b.allInnerTexts(); await g(() => document.querySelectorAll('#k button').forEach(() => 0)); const sh = p.locator('#k [aria-pressed]'); let up = ''
    if (!o.disabled) { await sh.click(); up = (await b.allInnerTexts()).join('|'); await settle(p, 400); await sh.click() }
    console.log(J(o).slice(0, 80), t.join('|'), '\n   up', up, J(await g(() => { const r = document.querySelector('#k').getBoundingClientRect(), b = document.querySelector('#k button').getBoundingClientRect(); return [document.querySelector('#k').getAttribute('aria-label'), r.width, r.height, b.height, document.querySelectorAll('#k button:disabled').length] })))
  }
  await set({ listen: true }); await p.getByLabel('A', { exact: true }).focus(); await p.keyboard.down('g'); await settle(p, 100); console.log('down', await g(() => [...document.querySelectorAll('#k button')].filter((b) => b.matches('[data-down],[data-held],[data-pressed]')).map((b) => b.outerHTML.slice(0, 0) + b.innerText).join())); await p.keyboard.up('g'); await p.done()
  p = await open('e/Usage', { width: 390, height: 700, touch: true, nogl: true }); await p.getByLabel('Name').tap(); await p.getByRole('button', { name: 'h', exact: true }).tap(); await settle(p, 200); ok('usage', await p.getByLabel('Name').inputValue() === 'h'); console.log(J(await g(() => { const r = document.querySelector('[role=group]').getBoundingClientRect(); return [r.left, r.right, r.bottom] }))); await p.done()
  for (const [w, th] of [[1280, 'dark'], [390, 'light']]) { p = await open('e/Demos', { width: w, height: 1900, theme: th, wait: 3500, timeout: 40000 }); await p.screenshot({ path: `${__dirname}/pic-${w}.png` }); ok('width ' + w, await g(() => document.documentElement.scrollWidth <= innerWidth), await g(() => document.documentElement.scrollWidth)); await p.done() }
}
