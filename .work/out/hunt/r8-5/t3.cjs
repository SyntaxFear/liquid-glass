// Stop, fail, again, edit, switch, several at once.
module.exports = async ({ page, ok }) => {
  const phone = !!process.env.PHONE; const p = await page({ phone })
  const ta = () => p.locator('textarea[placeholder="Ask anything"]'); const press = (x) => phone ? x.tap() : x.click()
  const send = async (t) => { await press(ta()); await p.keyboard.type(t); if (phone) await press(p.getByRole('button', { name: 'Send', exact: true })); else await p.keyboard.press('Enter') }
  const st = () => p.evaluate(() => ({ gap: Math.round(gap()), away: away(), top: Math.round(b().scrollTop), n: document.querySelectorAll('[data-glass-message]').length, last: [...document.querySelectorAll('[data-glass-message-body]')].at(-1)?.textContent.length }))
  const unseen = () => p.evaluate(() => { let n = 0; for (const r of CSS.highlights.get('glass-fresh-0') ?? []) n += r.toString().trim().length; return n })
  const fresh = async (o = {}, next = {}) => { await p.evaluate(([o, n]) => { for (const r of Object.values(A.runs.current)) r.stop(); window.next = n; mount({ how: 'md', ...o }) }, [o, { rate: 500, burst: 40, ...next }]); await p.waitForTimeout(600) }
  const follow = async (name, ms = 1200) => { const a = await st(); await p.waitForTimeout(ms); const z = await st(); ok(`${name} ::`, z.gap < 140 && !z.away, JSON.stringify([a, z])) }
  await fresh(); await send('One'); await p.waitForTimeout(1500); await press(p.getByRole('button', { name: 'Stop' })); await p.waitForTimeout(500); let a = await st(); ok('stopped: at the end ::', a.gap < 2 && !a.away, JSON.stringify(a))
  ok('stopped: the focus ::', true, await p.evaluate(() => document.activeElement.outerHTML.slice(0, 90)))
  await send('Two'); await p.waitForTimeout(900); await follow('sent again after Stop')
  await fresh({}, { fail: 900 }); await send('One'); await p.waitForTimeout(3500); a = await st(); ok('failed half way: at the end, said ::', a.gap < 2 && await p.locator('[data-failed]').isVisible(), JSON.stringify(a))
  await p.evaluate(() => { window.next = { rate: 500, burst: 40 } }); await p.getByRole('button', { name: 'Try again' }).last().click(); await p.waitForTimeout(900); await follow('Try again on the last')
  // again and edit in the middle
  await fresh({ n: 14 }); await p.evaluate(() => b().scrollBy(0, -500)); await p.waitForTimeout(400); await p.getByRole('button', { name: 'Try again' }).nth(3).click(); await p.waitForTimeout(1800); a = await st(); await p.waitForTimeout(1500); ok('Try again in the middle ::', true, JSON.stringify([a, await st()])); await p.screenshot({ path: `t3-again${phone ? '-phone' : ''}.png` })
  await fresh({ n: 14 }); await p.evaluate(() => b().scrollBy(0, -500)); await p.waitForTimeout(400)
  const mine = p.locator('[data-glass-message=me]').nth(4); await mine.scrollIntoViewIfNeeded(); await press(mine.locator('[data-glass-message-bubble]')); await p.waitForTimeout(300); await press(mine.getByRole('button', { name: 'Edit' })); await p.waitForTimeout(200); await p.screenshot({ path: `t3-edit${phone ? '-phone' : ''}.png` }); await p.keyboard.type(' changed'); await p.keyboard.press('Enter'); await p.waitForTimeout(1800); a = await st(); await p.waitForTimeout(1500); ok('edited in the middle ::', true, JSON.stringify([a, await st()]))
  // switch while it is written
  await fresh(); await send('One'); await p.waitForTimeout(2500); await p.locator('[data-chat=two]').click(); await p.waitForTimeout(700); a = await st(); ok('another conversation: at its end ::', a.gap < 2 && !a.away, JSON.stringify(a)); await send('In two'); await p.waitForTimeout(600)
  await p.locator('[data-chat=one]').click(); const u = []; for (let i = 0; i < 8; i++) { u.push(await unseen()); if (i === 1) await p.screenshot({ path: `t3-back${phone ? '-phone' : ''}.png` }); await p.waitForTimeout(60) } a = await st(); ok('and back ::', a.gap < 140 && !a.away, JSON.stringify(a) + ' unseen letters: ' + u); await follow('and it follows')
  await p.locator('[data-chat=two]').click(); await p.waitForTimeout(500); await follow('two follows as well')
  await p.locator('[data-chat=three]').click(); await p.waitForTimeout(500); await send('First'); await p.waitForTimeout(1200); await follow('an empty one begins', 2500)
  // several while it writes
  await fresh({ n: 40 }); await p.evaluate(() => { A.send('a'); setTimeout(() => A.send('b', [], { mute: true }), 700); setTimeout(() => A.send('c', [], { mute: true }), 850); setTimeout(() => A.send('d', [], { mute: true }), 1000) }); await p.waitForTimeout(1800); await follow('three queued under the one that is written')
  ok('errors ::', !p.errors.length, p.errors.slice(0, 4).join(' / '))
}
