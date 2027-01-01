const S = require('./lib.cjs')
module.exports = async (x) => { const { open, ok, settle } = x, T = !!process.env.T, tag = 'p1' + (T ? 't' : ''), L = S(x, tag), { step } = L
  const p = await open('pots/App', { nogl: true, ...(T ? { width: 390, height: 844, touch: true } : { width: 1280, height: 800 }), wait: 300 }); const k = p.keyboard
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), act = (l) => T ? l.tap() : l.click(), dlg = p.getByRole('dialog')
  const vis = async () => p.evaluate(() => { const r = document.querySelector('[style*=glass-scroll-progress]'); return r && getComputedStyle(r).getPropertyValue('--glass-scroll-progress') })
  try { await step(p, 'first', 1600)
    await act(b('Like Salt jar')); await step(p, '1000', 900); await act(b('Like Bowl')); await step(p, 'bowl at once', 250); await step(p, 'bowl back', 900); await act(b('Like Tall vase')); await settle(p, 200)
    await act(p.locator('[aria-haspopup=listbox]').first()); await settle(p, 400); await act(p.getByRole('option', { name: 'Most liked' })); await step(p, 'sorted', 600)
    await p.locator('#letter').evaluate((e) => e.scrollIntoView()); await step(p, 'letter', 500); console.log('line', await vis())
    await p.locator('#letter').evaluate((e) => scrollBy(0, e.getBoundingClientRect().height - innerHeight * .9)); await step(p, 'nearly read', 700); console.log('line', await vis())
    const f = p.getByRole('textbox').first(); await f.scrollIntoViewIfNeeded(); await act(f); await k.type('My jar broke, can I glue it?'); await step(p, 'typed', 200); await act(b('Send', { exact: true })); await step(p, 'failed', 1000); await act(b('Send', { exact: true })); await step(p, 'sent', 1100)
    await act(b('Reply').nth(1)); await step(p, 'reply open', 500); await k.type('With which radio?'); await k.press('Escape'); await step(p, 'esc', 400); await act(b('Reply').nth(1)); await settle(p, 400); await step(p, 'again', 100); await k.press('Control+Enter'); await step(p, 'answered', 1200)
    const more = p.getByRole('button', { name: /more|options/i }); console.log(await more.count(), await p.getByRole('region', { name: 'Comments' }).getByRole('button').evaluateAll(a => a.map(e => e.getAttribute('aria-label') || e.innerText)))
    await act(more.last()); await step(p, 'menu', 500); await act(p.getByRole('menuitem', { name: 'Edit' })); await step(p, 'edit', 600); await k.type('!'); await act(b('Save')); await step(p, 'edited', 900); await act(more.last()); await settle(p, 400); await act(p.getByRole('menuitem', { name: 'Delete' })); await step(p, 'ask', 800); await act(p.getByRole('alertdialog').getByRole('button', { name: 'Cancel' })); await step(p, 'kept', 700); await act(more.last()); await settle(p, 400); await act(p.getByRole('menuitem', { name: 'Delete' })); await settle(p, 700); await act(p.getByRole('alertdialog').getByRole('button', { name: 'Delete' })); await step(p, 'deleted', 900)
    await p.evaluate(() => scrollTo(0, 99999)); await step(p, 'foot', 800)
    if (T) { await act(b('Studio')); await step(p, 'studio', 600); await act(p.getByRole('link', { name: 'Letter' }).last()); await step(p, 'to letter', 1200); await p.evaluate(() => scrollTo(0, 99999)) }
  } catch (e) { ok('ran', false, e.message.slice(0, 400)); await step(p, 'broken', 100).catch(() => 0) } L.sheet(T ? 13 : 6, T ? 220 : 480); await p.done() }
