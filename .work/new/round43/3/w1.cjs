module.exports = async ({ open, ok, settle }) => { const p = await open('w1/Clock', { nogl: true })
  const t = () => p.evaluate(() => [...document.querySelectorAll('#w li')].map((l) => l.innerText.replace(/\s+/g, ' ')).join(' | '))
  const set = async (o) => { await p.evaluate((o) => window.set(o), o); await settle(p, 500); console.log(JSON.stringify(o), await t()) }
  console.log(await t()); console.log(await p.locator('#w').ariaSnapshot(), await p.locator('#w').getAttribute('data-k'))
  for (const o of [{ hour12: true }, { hour12: false }, { seconds: true }, { home: 'Asia/Kolkata', sameLabel: 'gleich', locale: 'de' }, { home: 'Bad/Zone' }, { at: 'rubbish' }, { at: 1792141200000 }, { at: undefined, home: undefined, locale: undefined, hour12: undefined }]) await set(o)
  await p.evaluate(() => window.set({ at: undefined })); const a = await t(); await settle(p, 1300); ok('seconds go on', (await t()) !== a)
  await set({ at: '2026-03-20T12:00Z', home: 'Europe/London', seconds: false }); await set({ at: '2026-11-05T12:00Z' })
  await set({ rm: true, removeLabel: 'Weg', moreLabel: 'Mehr' }); await p.getByRole('button', { name: /Mehr.*Mumbai/ }).first().click(); await settle(p, 400); console.log(await p.getByRole('menu').ariaSnapshot()); await p.getByRole('menuitem').click(); await settle(p, 700); console.log(await p.evaluate(() => window.log), await t())
  await set({ none: true, emptyLabel: 'Leer' }); await p.done() }
