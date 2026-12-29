module.exports = async ({ open, ok, settle }) => {
  const says = (p) => p.evaluate(() => (window.said ?? []).splice(0).join())
  const B = (p, n) => p.getByRole('button', { name: n, exact: true })
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return a?.getAttribute('aria-label') || a?.textContent?.slice(0, 40) || a?.tagName })
  const D = '[role=dialog]'
  let p = await open('a/Share', { nogl: true })
  await B(p, 'Share').dblclick(); await settle(p, 800); ok('ss dbl on trigger stays open', (await p.locator(D + '[data-open]').count()) === 1)
  await B(p, 'Ana Beridze').dblclick(); await settle(p, 800); let s = await says(p); ok('ss dbl on a target runs once', s === 'Ana Beridze', s)
  if (!(await p.locator(D + '[data-open]').count())) { await B(p, 'Share').click(); await settle(p, 700) }
  await B(p, 'Fast').dblclick(); await settle(p, 800); s = await says(p); ok('ss dbl on a promise', s === 'fast', s)
  if (!(await p.locator(D + '[data-open]').count())) { await B(p, 'Share').click(); await settle(p, 700) }
  await B(p, 'Invite').click(); await settle(p, 1100); ok('invite dialog is there', await p.getByRole('dialog', { name: 'Invite' }).isVisible(), await foc(p)); ok('focus in it', await p.evaluate(() => !!document.activeElement.closest('[role=dialog]')), await foc(p))
  await p.getByLabel('Mail address').fill('x'); await B(p, 'Done').click(); await settle(p, 700); ok('closed; page works', await p.locator(D).count() === 0 && await p.evaluate(() => !document.querySelector('[inert]')), await foc(p)); await p.done()
  p = await open('a/FromMenu', { nogl: true }); await p.context().grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {})
  for (const n of ['One', 'Two']) { await B(p, 'More ' + n).click(); await settle(p, 500); await p.getByRole('menuitem', { name: 'Share' }).click(); await settle(p, 1000); ok('sheet of ' + n, await p.getByRole('dialog', { name: n }).count() === 1); await p.keyboard.press('Escape'); await settle(p, 900); ok('focus back ' + n, (await foc(p)) === 'More ' + n, await foc(p)) } await p.done()
  p = await open('a/Look', { nogl: true })
  await B(p, 'b.txt').dblclick(); await settle(p, 900); ok('ql dbl stays open', (await p.locator(D + '[data-open]').count()) === 1, await says(p))
  ok('shows b', /words of b/.test(await p.locator(D).textContent()))
  await B(p, 'Delete').click(); await settle(p, 400); ok('then c', /words of c/.test(await p.locator(D).textContent()), await says(p)); ok('focus kept', (await foc(p)) === 'Delete', await foc(p))
  await B(p, 'More').click(); await settle(p, 500); await p.keyboard.press('ArrowDown'); await p.getByRole('menuitem', { name: 'Rename' }).click(); await settle(p, 500); ok('menu in it', /ren/.test(await says(p)) && (await p.locator(D + '[data-open]').count()) >= 1)
  await B(p, 'More').click(); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 500); ok('escape shuts only the menu', await p.getByRole('dialog', { name: /c.txt/ }).count() === 1)
  await p.keyboard.press('ArrowRight'); await settle(p, 300); ok('arrow from action', /words of d/.test(await p.locator(D).textContent()))
  await B(p, 'Delete').click(); await settle(p, 300); ok('last goes to the one before', /words of c/.test(await p.locator(D).textContent())); await B(p, 'Delete').click(); await settle(p, 300); await B(p, 'Delete').click(); await settle(p, 900); ok('closed with the last', await p.locator(D).count() === 0 && await p.evaluate(() => !document.querySelector('[inert]') && getComputedStyle(document.documentElement).overflow !== 'hidden'), await p.evaluate(() => document.documentElement.outerHTML.slice(0, 200))); await p.done()
  p = await open('a/LookHeld', { nogl: true }); await p.getByRole('button', { name: /c\.txt/ }).click(); await settle(p, 900); ok('held: shows c', /words of c/.test(await p.locator(D).textContent()), await says(p)); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await settle(p, 700); ok('held late: two arrows', /words of e/.test(await p.locator(D).textContent()), await says(p) + (await p.locator(D).textContent()).slice(0, 60)); await p.keyboard.press('Escape'); await settle(p, 700); await p.done()
  p = await open('a/Lock', { nogl: true }); const L = '[data-glass-lock]'
  const unlock = async () => { await p.locator(L + ' [role=slider]').focus(); await p.keyboard.press('End'); await settle(p, 1200) }
  await p.getByLabel('Name').fill('abc'); await p.evaluate(() => lock()); await settle(p, 600); ok('focus on lock', await p.evaluate(() => !!document.activeElement.closest('[data-glass-lock]')), await foc(p)); await p.keyboard.type('zz'); await p.keyboard.press('Escape'); await unlock(); ok('back in the field', (await foc(p)) === 'Name', await foc(p)); ok('nothing typed', await p.getByLabel('Name').inputValue() === 'abc')
  await B(p, 'Edit').click(); await settle(p, 600); await p.getByLabel('Inner').fill('q'); await p.evaluate(() => lock()); await settle(p, 700)
  ok('lock over dialog on top', await p.evaluate(() => !!document.elementFromPoint(500, 380).closest('[data-glass-lock]')), await foc(p)); ok('focus in lock over dialog', await p.evaluate(() => !!document.activeElement.closest('[data-glass-lock]')), await foc(p)); await p.keyboard.press('Escape'); await settle(p, 300); await unlock(); ok('dialog still there, focus in it', await p.getByRole('dialog', { name: 'Edit' }).count() === 1 && (await foc(p)) === 'Inner', await foc(p)); await B(p, 'Done').click(); await settle(p, 500)
  await B(p, 'Menu').click(); await settle(p, 500); await p.evaluate(() => lock()); await settle(p, 700); ok('lock over a menu on top', await p.evaluate(() => !!document.activeElement.closest('[data-glass-lock]') && [...document.querySelectorAll('[role=menu]')].every((m) => { const r = m.getBoundingClientRect(); return !m.contains(document.elementFromPoint(r.x + 20, r.y + 20)) })), await foc(p)); await unlock(); ok('page is free', await p.evaluate(() => !document.querySelector('[inert]')), await foc(p)); await p.done()
  p = await open('a/Spots', { nogl: true })
  await B(p, 'Sail').click(); await settle(p, 500); await B(p, 'Mast').click(); await settle(p, 600); ok('second opens with one press', await p.getByRole('dialog', { name: 'Mast' }).count() === 1 && await p.getByRole('dialog', { name: 'Sail' }).count() === 0, await foc(p)); await p.getByLabel('Note').fill('a'); await p.keyboard.press('Enter'); ok('sent', /sent/.test(await says(p)))
  await B(p, 'Next room').click(); await settle(p, 500); ok('next with one press', /next/.test(await says(p))); await B(p, 'Sail').dblclick(); await settle(p, 600); ok('hs dbl stays open', await p.getByRole('dialog', { name: 'Sail' }).count() === 1); await p.done()
}
