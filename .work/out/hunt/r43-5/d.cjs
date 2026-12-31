const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  let p = await open('d/Ends', { nogl: true })
  const g = (f, a) => p.evaluate(f, a), set = async (o, t = 600) => { await g((o) => window.set(o), o); await settle(p, t) }, txt = async () => (await p.locator('#v').innerText()).replace(/\s*\n\s*/g, ' / ')
  console.log(await txt()); await p.getByRole('link', { name: /Kai/ }).click(); await p.getByRole('button', { name: 'Reply' }).click(); console.log(J(await g(() => [window.sel, window.act, location.hash, window.items.length, window.items[0][0].map((i) => +!!i.read).join('')])))
  for (const o of [{ maxVisible: 0 }, { maxVisible: 1 }, { maxVisible: 99 }, { title: 'News', locale: 'de' }, { defaultItems: [], empty: 'Nix' }, { defaultItems: [] }, { items: undefined, defaultItems: undefined }, { labels: { clear: 'Leeren', isUnread: 'Neu', options: 'Mehr', empty: 'Leer' } }]) { await set(o); console.log(J(o), await txt()) }
  await set({ maxVisible: 1 }); await p.getByRole('button', { name: '3 more' }).click(); await settle(p, 500); console.log('open', await txt()); await p.getByRole('button', { name: 'Clear Mail' }).click(); await settle(p, 600); console.log('cleared', await txt()); await p.getByRole('button', { name: 'Clear', exact: true }).first().click(); await settle(p, 600); console.log('all', await txt())
  await p.done()
  p = await open('d/Bell', { nogl: true })
  for (const o of [{}, { size: 'sm', align: 'start' }, { size: 'lg', variant: 'plain', align: 'center', label: 'Neues', title: 'N' }, { readOnClose: false, defaultOpen: true }, { tempo: 0.5, surface: 'clear' }]) {
    await set(o); if (!o.defaultOpen) await p.locator('#b').click(); await settle(p, 900); const r = await g(() => { const a = document.querySelector('#b').getBoundingClientRect(), d = document.querySelector('[role=dialog]')?.getBoundingClientRect(); return [document.querySelector('#b').getAttribute('aria-label'), a.width, d && [d.left, d.right, d.top, d.bottom].map(Math.round), document.querySelector('[role=dialog]')?.getAttribute('aria-label')] })
    await g(() => { window.items = undefined }); await p.keyboard.press('Escape'); await settle(p, 600); console.log(J(o), J(r), 'after', await p.locator('#b').getAttribute('aria-label'), await g(() => window.items?.length), J(await g(() => window.opened?.at?.(-1)?.[0])))
  }
  await p.done()
  p = await open('d/Hook', { nogl: true }); await g(() => { window.toast('Saved'); window.own({ title: 'A' }); window.own({ title: 'No' }); window.own({ title: 'B' }) }); await settle(p, 500); console.log(J(await g(() => [window.a.map((i) => i.title), window.b.map((i) => i.title)])))
  await g(() => window.setA((n) => [...n, { id: 's', title: 'Server', group: 'S' }])); await settle(p, 300); console.log(J(await g(() => window.a.map((i) => i.title)))); console.log(await p.getByRole('button', { name: /Notifications/ }).getAttribute('aria-label')); await p.getByRole('button', { name: /Notifications/ }).click(); await settle(p, 700); await p.keyboard.press('Escape'); await settle(p, 700); console.log(J(await g(() => [window.a.map((i) => i.read), window.toast.toasts?.().length]))); await p.done()
  for (const [w, th] of [[1280, 'light'], [390, 'dark']]) { p = await open('d/Pics', { width: w, height: w > 500 ? 1200 : 2300, theme: th, wait: 3500 }); await p.screenshot({ path: `${__dirname}/pic-${w}.png` }); ok('width ' + w, await g(() => document.documentElement.scrollWidth <= innerWidth), await g(() => document.documentElement.scrollWidth)); await p.done() }
}
