// Activity Feed: what is told as one, on which day, and that what arrives moves nothing.
module.exports = async ({ open, ok, settle }) => {
  const rows = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-activity]')].map((e) => e.dataset.glassActivity).join())
  const row = (p, id) => p.locator(`[data-glass-activity="${id}"]`)
  const text = (p, id) => row(p, id).locator('p').first().innerText()
  const at = (p) => p.evaluate(() => `${document.activeElement.dataset.glassActivity ?? ''}|${document.activeElement.tagName}`)
  const days = (p) => p.locator('[data-slot=activity-feed] > ul > li > p').allInnerTexts()
  const parts = [
    async (p) => {
      p = await open('activity-feed/Basic', { nogl: true })
      ok('five entries told as one, two as another', (await rows(p)) === 'a b,f,h,i,j', await rows(p))
      ok('each of them once, two by name and a number', (await text(p, 'a b')).startsWith('Ana, Kwame, and 2 others liked Plan'), await text(p, 'a b')); ok('by the hour of the newest', (await text(p, 'a b')).replace(/\s/g, ' ').endsWith('3:00 PM'))
      ok('days, a day alone too, what has no time with the one before', JSON.stringify(await days(p)) === '["March 4, 2020","March 2, 2020"]', JSON.stringify(await days(p)))
      ok('a day alone says no hour; what is no time stands as it is', (await text(p, 'i')) === 'Lena did it' && (await text(p, 'j')).includes('once'), await text(p, 'i'))
      ok('one unread in it: a dot, and said', (await row(p, 'a b').innerText()).includes('New') && !(await row(p, 'f').innerText()).includes('New')); ok('the sentence of the newest', (await text(p, 'f')).startsWith('Jonas and Mina did it') && (await row(p, 'f').innerText()).includes('Words under it'))
      ok('named by its sentence, also with a space in the id', (await p.getByRole('article', { name: /^Ana, Kwame, and 2 others liked Plan/ }).count()) === 1); ok('the list has the name of its day', (await p.getByRole('list', { name: 'March 4, 2020' }).count()) === 1)
      const more = p.getByRole('button', { name: '2 others' }); await more.focus(); await p.keyboard.press('Enter'); await settle(p, 400); ok('unfolded: everybody, each with the hour', (await more.getAttribute('aria-expanded')) === 'true' && (await row(p, 'a b').locator('ul li').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim()).join('/') === 'A Ana 3:00 PM/K Kwame 2:00 PM/Y Yuki 12:00 PM/P Priya 11:00 AM', (await row(p, 'a b').locator('ul li').allInnerTexts()).join('/'))
      await p.evaluate(() => window.set((all) => [window.one('new', 'Omar', { group: 'like', time: '2020-03-04T16:00' }), ...all])); await settle(p, 200); ok('one more of the same on top: still unfolded, the focus where it was', (await text(p, 'new')).startsWith('Omar, Ana, and 3 others') && (await p.locator('[aria-expanded=true]').count()) === 1 && (await at(p)) === '|BUTTON', await text(p, 'new'))
      await p.evaluate(() => window.set((all) => { const i = all.findIndex((x) => x.id === 'f'); return [...all.slice(0, i), window.one('old', 'Vera', { group: 'like', time: '2020-03-04T10:30' }), ...all.slice(i)] })); await settle(p, 200); ok('and one more at the end of it', (await text(p, 'new')).startsWith('Omar, Ana, and 4 others') && (await p.locator('[aria-expanded=true]').count()) === 1 && (await at(p)) === '|BUTTON'); await p.evaluate(() => window.set((all) => { const i = all.findIndex((x) => x.id === 'c'); return [...all.slice(0, i), window.one('cut', 'Zed'), ...all.slice(i)] })); await settle(p, 200); ok('cut in two by another: two entries', (await rows(p)).startsWith('new,cut,c,f'), await rows(p)); await p.evaluate(() => window.set((all) => all.filter((x) => x.id !== 'cut'))); await settle(p, 200)
      await p.getByRole('button', { name: '4 others' }).focus(); await p.keyboard.press('Enter'); await settle(p, 400); ok('and folded', (await row(p, 'new').locator('ul li:visible').count()) === 0)
      await p.locator('[data-glass-activity=new] time').first().hover(); await settle(p, 900); ok('the whole date in a tooltip', /Wednesday, March 4, 2020/.test(await p.locator('body').innerText())); await p.done()
    },
    async (p) => {
      p = await open('activity-feed/Hold', { nogl: true }); const y = () => row(p, 'h').evaluate((e) => e.getBoundingClientRect().y); const before = await y()
      const put = (...ids) => p.evaluate((ids) => window.set((all) => [...ids.map((id) => window.one(id, `New ${id}`, { time: '2020-03-05T10:00' })), ...all]), ids)
      ok('nothing new: no button', (await p.getByRole('button', { name: /new/ }).count()) === 0); await put('n1'); await put('n3', 'n2'); await settle(p, 200)
      const fresh = p.getByRole('button', { name: '3 new' }); ok('what arrives waits, and is counted', (await fresh.count()) === 1 && (await rows(p)) === 'a b,f,h,i,j', await rows(p)); ok('and moves nothing', (await y()) === before); ok('it is announced', (await p.locator('[role=status]').innerText()).includes('3 new'))
      await fresh.click(); await settle(p, 300); ok('there, and the focus on the newest', (await rows(p)) === 'n3,n2,n1,a b,f,h,i,j' && (await at(p)) === 'n3|ARTICLE' && (await fresh.count()) === 0, `${await rows(p)} ${await at(p)}`)
      await p.evaluate(() => window.set((all) => all.slice(1))); await settle(p, 100); ok('the newest is taken away: nothing is new by that', (await rows(p)).startsWith('n2,n1') && (await p.getByRole('button', { name: /new/ }).count()) === 0)
      await put('n4'); await settle(p, 100); ok('one more', (await p.getByRole('button', { name: '1 new' }).count()) === 1); await p.evaluate(() => window.set((all) => all.filter((x) => x.id !== 'n4'))); await settle(p, 100); ok('taken back before it was seen: no button', (await p.getByRole('button', { name: /new/ }).count()) === 0)
      await p.evaluate(() => window.set([window.one('z', 'Zoe')])); await settle(p, 100); ok('another list altogether: there at once', (await rows(p)) === 'z'); await p.done()
      p = await open('activity-feed/Empty', { nogl: true }); ok('nothing: said', await p.getByText('Nothing has happened yet.').isVisible()); await p.evaluate(() => window.set([window.one('z', 'Zoe')])); await settle(p, 100); ok('the first one is there at once', (await rows(p)) === 'z'); await p.evaluate(() => window.set((all) => [window.one('y', 'Yan'), ...all])); await settle(p, 100); ok('and the next one waits', (await rows(p)) === 'z' && (await p.getByRole('button', { name: '1 new' }).count()) === 1); await p.done()
      p = await open('activity-feed/More', { nogl: true }); const more = p.getByRole('button', { name: 'Load more' }); await more.focus(); await p.keyboard.press('Enter'); await settle(p, 500); ok('more under it: not new, and the focus on the first of it', (await rows(p)) === 'a b,f,h,i,j' && (await at(p)) === 'h|ARTICLE' && (await p.getByRole('button', { name: /new/ }).count()) === 0, `${await rows(p)} ${await at(p)}`); await p.done()
    },
    async (p) => {
      p = await open('activity-feed/Flat', { nogl: true }); ok('no days: the whole time', (await days(p)).length === 0 && (await text(p, 'f')).includes('March 4, 2020')); await p.done()
      p = await open('activity-feed/Nobody', { nogl: true }); ok('nobody did it', (await text(p, 'x')).startsWith('The door opened')); await p.done()
      p = await open('activity-feed/Three', { nogl: true }); ok('three by name, one a link', (await text(p, 'x')).startsWith('Ana, Bo, and Cy did it') && (await p.getByRole('link', { name: 'Ana' }).count()) === 1 && (await p.getByRole('button').count()) === 0); await p.done()
      p = await open('activity-feed/German', { nogl: true }); ok('another language', (await text(p, 'a b')).startsWith('Ana, Kwame und 2 weitere') && (await days(p))[0] === '4. März 2020', `${await text(p, 'a b')} ${await days(p)}`); await p.done()
      p = await open('activity-feed/Mixed', { nogl: true }); ok('out of order: a day comes twice', (await days(p)).join() === 'March 4, 2020,January 1, 2020,March 4, 2020'); await p.done()
      p = await open('activity-feed/Basic', { nogl: true }); await p.evaluate(() => window.set((all) => all.slice(6))); await settle(p, 100); ok('a sentence that goes another way', (await text(p, 'g')) === 'Moved 1 times by Mina.', await text(p, 'g')); await p.done()
      p = await open('activity-feed/Long', { nogl: true }); ok('the longest words stay inside', await p.evaluate(() => { const r = document.querySelector('[data-slot=activity-feed]').getBoundingClientRect(); return [...document.querySelectorAll('[data-slot=activity-feed] *')].every((e) => e.closest('.sr-only') || e.getBoundingClientRect().right <= r.right + 1) })); await p.done()
      p = await open('activity-feed/Basic', { nogl: true, touch: true, width: 390 }); await p.getByRole('button', { name: '2 others' }).tap(); await settle(p, 400); ok('a finger', (await p.locator('[aria-expanded=true]').count()) === 1); await p.done()
    },
  ]
  await Promise.all(parts.map((f) => f()))
}
