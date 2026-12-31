const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  let p = await open('b/Ends', { nogl: true, wait: 2500 })
  const g = (f, a) => p.evaluate(f, a)
  const set = async (o, t = 900) => { await g((o) => window.set(o), o); await settle(p, t) }
  const z = () => g(() => +document.querySelector('[role=region]').style.getPropertyValue('--glass-pdf-zoom'))
  ok('loaded', await g(() => window.load?.length >= 1 && window.load.at(-1).numPages > 1), await g(() => window.load?.length))
  console.log('outline', J(await g(async () => (await window.load.at(-1).getOutline())?.length ?? null)), 'start zoom', await z())
  await set({ minZoom: 0.5, maxZoom: 1.25 }); console.log('capped', await z())
  await p.getByRole('region', { name: 'The guide' }).focus(); for (let i = 0; i < 3; i++) { await p.keyboard.press('-'); await settle(p, 500) } console.log('min', await z(), J(await g(() => window.zoom)))
  for (let i = 0; i < 6; i++) { await p.keyboard.press('+'); await settle(p, 400) } console.log('max', await z(), J(await g(() => window.zoom)))
  console.log(await p.getByRole('toolbar').ariaSnapshot()); await p.getByRole('button', { name: 'Zoom: 125%' }).click(); await settle(p, 500); console.log(J(await p.locator('[role=option],[role=menuitemradio],[role=menuitem]').allInnerTexts())); await p.keyboard.press('Escape'); await settle(p, 400)
  await set({ minZoom: 2, maxZoom: 3 }); console.log('min later over', await z())
  await set({ minZoom: undefined, maxZoom: undefined, zoom: 0.5 }); console.log('zoom .5', await z()); await set({ zoom: 'page' }); console.log('page', await z())
  await set({ controls: false }, 1200); console.log('no bar page', await z(), await p.getByRole('toolbar').count())
  await p.getByRole('region', { name: 'The guide' }).focus(); await p.keyboard.press('Control+f'); await settle(p, 400); await p.keyboard.type('harbour'); await settle(p, 900); console.log(await p.getByRole('status').allInnerTexts()); await p.keyboard.press('Escape')
  await set({ page: 3, controls: true }); console.log('page 3', await p.getByRole('textbox', { name: 'Page' }).inputValue())
  await set({ page: 99 }); console.log('page 99', await p.getByRole('textbox', { name: 'Page' }).inputValue(), J(await g(() => window.page)))
  await set({ page: 2, locale: 'ar-EG', labels: { bar: 'Leiste', previous: 'Zurück', next: 'Weiter', page: 'Seite', zoom: 'Größe', fitWidth: 'Breite', fitPage: 'Ganze Seite', find: 'Suchen' } }); await g(() => document.querySelector('[role=region]')); console.log((await p.locator('#v').ariaSnapshot()).split('\n').slice(0, 5).join('\n'), (await p.getByRole('toolbar').ariaSnapshot()))
  await g(() => window.set({ labels: { ...{}, empty: 'Nichts' }, src: null })); await settle(p, 500); console.log('null:', (await p.locator('#v').innerText()))
  await set({ src: '/nope.pdf', labels: { error: 'Geht nicht', retry: 'Nochmal' } }, 2000); console.log('err:', (await p.locator('#v').innerText()), await g(() => window.error?.length))
  await set({ src: '/guide.pdf', page: undefined, locale: undefined, labels: undefined }, 2500); console.log('back', await p.getByRole('textbox', { name: 'Page' }).inputValue())
  await p.done()
  p = await open('b/File', { nogl: true }); await p.setInputFiles('input', '/home/user/liquid-glass/public/guide.pdf'); await settle(p, 2500); ok('file', await p.locator('[data-sheet] canvas').count() > 0); await p.done()
  p = await open('b/Acts', { nogl: true, wait: 2500 }); console.log(await p.getByRole('toolbar').ariaSnapshot()); await p.getByRole('button', { name: /more/i }).click(); await settle(p, 500); console.log(J(await p.getByRole('menuitem').allInnerTexts())); await p.getByRole('menuitem', { name: 'Mail' }).click(); ok('mail', await g(() => window.mail?.length === 1)); await p.done()
  for (const [w, th] of [[1280, 'dark'], [390, 'light']]) { p = await open('b/Demos', { width: w, height: 1250, theme: th, wait: 3500 }); await p.screenshot({ path: `${__dirname}/pic-${w}.png` }); ok('width ' + w, await g(() => document.documentElement.scrollWidth <= innerWidth)); await p.done() }
}
