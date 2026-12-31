const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const S = JSON.stringify
  let p = await open('a1/Sign', { nogl: true })
  const st = () => p.evaluate(() => ({ b: [...document.querySelectorAll('#g button,#g a')].map((b) => [b.ariaBusy, b.ariaDisabled, b.disabled ?? null]), al: document.querySelector('#g [role=alert]').textContent, s: [...document.querySelectorAll('#g [role=status]')].map((x) => x.textContent), told: window.told, h: location.hash }))
  await p.evaluate(() => { window.how = () => new Promise((r, j) => { window.r = r; window.j = j }) })
  await p.getByText('Continue with a passkey').click(); await settle(p, 200); console.log(S(await st()))
  await p.click('#lnk', { force: true }); ok('link waits', !(await st()).h)
  await p.evaluate(() => window.j(new Error('x'))); await settle(p, 300); console.log(S(await st()))
  await p.evaluate(() => window.set({ errorLabel: (e) => null })).catch(() => {})
  await p.evaluate(() => window.set({ errorLabel: null })); await p.getByText('Continue with email').click(); await p.evaluate(() => window.j(new Error('x'))); await settle(p, 200); let a = await st(); ok('errorLabel null: nothing', a.al === '', S(a)); console.log(S(a))
  await p.evaluate(() => window.set({ errorLabel: 'E1', error: 'given' })); await settle(p, 100); ok('error', (await st()).al === 'given')
  await p.evaluate(() => window.set({ error: null, disabled: true })); await settle(p, 100); console.log(S(await st())); await p.click('#offl', { force: true }); await p.click('#lnk', { force: true }); ok('disabled link', !(await st()).h)
  await p.evaluate(() => window.set({ disabled: false, last: null, label: 'L', size: 'md', layout: 'row' })); await p.click('#lnk'); a = await st(); ok('link goes, not told', a.h === '#work' && !a.told.includes('work'), S(a)); ok('last gone', !(await p.textContent('#g')).includes('Last used'))
  await p.done()
  p = await open('a1/Weather', { nogl: true }); console.log(await p.evaluate(() => window.el.getAttribute('data-x') + window.el.id + '|' + window.el.textContent)); console.log(await p.locator('#wx').ariaSnapshot())
  await p.evaluate(() => window.set({ temperature: 12.6, high: 20, hour12: true, locale: 'en-GB', night: false })); await settle(p, 700); console.log(await p.locator('#wx').innerText()); await p.evaluate(() => window.set({ hour12: undefined, locale: undefined, hours: [], days: undefined, note: 0, high: undefined, low: undefined })); await settle(p, 300); console.log(S(await p.locator('#wx').innerText())); await p.done()
  const wide = { width: 1280, height: 1100 }, ph = { width: 390, height: 1500, touch: true }
  for (const [n, o] of [['lw', { ...wide }], ['dp', { ...ph, theme: 'dark' }]]) for (const s of ['SignDemos', 'SignVar', 'WeatherDemos', 'WeatherVar']) { p = await open('a1/' + s, { ...o, wait: 2500 }); await p.screenshot({ path: `${D}/pic-${s}-${n}.png` }); ok(s + n + ' no wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done() }
}
