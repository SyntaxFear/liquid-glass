const S = require('./lib.cjs')
module.exports = async (x) => { const { open, ok, settle } = x, T = !!process.env.T, tag = 'w1' + (T ? 't' : ''), L = S(x, tag), { step } = L
  const p = await open('wind/App', { nogl: true, ...(T ? { width: 390, height: 844, touch: true } : { width: 1280, height: 800 }), wait: 300 }); const k = p.keyboard
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), act = (l) => T ? l.tap() : l.click(), dlg = p.getByRole('dialog')
  const go = async (n) => { if (T) { await act(b('Toggle sidebar').first()); await settle(p, 500); await act(dlg.getByRole('button', { name: n })); await settle(p, 300) } else await act(p.getByRole('navigation').getByRole('button', { name: n })) }
  const hb = (n, i = 0) => p.getByRole('button', { name: n }).nth(i)
  try { await step(p, 'first', 100); await step(p, 'list', 1000)
    await S.hold(p, hb('Hold to stop', 0), 500, T); await step(p, 'let go early', 500)
    await S.hold(p, hb('Hold to stop', 1), 1500, T); await step(p, 'n2 pending', 100); await step(p, 'n2 failed', 900)
    await S.hold(p, hb(/Hold to stop|No answer/, 1), 1500, T); await step(p, 'n2 again', 1000); await act(b('Undo')); await step(p, 'undone', 900)
    await act(b(/North 2/).first()); await step(p, 'look', 800); await act(dlg.getByRole('button', { name: 'Close' })); await settle(p, 500)
    await S.hold(p, hb(/Hold to stop/, 1), 1500, T); await step(p, 'stop after undo', 1400); await act(b('Start', { exact: true })); await step(p, 'start', 600)
    const r = p.getByRole('slider', { name: 'Marks of North 1' }); await r.scrollIntoViewIfNeeded(); let q = await r.boundingBox(); if (T) await p.touchscreen.tap(q.x + q.width / 2, q.y + 60); else await p.mouse.move(q.x + q.width / 2, q.y + 50, { steps: 4 }); await step(p, 'spoke', 700)
    await act(p.getByRole('radio', { name: 'Week' })); await step(p, 'week', 800)
    const f = p.getByRole('slider', { name: 'From an alarm to a repair' }); await f.focus(); await k.press('End'); await step(p, 'funnel end', 600); await k.press('ArrowLeft'); await step(p, 'null step', 500); await act(p.getByRole('radio', { name: 'Year' })); await step(p, 'year', 700)
    await go('Crew'); await step(p, 'crew', 900); await act(p.getByRole('treeitem', { name: /Jonas/ })); await step(p, 'jonas', 700); await S.hold(p, b('Hold to hand over'), 1500, T); await step(p, 'handing', 100); await step(p, 'handed', 1200); await act(p.getByRole('treeitem', { name: /Ana/ })); await step(p, 'ana', 1300); 
  } catch (e) { ok('ran', false, e.message.slice(0, 400)); await step(p, 'broken', 100).catch(() => 0) } L.sheet(T ? 11 : 5, T ? 250 : 560); await p.done() }
