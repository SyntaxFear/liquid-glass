const D = __dirname
module.exports = async ({ open, ok }) => {
  if (process.env.PIC) { const [theme, width] = { 1: ['light', 390], 2: ['dark', 1100] }[process.env.PIC]
    const p = await open('talk/Talk', { theme, width, height: 1000, touch: width < 400, wait: 2500 }); const shot = (n) => p.screenshot({ path: `${D}/${n}-${theme}-${width}.png` })
    await p.locator('[data-glass-comment=b]').getByRole('button', { name: /^Reply/ }).click(); await p.waitForTimeout(1500); await shot('c1')
    await p.keyboard.press('Escape'); await p.getByRole('button', { name: 'Open the task' }).click(); await p.waitForTimeout(2200); await p.getByRole('dialog').getByRole('button', { name: /^More/ }).first().click(); await p.waitForTimeout(1500); await shot('c2'); return p.done() }
  for (const way of (process.env.WAY ?? 'mouse,finger,keys').split(',')) {
    const phone = way === 'finger', t = way + ': '
    const p = await open('talk/Talk', { nogl: true, width: phone ? 390 : 1100, height: 844, touch: phone, wait: 1300 })
    const act = async (l) => { if (way === 'keys') { await l.focus(); await p.keyboard.press('Enter') } else if (phone) await l.tap(); else await l.click() }
    const active = () => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.closest('[data-glass-comment]')?.dataset.glassComment ?? ''} ${a.getAttribute('aria-label') ?? a.textContent.slice(0, 20)}` })
    const T = p.locator('#talk'), c = (id) => T.locator(`[data-glass-comment="${id}"]`), rep = (id) => c(id).getByRole('button', { name: /^Reply/ })
    ok(t + 'no wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth) && await T.evaluate((e) => e.scrollWidth <= e.clientWidth + 1))
    // new, failing, again
    await p.evaluate(() => (window.fail = true)); const main = T.getByRole('textbox', { name: 'Write a comment' })
    await act(main).catch(() => {}); await main.fill('Hello all'); await act(T.getByRole('button', { name: 'Send' })); await p.waitForTimeout(250); ok(t + 'waits', await T.locator('[aria-busy=true]').count() > 0)
    await p.waitForTimeout(800); ok(t + 'failed, text kept', (await main.inputValue()) === 'Hello all' && await T.getByText('Could not send').isVisible())
    await p.evaluate(() => (window.fail = false)); await act(T.getByRole('button', { name: 'Send' })); await p.waitForTimeout(1100); ok(t + 'sent', (await main.inputValue()) === '' && await T.getByText('Hello all').isVisible(), await active())
    // reply: draft kept, failed while shut
    await act(rep('b')); await p.waitForTimeout(300); ok(t + 'reply has focus', /TEXTAREA b/.test(await active()), await active()); await p.keyboard.type('By the lake'); await act(rep('a')); await p.waitForTimeout(400)
    ok(t + 'other opens', /TEXTAREA a/.test(await active()), await active()); await p.keyboard.press('Escape'); await p.waitForTimeout(300); ok(t + 'escape back to Reply', /BUTTON a Reply/.test(await active()), await active())
    await act(rep('b')); await p.waitForTimeout(400); ok(t + 'draft there', (await c('b').getByRole('textbox').inputValue()) === 'By the lake')
    await p.evaluate(() => (window.fail = true)); await p.keyboard.press('Control+Enter'); await p.waitForTimeout(150); await act(rep('b')); await p.waitForTimeout(1000)
    ok(t + 'said where it was shut', await c('b').getByText('Could not send').isVisible()); await p.evaluate(() => (window.fail = false)); await act(rep('b')); await p.waitForTimeout(400); await p.keyboard.press('Control+Enter'); await p.waitForTimeout(1200)
    ok(t + 'reply stands', await T.getByText('By the lake', { exact: true }).isVisible() && /BUTTON b Reply/.test(await active()), await active())
    // fold, like
    const f = c('a').getByRole('button', { name: /replies/ }); const n = await f.innerText(); await act(f); await p.waitForTimeout(500); ok(t + 'folded', !(await c('b').isVisible().catch(() => false)), n); await act(f); await p.waitForTimeout(500)
    const h = c('a').getByRole('button', { name: /Like/ }); await act(h); await p.waitForTimeout(600); ok(t + 'liked', (await h.getAttribute('aria-pressed')) === 'true' && /5/.test(await h.innerText()), await h.innerText())
    // edit
    const more = (id) => c(id).getByRole('button', { name: /^More/ })
    await act(more('e')); await p.waitForTimeout(500); await act(p.getByRole('menuitem', { name: 'Edit' })); await p.waitForTimeout(600); ok(t + 'edit focus', /TEXTAREA e/.test(await active()), await active())
    await p.keyboard.type(' Bye.'); await act(c('e').getByRole('button', { name: 'Save' })); await p.waitForTimeout(1200); ok(t + 'edited', /Edited/.test(await c('e').innerText()) && /Bye\./.test(await c('e').textContent()), await active())
    // delete with confirm: no, then yes; with answers
    await act(more('e')); await p.waitForTimeout(500); await act(p.getByRole('menuitem', { name: 'Delete' })); await p.waitForTimeout(700); await act(p.getByRole('button', { name: 'Keep it' })); await p.waitForTimeout(700); ok(t + 'kept, focus back', (await c('e').count()) === 1, await active())
    await act(more('e')); await p.waitForTimeout(500); await act(p.getByRole('menuitem', { name: 'Delete' })); await p.waitForTimeout(700); await act(p.getByRole('button', { name: 'Delete it' })); await p.waitForTimeout(1400); ok(t + 'gone', (await c('e').count()) === 0); console.log('   ', t, 'focus after', await active())
    await act(more('c')); await p.waitForTimeout(500); await act(p.getByRole('menuitem', { name: 'Delete' })); await p.waitForTimeout(700); await act(p.getByRole('button', { name: 'Delete it' })); await p.waitForTimeout(1400); ok(t + 'place kept', await T.getByText('This comment was deleted.').isVisible() && await T.getByText('Deep answer.').isVisible(), await active())
    await act(more('f')); await p.waitForTimeout(500); await act(p.getByRole('menuitem', { name: 'Report' })); await p.waitForTimeout(500); ok(t + 'report', /report f/.test(await p.evaluate(() => window.log.join())), await active())
    // more: fails, again
    await p.evaluate(() => (window.fail = true)); const lm = T.getByRole('button', { name: 'More comments' }); await act(lm); await p.waitForTimeout(1200); ok(t + 'more failed, can again', (await T.getByRole('button').last().isVisible()), await T.getByRole('button').last().innerText()); await p.evaluate(() => (window.fail = false)); await act(T.getByRole('button').last()); await p.waitForTimeout(1400)
    ok(t + 'more', await T.getByText('Older words 3').isVisible(), await active())
    // second thread in the sheet
    await main.fill('page draft'); await act(p.getByRole('button', { name: 'Open the task' })); await p.waitForTimeout(900); const S = p.getByRole('dialog')
    await act(S.locator('[data-glass-comment=c]').getByRole('button', { name: /^Reply/ })); await p.waitForTimeout(400); await p.keyboard.type('In the sheet'); await p.keyboard.press('Escape'); await p.waitForTimeout(500); ok(t + 'Escape leaves the sheet', await S.isVisible(), await active())
    await act(S.locator('[data-glass-comment=c]').getByRole('button', { name: /^Reply/ })); await p.waitForTimeout(400); ok(t + 'its draft', (await S.locator('[data-glass-comment=c]').getByRole('textbox').inputValue()) === 'In the sheet'); await p.keyboard.press('Control+Enter'); await p.waitForTimeout(1200); ok(t + 'in the sheet only', await S.getByText('In the sheet').isVisible(), await active())
    await act(S.locator('[data-glass-comment=c]').getByRole('button', { name: /^More/ })); await p.waitForTimeout(500); await act(p.getByRole('menuitem', { name: 'Delete' })); await p.waitForTimeout(700); await act(p.getByRole('button', { name: 'Delete it' })); await p.waitForTimeout(1400); ok(t + 'sheet still open after confirm', await S.isVisible(), await active())
    ok(t + 'sheet not wider', await S.evaluate((e) => e.scrollWidth <= e.clientWidth + 1)); await p.keyboard.press('Escape'); await p.waitForTimeout(900); ok(t + 'page draft kept', (await main.inputValue()) === 'page draft', await active())
    await p.evaluate(() => { window.setClosed(true) }); await p.waitForTimeout(300); await p.evaluate(() => { window.setClosed(false) }); await p.waitForTimeout(300); console.log('   ', t, 'after closed and open again:', JSON.stringify(await main.inputValue()))
    await p.done()
  }
}
