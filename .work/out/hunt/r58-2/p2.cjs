const S = require('./lib.cjs')
module.exports = async (x) => { const { open, ok, settle } = x, T = !!process.env.T, tag = 'p2' + (T ? 't' : ''), L = S(x, tag), { step } = L
  const p = await open('pots/App', { nogl: true, ...(T ? { width: 390, height: 844, touch: true } : { width: 1280, height: 800 }), wait: 1800 }); const k = p.keyboard
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), act = (l) => T ? l.tap() : l.click(), dlg = p.getByRole('dialog')
  const c = p.getByRole('region', { name: 'Comments' }), rep = c.getByRole('button', { name: /^Reply/ })
  try { await rep.nth(1).scrollIntoViewIfNeeded(); await act(rep.nth(1)); await step(p, 'reply open', 500); await k.type('With which radio?'); await k.press('Escape'); await step(p, 'esc', 400); await act(rep.nth(1)); await settle(p, 400); await step(p, 'again', 100); await k.press('Control+Enter'); await step(p, 'answered', 1200); await act(c.getByRole('button', { name: /^Like/ }).last()); await step(p, 'liked', 500)
    await p.evaluate(() => scrollTo(0, 0)); await act(b('Glaze your own')); await step(p, 'desk', 700); await act(b('Order it')); await step(p, 'early', 700); await p.getByLabel('What is it called?').fill('Sea jug')
    const g = p.locator('main [data-slot=color-picker] button').first(); await act(g); await step(p, 'picker', 800); await act(dlg.getByRole('button', { name: 'Plum' })); await step(p, 'plum', 400)
    const sl = dlg.getByRole('slider').first(); const bb = await sl.boundingBox(); const A = [bb.x + bb.width / 2, bb.y + bb.height / 2], B = [A[0] + 90, A[1]]; if (T) await S.swipe(p, A, B, 10); else { await p.mouse.move(...A); await p.mouse.down(); await p.mouse.move(...B, { steps: 8 }); await p.mouse.up() } await step(p, 'dragged', 400)
    await act(dlg.getByRole('button', { name: /add/i })); await step(p, 'added', 400); await k.press('Escape'); await step(p, 'closed', 600)
    const q = p.getByRole('combobox', { name: 'Where it goes' }); await act(q); await settle(p, 400); await k.type('ant', { delay: 40 }); await step(p, 'ant', 400); await act(p.getByRole('option', { name: /Antarctica/ })); await step(p, 'antarctica', 500); await act(b('Order it')); await step(p, 'refused', 1200)
    await act(q); await k.press('Control+a'); await k.type('uk', { delay: 40 }); await settle(p, 300); await k.press('Enter'); await settle(p, 300); await act(b(/Order it/)); await step(p, 'full', 1300); await act(b(/Order it/)); await step(p, 'ordered', 1400)
    await act(b('Mix it larger')); await step(p, 'sheet', 900); const s2 = dlg.getByRole('slider').last(); await act(dlg.getByRole('button', { name: 'Shore' })); await step(p, 'shore', 400); await k.press('Escape'); await step(p, 'sheet shut', 700)
    await act(b('Start anew')); await step(p, 'reset', 700)
    await S.hold(p, b('Hold to call off'), 1500, T); await step(p, 'off', 700)
    await p.evaluate(() => scrollTo(0, 99999)); await settle(p, 300); if (T) { await act(b('Yours')); await step(p, 'yours', 600) } const sh = p.getByRole('combobox', { name: 'Ship to' }); await act(sh); await step(p, 'ship to', 600); await act(p.getByRole('option', { name: /France/ })); await step(p, 'france', 500)
    if (T) await act(b('Studio')), await settle(p, 500); await act(p.locator('footer').getByRole('link', { name: 'Pots' })); await step(p, 'pots', 1500)
  } catch (e) { ok('ran', false, e.message.slice(0, 400)); await step(p, 'broken', 100).catch(() => 0) } L.sheet(T ? 13 : 6, T ? 220 : 480); await p.done() }
