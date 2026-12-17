module.exports = async ({ open }) => {
  let h = await open('app', { gl: true, touch: true, theme: 'dark', notch: true, pg: 'home' }); let p = h.p; await h.wait(1500)
  await p.evaluate(() => document.querySelector('#filt').scrollIntoView({ block: 'center' })); await h.wait(2500); await h.shot('j0')
  await p.evaluate(() => [...document.querySelectorAll('#numbers svg')].at(-1).scrollIntoView({ block: 'center' })); for (const [k, t] of [[1, 1500], [2, 3000], [3, 5000]]) { await h.wait(t); await h.shot('j' + k) }
  await p.evaluate(() => scrollBy(0, 160)); await h.wait(2500); await h.shot('j4'); await h.close()
  h = await open('app', { gl: true, touch: true, theme: 'dark', notch: true, pg: 'me' }); p = h.p; await h.wait(1500)
  const q = p.getByText('Can I take my pictures'); await q.evaluate((e) => e.scrollIntoView({ block: 'center' })); await h.wait(1500); await h.tap(q); await h.wait(3000); await h.shot('j5'); console.log(await p.evaluate(() => [...document.querySelectorAll('#faq [aria-expanded]')].map((e) => e.getAttribute('aria-expanded')) + ''))
  await p.evaluate(() => scrollTo(0, 0)); await h.wait(1500); await h.tap(p.getByText('Your birthday')); for (let i = 0; i < 5; i++) { await h.wait(2500); console.log('reel', await p.evaluate(() => [...document.querySelectorAll('[role=dialog] input, [role=dialog] [role=spinbutton]')].map((e) => e.value ?? e.getAttribute('aria-valuetext')) + '')) } await h.shot('j6'); await h.close() }
