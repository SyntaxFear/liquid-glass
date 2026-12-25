// People: pictures, reactions, days, several who write, failing, deleting.
module.exports = async ({ page, ok }) => { const phone = !!process.env.PHONE; const p = await page({ phone, late: 600 })
  const go = async (o = {}) => { await p.evaluate((o) => mount({ place: 'people', ...o }), o); await p.waitForTimeout(1500) }
  const end = async (name, act, ms = 1600) => { const t = await p.evaluate(() => { window.T = watch(away); return 0 }); await act(); await p.waitForTimeout(ms); const r = await p.evaluate(() => ({ gap: Math.round(gap()), button: T().max })); ok(`${name} ::`, r.gap < 2 && !r.button, JSON.stringify(r)) }
  const ev = (f, a) => () => p.evaluate(f, a)
  await go(); ok('opens at its end ::', await p.evaluate(() => gap() < 2 && !away()), ''); await p.screenshot({ path: `t4-0${phone ? '-phone' : ''}.png` })
  await end('typing, gone without a word', ev(async () => { P.setTyping('Nino Beridze'); await w(700); P.setTyping(undefined) }))
  await end('typing, then three pictures', ev(async () => { P.setTyping('Nino Beridze'); await w(700); P.setTyping(undefined); P.say({ who: 'Nino Beridze', pics: 3 }) }))
  await end('two write at once, words come between', ev(async () => { P.setTyping('Kwame Mensah'); await w(500); P.say({ who: 'Nino Beridze', text: 'Me first' }); await w(300); P.setTyping(undefined); P.say({ who: 'Kwame Mensah', text: 'Then I' }) }))
  await end('mine: sending, sent, read', ev(async () => { P.say({ text: 'Here', status: 'sending' }); await w(300); const id = P.ms.at(-1).id; P.upd(id, { status: 'sent' }); await w(300); P.upd(id, { status: 'read' }) }))
  await end('mine fails', ev(async () => { P.say({ text: 'Lost', status: 'sending' }); await w(300); P.upd(P.ms.at(-1).id, { status: 'failed' }) }))
  await end('it is sent again', async () => { const b = p.getByRole('button', { name: 'Retry' }); await (phone ? b.tap() : b.click()) })
  await end('the last is answered with an emoji, twice', ev(async () => { const id = P.ms.at(-1).id; P.upd(id, { r: [{ emoji: '👍', label: 'Nino' }] }); await w(500); P.upd(id, { r: [{ emoji: '👍', count: 2 }, { emoji: '❤️' }] }) }))
  await end('and it is taken back', ev(() => { P.upd(P.ms.at(-1).id, { r: [] }) }))
  await end('the last is deleted', ev(() => P.set((a) => a.slice(0, -1))))
  await end('six are deleted at once', ev(() => P.set((a) => a.slice(0, -6))))
  await end('ten come within a second', ev(async () => { for (let i = 0; i < 10; i++) { P.say({ who: i % 3 ? 'Nino Beridze' : 'Kwame Mensah', text: 'Come ' + i, pics: i % 4 === 3 ? 1 : 0 }); await w(100) } }))
  await end('a new day', ev(() => P.say({ who: 'Nino Beridze', text: 'Morning', day: 'Day 10' })))
  // reactions by hand
  const last = p.locator('[data-glass-message=them]').last(); await (phone ? last.locator('[data-glass-message-bubble]').tap() : last.hover()); await p.waitForTimeout(400); const r = last.getByRole('button', { name: 'React' }); await (phone ? r.tap() : r.click()); await p.waitForTimeout(700); await p.screenshot({ path: `t4-react${phone ? '-phone' : ''}.png` }); const heart = p.getByRole('button', { name: /love|heart/i }).first(); ok('the bar ::', await p.locator('[data-slot=popover-content], [role=dialog]').count() > 0, String(await heart.count())); await p.keyboard.press('Escape')
  // scrolled up: day marks, counting
  await go({ older: 60 }); await p.evaluate(() => b().scrollBy(0, -900)); await p.waitForTimeout(500)
  const s = await p.evaluate(async () => { const e = [...document.querySelectorAll('[data-id]')].find((e) => y(e) > 40), t = watch(() => y(e)); P.say({ who: 'Nino Beridze', pics: 2 }); await w(200); P.setTyping('Nino Beridze'); await w(300); P.setTyping(undefined); P.say({ who: 'Nino Beridze', text: 'hey' }); P.upd(P.ms[3].id, { r: [{ emoji: '👍' }] }); await w(1500); return [t().max, document.querySelector('[data-glass-skip] button[aria-label]')?.ariaLabel] }); ok('above: still, two are new ::', s[0] === 0 && /^2 new/.test(s[1]), JSON.stringify(s)); await p.screenshot({ path: `t4-up${phone ? '-phone' : ''}.png` })
  ok('errors ::', !p.errors.length, p.errors.slice(0, 4).join(' / ')) }
