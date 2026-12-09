const O='/home/user/liquid-glass/.work/out/feedback/'
module.exports = async ({ open, ok }) => {
  const js = (l, f) => l.evaluate(f)
  await Promise.all([(async () => {
    const p = await open('glass-alert-basic')
    const list = p.locator('ul').first(), y0 = (await list.boundingBox()).y
    const act = p.getByRole('button', { name: 'Move to 9:55' }), x = p.getByRole('button', { name: 'Close' })
    ok('alert action 32 tall', (await act.boundingBox()).height === 32)
    ok('alert close 28 square', (await x.boundingBox()).width === 28 && (await x.boundingBox()).height === 28)
    ok('alert close bare 70%', await js(x, (e) => getComputedStyle(e).opacity) === '0.7')
    await act.hover(); await p.waitForTimeout(300); await p.locator('[data-stage]').screenshot({ path: O + 's-alert-hover.png' })
    await act.click(); await p.getByText('You are on the 9:55').waitFor()
    await p.getByRole('button', { name: 'Close' }).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(700)
    ok('alert closes by key', await p.getByText('You are on the 9:55').count() === 0)
    const y1 = (await list.boundingBox()).y; ok('list moved up', y1 < y0 - 60, `${y0} → ${y1}`)
    await p.context().close()
    const r = await open('glass-alert-basic', { reduced: true }); await r.getByRole('button', { name: 'Close' }).click(); await r.waitForTimeout(500); ok('alert closes, reduced', await r.getByText('Snow on').count() === 0); await r.context().close()
  })(), (async () => {
    const p = await open('glass-banner-messages')
    const b = p.getByRole('button', { name: 'Pause' }); await b.click(); ok('banner pause → play', await p.getByRole('button', { name: 'Play' }).count() === 1)
    ok('focus stays', await p.evaluate(() => document.activeElement?.getAttribute('aria-label')) === 'Play')
    await p.getByRole('button', { name: 'Close' }).click(); await p.waitForTimeout(700); ok('banner closes', await p.getByRole('region').count() === 0); await p.context().close()
    const q = await open('glass-banner-basic'); await q.getByRole('button', { name: 'Close' }).focus(); await q.keyboard.press('Enter'); await q.waitForTimeout(700)
    const again = q.getByRole('button', { name: 'Show the banner again' }); await again.click(); await q.waitForTimeout(700); ok('banner back', await q.getByRole('region').count() === 1); await q.context().close()
    const t = await open('glass-banner-tones'); const s = t.getByRole('button', { name: 'Status' }); await s.hover(); await t.waitForTimeout(300); ok('flat hover darker', /0\.2\)/.test(await js(s, (e) => getComputedStyle(e).backgroundColor)), await js(s, (e) => getComputedStyle(e).backgroundColor)); ok('flat close 100%', await js(t.getByRole('button', { name: 'Close' }).first(), (e) => getComputedStyle(e).opacity) === '1'); await t.context().close()
  })()])
  await Promise.all([(async () => {
    const p = await open('glass-collapsible-basic'), row = p.getByRole('button', { name: /420/ }), turn = () => js(row.locator('svg'), (e) => getComputedStyle(e).rotate)
    ok('open: chevron over', await turn() === '180deg', await turn())
    await row.hover(); await p.waitForTimeout(250); await p.locator('[data-stage]').screenshot({ path: O + 's-coll-hover.png' })
    await row.click(); await p.waitForTimeout(80); await p.locator('[data-stage]').screenshot({ path: O + 's-coll-mid.png' }); await p.waitForTimeout(500)
    ok('shut', await row.getAttribute('aria-expanded') === 'false' && await turn() !== '180deg'); await p.locator('[data-stage]').screenshot({ path: O + 's-coll-shut.png' })
    await row.focus(); await p.keyboard.press('Space'); await p.waitForTimeout(500); ok('open by key', await row.getAttribute('aria-expanded') === 'true'); await p.context().close()
    for (const reduced of [false, true]) { const q = await open('glass-collapsible-read-more', { reduced }), m = q.getByRole('button'); ok('one button', await m.count() === 1); const box = q.locator('#' + (await m.getAttribute('aria-controls')).replace(/([:«»_])/g, '\\$1')); const h0 = (await box.boundingBox()).height; await m.focus(); await q.keyboard.press('Enter'); await q.waitForTimeout(60); const hm = (await box.boundingBox()).height; await q.waitForTimeout(600); const h1 = (await box.boundingBox()).height
      ok(`read more grows, reduced ${reduced}`, h1 > h0 && (reduced ? hm === h1 : hm <= h1), `${h0} ${hm} ${h1}`); ok('label', /Show less/.test(await m.textContent()) && await m.getAttribute('aria-expanded') === 'true'); ok('focus kept', await js(m, (e) => e === document.activeElement)); await q.locator('[data-stage]').screenshot({ path: O + `s-read-${reduced}.png` }); await m.click(); await q.waitForTimeout(500); ok('puts away', (await box.boundingBox()).height === h0); await q.context().close() }
  })(), (async () => {
    const p = await open('glass-top-loading-bar-basic'); await p.waitForTimeout(2500); const bar = p.getByRole('progressbar'); ok('bar gone', await bar.count() === 0)
    const g = p.getByRole('button', { name: 'Guides' }); await g.click(); await p.waitForTimeout(900); ok('bar runs', await bar.count() === 1); await p.locator('[data-stage]').screenshot({ path: O + 's-bar.png' }); await p.waitForTimeout(3500); ok('page there, bar gone', await g.getAttribute('aria-current') === 'page' && await bar.count() === 0); await p.context().close()
    const k = await open('glass-top-loading-bar-known'); await k.getByRole('button').click(); await k.waitForTimeout(1500); ok('value told', +(await k.getByRole('progressbar').getAttribute('aria-valuenow')) > 0); await k.locator('[data-stage]').screenshot({ path: O + 's-known.png' }); await k.context().close()
    const e = await open('glass-empty-state-small'); await e.getByRole('button', { name: 'Show everybody' }).click(); await e.waitForTimeout(400); ok('everybody', await e.locator('li').count() === 4); await e.locator('[data-stage]').screenshot({ path: O + 's-people.png' }); await e.context().close()
    const s = await open('glass-skeleton-basic'); const pane = s.locator('[data-glass-panel]'), a = (await pane.boundingBox()).height; await s.waitForTimeout(3500); const b = (await pane.boundingBox()).height; ok('skeleton as tall as the card', a === b, `${a} ${b}`); await s.locator('[data-stage]').screenshot({ path: O + 's-skel.png' }); await s.context().close()
  })()])
  for (const theme of ['light', 'dark']) {
    const p = await open('zz-feedback-fixture', { theme, height: 900 })
    if (theme === 'light') {
      await p.locator('#off').click({ force: true }); ok('disabled does nothing', await p.locator('#n').textContent() === '0'); await p.locator('#solid').click(); ok('solid works', await p.locator('#n').textContent() === '1')
      ok('link has the look', (await p.locator('#link').boundingBox()).height === 32 && await p.locator('#link').evaluate((e) => e.tagName === 'A' && e.hasAttribute('data-glass-pick'))); await p.locator('#dis').click({ force: true }); ok('off row stays shut', await p.locator('#dis').getAttribute('aria-expanded') === 'false')
    }
    await p.getByRole('button', { name: 'Open it' }).click(); await p.waitForTimeout(1200); const d = p.getByRole('dialog')
    await p.screenshot({ path: O + `s-dialog-${theme}.png` })
    await d.getByRole('button', { name: 'Read more' }).click(); await d.getByRole('button', { name: 'Details' }).click(); await d.getByRole('button', { name: 'Close', exact: true }).click(); await p.waitForTimeout(700)
    ok('in a dialog: folds', await d.getByText('The bank turned').count() === 0 && await d.getByText('Three nights.').isVisible()); await p.screenshot({ path: O + `s-dialog2-${theme}.png` })
    await p.keyboard.press('Escape'); await p.waitForTimeout(600); ok('focus back to trigger', await p.evaluate(() => document.activeElement?.textContent) === 'Open it'); await p.context().close()
  }
}
