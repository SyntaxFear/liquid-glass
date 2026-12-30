// change of mind in comments, icon taken away, words read while the data changes, a switch of workspace while writing
module.exports = async ({ open, ok, settle }) => {
  const p = await open('work/Work', { width: 1280, height: 900, nogl: true, wait: 1800 }), name = (x) => p.getByRole('button', { name: x }), log = (...a) => console.log('  ', ...a)
  const heard = () => p.locator('article').evaluateAll((l) => l.map((a) => a.innerText.replace(/\s+/g, ' ').replace(/(0 )?1 2 3 4 5 6 7 8 9( 0 1 2 3 4 5 6 7 8 9)?/g, '#').slice(0, 110)))
  // starts an answer, cancels, starts another, the text of the first
  await name(/^Reply/).first().click(); await p.keyboard.type('first try'); await p.keyboard.press('Escape'); await settle(p, 500); log('after escape: fields', await p.locator('textarea:visible').count(), 'focus', await p.evaluate(() => document.activeElement.innerText))
  await name(/^Reply/).first().click(); await settle(p, 400); log('again', await p.locator('textarea:visible').evaluateAll((l) => l.map((t) => t.value))); await name('Cancel').click(); await settle(p, 400)
  await name(/^Reply/).nth(1).click(); await settle(p, 300); await p.keyboard.type('to Kwame'); await p.keyboard.press('Control+Enter'); await settle(p, 200); log('sending', await p.locator('textarea:visible').evaluateAll((l) => l.map((t) => [t.value, t.readOnly, t.disabled]))); await settle(p, 1200); log(JSON.stringify(await heard()))
  // top field
  await p.locator('textarea').first().click(); await p.keyboard.type('Line one'); await p.keyboard.press('Shift+Enter'); await p.keyboard.type('Line two'); await name('Send').first().click(); await settle(p, 1200); log(JSON.stringify((await heard())[0]), 'field', JSON.stringify(await p.locator('textarea').first().inputValue()), 'focus', await p.evaluate(() => document.activeElement.tagName))
  // edit, cancel; delete all of mine
  await name(/^More/).first().click(); await settle(p, 500); await p.getByRole('menuitem', { name: 'Edit' }).click(); await settle(p, 400); await p.keyboard.type(' x'); await p.keyboard.press('Escape'); await settle(p, 400); log((await heard())[0], 'focus', await p.evaluate(() => document.activeElement.getAttribute('aria-label') ?? document.activeElement.innerText))
  for (let i = 0; i < 3; i++) { await name(/^More/).first().click(); await settle(p, 500); await p.getByRole('menuitem', { name: 'Delete' }).click(); await settle(p, 700) } log(JSON.stringify(await heard()), 'focus', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 90)))
  // likes: on, off, on
  const like = name(/^Like/).first(); for (let i = 0; i < 3; i++) { await like.click(); await settle(p, 500); log('like', await like.getAttribute('aria-pressed'), await like.getAttribute('aria-label') ?? await like.evaluate((b) => [...b.querySelectorAll('.sr-only,[aria-label]')].map((e) => e.getAttribute('aria-label') ?? e.textContent).join('/'))) }
  await name(/repl/).first().click(); await settle(p, 500); log('folded', (await heard()).length); 
  // icon away
  await name(/Icon of/).click(); await settle(p, 900); await name('Remove icon').click(); await settle(p, 900); log('icon', await name(/Icon of|icon/i).first().getAttribute('aria-label'), 'open', await p.getByRole('dialog').count()); if (await p.getByRole('dialog').count()) { await p.keyboard.press('Escape'); await settle(p, 500) }
  await name(/Icon of/).click(); await settle(p, 900); await p.keyboard.type('zzz'); await settle(p, 400); log('none', (await p.getByRole('dialog').innerText()).replace(/\n/g, ' ')); await p.keyboard.press('Escape'); await settle(p, 200); log('esc 1', await p.getByRole('dialog').count()); await p.keyboard.press('Escape'); await settle(p, 800)
  // reads a word with the keys, then other data
  const s = p.getByRole('slider').first(); if (await s.count()) { await s.focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); log('word', await s.getAttribute('aria-valuetext')); await name(/^Workspace/).click(); await settle(p, 700); await p.getByRole('menuitemradio', { name: /North/ }).click(); await settle(p, 2500); log('word', await s.getAttribute('aria-valuetext')); await s.focus(); await p.keyboard.press('Home'); log('word', await s.getAttribute('aria-valuetext')) } else log('no slider', await p.locator('[aria-label="What guests wrote"]').evaluate((e) => e.outerHTML.slice(0, 300)))
  await p.done()
}
