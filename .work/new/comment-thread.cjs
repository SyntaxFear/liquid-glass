// Comment Thread: who answers whom, what is written is never lost, and the focus always has a place.
module.exports = async ({ open, ok, settle }) => {
  const said = (p, n) => p.evaluate((n) => JSON.stringify(window[n] ?? []), n)
  const one = (p, id) => p.locator(`[data-glass-comment="${id}"]`)
  const press = (p, id, name) => one(p, id).getByRole('button', { name, exact: false }).click()
  const area = (p, id) => (id ? one(p, id).locator('textarea') : p.locator('textarea').first())
  const at = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.closest('[data-glass-comment]')?.dataset.glassComment ?? ''}|${a.tagName}|${a.textContent.trim().slice(0, 12)}` })
  const seen = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-comment]')].filter((e) => e.checkVisibility() && !e.closest('[hidden]')).map((e) => e.dataset.glassComment).join())
  const x = (p, id) => one(p, id).evaluate((e) => Math.round(e.getBoundingClientRect().x))

  const parts = [
    async (p) => {
      p = await open('comment-thread/Basic', { nogl: true })
      ok('each after the one it answers', (await seen(p)) === 'a b,b,c,d,e,f,g,h', await seen(p))
      const xs = await Promise.all(['a b', 'b', 'c', 'd', 'e', 'f'].map((id) => x(p, id)))
      ok('two steps in and no more', xs[1] - xs[0] === 44 && xs[2] - xs[1] === 36 && xs[3] === xs[2] && xs[4] === xs[2] && xs[5] === xs[1], xs.join())
      ok('a deep one says to whom', (await one(p, 'd').innerText()).includes('to Yuki Ono') && (await one(p, 'e').innerText()).includes('to Priya Raman') && !(await one(p, 'c').innerText()).includes('to '))
      ok('named by who says it', (await p.getByRole('article', { name: 'Ana Beridze' }).count()) === 1); ok('lists in lists', (await p.locator('ul[role=list] ul[role=list] ul[role=list]').count()) === 1)
      ok('the name is a link where there is one', (await one(p, 'a b').getByRole('link', { name: 'Ana Beridze' }).getAttribute('href')) === '#ana'); ok('a line break is kept', (await one(p, 'a b').innerText()).includes('One\nTwo'))
      ok('the time as one says it, and for a machine', (await one(p, 'a b').locator('time').innerText()) === 'March 4, 2020' && (await one(p, 'a b').locator('time').getAttribute('datetime')) === '2020-03-04T10:20', await one(p, 'a b').locator('time').innerText())
      // Like
      const like = one(p, 'a b').getByRole('button', { name: 'Like' }); ok('liked is said', (await like.getAttribute('aria-pressed')) === 'true')
      await like.click(); await settle(p, 200); ok('and taken back', (await said(p, 'liked')) === '[["a b",false]]' && (await like.getAttribute('aria-pressed')) === 'false')
      // Fold
      const fold = one(p, 'a b').getByRole('button', { name: '5 replies' }); ok('its button counts all of them', (await fold.count()) === 1 && (await fold.getAttribute('aria-expanded')) === 'true')
      await fold.click(); await settle(p, 400); ok('folded away', (await seen(p)) === 'a b,g,h', await seen(p)); await fold.click(); await settle(p, 400); ok('and back', (await seen(p)) === 'a b,b,c,d,e,f,g,h')
      // Write one
      const send = p.getByRole('button', { name: 'Send' }).first(); ok('nothing to send: off', await send.isDisabled()); await area(p).click(); await p.keyboard.type('   '); ok('spaces are nothing', await send.isDisabled())
      await p.keyboard.type('Hello'); await p.keyboard.press('Enter'); await p.keyboard.type('there'); ok('Enter is a new line', (await said(p, 'sent')) === '[]'); await p.keyboard.press('Control+Enter'); await settle(p, 300)
      ok('Ctrl and Enter sends it, once, without the spaces', (await said(p, 'sent')) === '[["Hello\\nthere",null]]', await said(p, 'sent')); ok('empty again, the caret still in it', (await area(p).inputValue()) === '' && (await area(p).evaluate((e) => e === document.activeElement)))
      await p.keyboard.type('Two'); await send.click(); await settle(p, 300); ok('with the button too, and the caret goes back', (await area(p).evaluate((e) => e === document.activeElement)) && (await seen(p)).startsWith('new 2,new 1,'), await seen(p))
      await p.done()
    },
    async (p) => {
      p = await open('comment-thread/Basic', { nogl: true })
      // Answer
      await press(p, 'd', 'Reply'); await settle(p, 200); ok('the field stands under it, with the caret', (await at(p)).startsWith('d|TEXTAREA')); ok('it says whom it answers', (await area(p, 'd').getAttribute('aria-label')) === 'Reply: Priya Raman')
      await p.keyboard.type('Half'); await p.keyboard.press('Escape'); await settle(p, 200); ok('Escape: away, and the focus on Reply', (await at(p)) === 'd|BUTTON|Reply' && (await area(p, 'd').count()) === 0, await at(p))
      await press(p, 'd', 'Reply'); await settle(p, 200); ok('what was written is still there', (await area(p, 'd').inputValue()) === 'Half' && (await area(p, 'd').evaluate((e) => e.selectionStart)) === 4)
      await press(p, 'b', 'Reply'); await settle(p, 200); ok('one field at a time', (await area(p, 'd').count()) === 0 && (await area(p, 'b').inputValue()) === ''); await press(p, 'd', 'Reply'); await settle(p, 100); ok('and nothing is lost by it', (await area(p, 'd').inputValue()) === 'Half')
      await p.evaluate(() => (window.slow = 300)); await p.keyboard.type(' way'); await p.keyboard.press('Control+Enter'); await p.keyboard.press('Control+Enter'); await settle(p, 100)
      ok('on its way: it waits and is sent once', (await said(p, 'sent')) === '[["Half way","d"]]' && (await area(p, 'd').evaluate((e) => e.readOnly)) && (await one(p, 'd').locator('[aria-busy=true]').count()) > 0, await said(p, 'sent')); await settle(p, 500)
      ok('there: beside the one it answers', (await seen(p)) === 'a b,b,c,d,new 1,e,f,g,h' || (await seen(p)) === 'a b,b,c,d,e,new 1,f,g,h', await seen(p)); ok('the field is gone, the focus on Reply', (await at(p)) === 'd|BUTTON|Reply', await at(p))
      await press(p, 'd', 'Reply'); await settle(p, 100); ok('the next one begins empty', (await area(p, 'd').inputValue()) === ''); await p.keyboard.press('Escape')
      // Folded, answered, and somewhere else by the time it is there.
      await press(p, 'a b', 'replies'); await settle(p, 400); await press(p, 'a b', 'Reply'); await p.keyboard.type('Seen'); await p.keyboard.press('Control+Enter'); await settle(p, 800); ok('an answer under folded ones is seen', (await seen(p)).includes('new 2') && (await seen(p)).includes('f'), await seen(p))
      await press(p, 'b', 'Reply'); await p.keyboard.type('x'); await p.keyboard.press('Control+Enter'); await settle(p, 50); await press(p, 'g', 'Reply'); await p.keyboard.type('other'); await settle(p, 600); ok('sent while one writes elsewhere: that field stays', (await area(p, 'g').inputValue()) === 'other' && (await at(p)).startsWith('g|TEXTAREA'), await at(p))
      // It fails.
      await p.evaluate(() => { window.slow = 20; window.fails = true }); await p.keyboard.press('Control+Enter'); await settle(p, 300); ok('failed: said, and the text is still there', (await one(p, 'g').locator('[role=alert]').innerText()) === 'Could not send. Try again.' && (await area(p, 'g').inputValue()) === 'other' && !(await area(p, 'g').evaluate((e) => e.readOnly)))
      await p.keyboard.type('!'); await settle(p, 100); ok('the next letter takes the word away', (await one(p, 'g').locator('[role=alert]').innerText()) === ''); await p.evaluate(() => (window.fails = false)); await p.keyboard.press('Control+Enter'); await settle(p, 300); ok('and it can be sent', JSON.parse(await said(p, 'sent')).at(-1)[0] === 'other!')
      await p.evaluate(() => { window.slow = 300; window.fails = true }); await press(p, 'c', 'Reply'); await p.keyboard.type('lost?'); await p.keyboard.press('Control+Enter'); await settle(p, 50); await p.keyboard.press('Escape'); await settle(p, 50); ok('on its way it cannot be left', (await area(p, 'c').count()) === 1 && (await one(p, 'c').getByRole('button', { name: 'Cancel' }).isDisabled()))
      await press(p, 'c', 'Reply'); await settle(p, 100); ok('put away all the same', (await area(p, 'c').count()) === 0); await settle(p, 500); ok('it failed: that is said by its comment', (await one(p, 'c').locator('[role=alert]').innerText()) === 'Could not send. Try again.'); await press(p, 'c', 'Reply'); await settle(p, 100); ok('and in the field, with the text', (await area(p, 'c').inputValue()) === 'lost?' && (await one(p, 'c').locator('[role=alert]').innerText()) === 'Could not send. Try again.' && (await one(p, 'c').locator('[role=alert]').count()) === 1)
      await p.keyboard.press('Control+Enter'); await settle(p, 50); await press(p, 'b', 'Reply'); await settle(p, 600); ok('where another is open by now, that one stays, and it is said too', (await area(p, 'b').count()) === 1 && (await area(p, 'c').count()) === 0 && (await one(p, 'c').locator('[role=alert]').innerText()) !== '')
      await p.evaluate(() => { window.fails = false; window.slow = 1500 }); const sent = JSON.parse(await said(p, 'sent')).length; await press(p, 'c', 'Reply'); await p.keyboard.press('Control+Enter'); await settle(p, 50); await press(p, 'c', 'Reply'); await settle(p, 50); await press(p, 'c', 'Reply'); await settle(p, 50); await p.keyboard.press('Control+Enter'); await settle(p, 50); ok('opened again while on its way: it waits still, and is sent once', JSON.parse(await said(p, 'sent')).length === sent + 1 && (await area(p, 'c').evaluate((e) => e.readOnly))); await settle(p, 1700); ok('there: the field is shut', (await area(p, 'c').count()) === 0 && (await one(p, 'c').locator('[role=alert]').count()) === 0)
      await press(p, 'c', 'Reply'); await p.keyboard.type('gone'); await p.evaluate(() => window.set((all) => all.filter((c) => c.id !== 'c' && c.id !== 'd' && c.id !== 'e'))); await settle(p, 200); ok('somebody else takes away the one that is answered: the focus is on the next', /^(new \d|f)\|ARTICLE/.test(await at(p)), await at(p))
      await p.done()
      p = await open('comment-thread/Words', { nogl: true }); await area(p).click(); await p.keyboard.type('Ja'); await p.getByRole('button', { name: 'Senden' }).first().click(); await settle(p, 200); ok('one that throws at once is said too, in your words', await p.getByText('Nicht gesendet.').isVisible()); ok('a time that is none stands as it is', await p.getByText('irgendwann').isVisible()); await p.done()
    },
    async (p) => {
      p = await open('comment-thread/Basic', { nogl: true }); const item = (n) => p.getByRole('menuitem', { name: n })
      ok('a menu only on yours', (await p.getByRole('button', { name: /^More/ }).count()) === 3)
      await press(p, 'f', 'More'); await settle(p, 400); await item('Edit').click(); await settle(p, 400); ok('Edit: its words in a field, the caret after them', (await area(p, 'f').inputValue()) === 'Mine' && (await at(p)).startsWith('f|TEXTAREA') && (await area(p, 'f').evaluate((e) => e.selectionStart)) === 4, await at(p))
      await p.keyboard.type(' own'); await p.keyboard.press('Escape'); await settle(p, 200); ok('Escape: as it was, the focus on its menu', (await said(p, 'edited')) === '[]' && (await one(p, 'f').innerText()).includes('Mine') && (await at(p)).startsWith('f|BUTTON'), await at(p))
      await press(p, 'f', 'More'); await settle(p, 400); await item('Edit').click(); await settle(p, 400); ok('begun anew', (await area(p, 'f').inputValue()) === 'Mine'); await p.keyboard.press('Control+Enter'); await settle(p, 200); ok('nothing changed: nothing said', (await said(p, 'edited')) === '[]' && (await area(p, 'f').count()) === 0)
      await press(p, 'f', 'More'); await settle(p, 400); await item('Edit').click(); await settle(p, 300); await p.keyboard.type(' own'); await one(p, 'f').getByRole('button', { name: 'Save' }).click(); await settle(p, 300); ok('Save', (await said(p, 'edited')) === '[["f","Mine own"]]' && (await one(p, 'f').innerText()).includes('Edited'))
      await press(p, 'f', 'More'); await settle(p, 400); await item('Edit').click(); await settle(p, 300); await p.evaluate(() => window.set((all) => all.map((c) => (c.id === 'f' ? { ...c, removed: true } : c)))); await settle(p, 200); ok('deleted somewhere else while it is changed: no field stays', (await area(p, 'f').count()) === 0 && (await one(p, 'f').innerText()).includes('deleted')); await p.evaluate(() => window.set((all) => all.map((c) => (c.id === 'f' ? { ...c, removed: false } : c)))); await p.keyboard.press('Escape'); await settle(p, 200)
      await press(p, 'h', 'More'); await settle(p, 400); ok('what is no text cannot be edited here', (await item('Edit').count()) === 0 && (await item('Delete').count()) === 1); await p.keyboard.press('Escape'); await settle(p, 300)
      await press(p, 'g', 'More'); await settle(p, 400); await item('Delete').click(); await settle(p, 500); ok('Delete: gone, the focus on the next', (await said(p, 'removed')) === '[["g"]]' && (await at(p)).startsWith('h|ARTICLE'), await at(p))
      await press(p, 'h', 'More'); await settle(p, 400); await item('Delete').click(); await settle(p, 500); ok('the last one: the focus on the one before', (await at(p)).startsWith('f|ARTICLE'), await at(p)); await p.done()
      p = await open('comment-thread/Folded', { nogl: true }); ok('folded at first', (await seen(p)) === 'a b,g,h', await seen(p)); await press(p, 'a b', 'More'); await settle(p, 400); await item('Report').click(); await settle(p, 200); ok('your own in the menu of every one', (await said(p, 'menu')) === '[["a b"]]'); await p.done()
      p = await open('comment-thread/Flat0', { nogl: true }); const xs = await Promise.all(['a b', 'c', 'f'].map((id) => x(p, id))); ok('maxDepth 0: one flat list, each says to whom', new Set(xs).size === 1 && (await one(p, 'b').innerText()).includes('to Ana Beridze') && (await p.getByRole('button', { name: /^\d+ repl/ }).count()) === 0, xs.join()); await p.done()
      p = await open('comment-thread/Read', { nogl: true }); ok('deleted: neither its words nor its name, no menu; its answer stays', !(await one(p, 'x').innerText()).includes('Gone') && !(await one(p, 'x').innerText()).includes('Ana') && (await one(p, 'x').getByRole('button', { name: /More/ }).count()) === 0 && (await one(p, 'y').innerText()).includes('Still here')); ok('likes that are only read', (await one(p, 'y').getByRole('button').count()) === 0 && (await one(p, 'y').innerText()).includes('2'))
      const more = p.getByRole('button', { name: 'More comments' }); await more.focus(); await p.keyboard.press('Enter'); await settle(p, 50); ok('more: it waits', (await more.getAttribute('aria-busy')) === 'true'); await settle(p, 400); ok('no more: it goes, and the focus is on what it brought', (await more.count()) === 0 && (await at(p)).startsWith('z|ARTICLE'), await at(p)); await p.done()
      p = await open('comment-thread/Empty', { nogl: true }); ok('none: said, and no field without onSend', (await p.getByText('No comments yet.').isVisible()) && (await p.locator('textarea').count()) === 0); await p.done()
      p = await open('comment-thread/Basic', { nogl: true, in: 'Dialog' }); await press(p, 'b', 'Reply'); await settle(p, 200); await p.keyboard.press('Escape'); await settle(p, 300); ok('in a dialog Escape leaves the field alone', (await p.getByRole('dialog').isVisible()) && (await area(p, 'b').count()) === 0); await p.done()
      p = await open('comment-thread/Basic', { nogl: true, touch: true, width: 390 }); await one(p, 'b').getByRole('button', { name: 'Like' }).tap(); await one(p, 'b').getByRole('button', { name: /^Reply/ }).tap(); await settle(p, 200); ok('a finger', (await said(p, 'liked')) === '[["b",true]]' && (await area(p, 'b').count()) === 1); await p.done()
      p = await open('comment-thread/Long', { nogl: true }); ok('the longest names and words stay inside', await p.evaluate(() => { const r = document.querySelector('[data-slot=comment-thread]').getBoundingClientRect(); return [...document.querySelectorAll('[data-slot=comment-thread] *')].every((e) => e.closest('svg,.sr-only,[aria-hidden]') || e.getBoundingClientRect().right <= r.right + 11) })); await p.done()
    },
  ]
  await Promise.all(parts.map((f) => f()))
}
