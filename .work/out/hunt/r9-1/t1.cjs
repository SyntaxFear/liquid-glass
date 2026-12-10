// At the end of a chat an answer gets much shorter in place (try again under the same id; reasoning that gives way to the answer), then the new one is written: is it followed?
module.exports = async ({ page, ok }) => {
  for (const phone of [false, true]) for (const [name, short, wait] of [['try again in place, dots first', '', 700], ['reasoning gives way to the answer', 'Here is ', 30], ['error text, then again', 'One moment.', 1500]]) for (const round of [1, 2]) {
    const p = await page({ phone }); await p.evaluate(() => mount({})); await p.waitForTimeout(400)
    await p.evaluate(() => { const put = (text, state) => A.put('one', (a) => [...a.filter((m) => m.id !== 'x'), { id: 'x', role: 'assistant', text, state }]); window.put1 = put; put('', 'thinking') }); await p.waitForTimeout(300)
    // written first, to its end
    await p.evaluate(async () => { for (let n = 0; n < LONG.length; n += 160) { put1(LONG.slice(0, n), 'writing'); await w(30) } put1(LONG, 'done') }); await p.waitForTimeout(1200)
    const a = await p.evaluate(() => ({ gap: Math.round(gap()), top: Math.round(b().scrollTop), box: b().clientHeight }))
    await p.evaluate(([s]) => put1(s, s ? 'writing' : 'thinking'), [short]); await p.waitForTimeout(wait)
    const m = await p.evaluate(() => ({ gap: Math.round(gap()), top: Math.round(b().scrollTop) }))
    const r = await p.evaluate(async (s) => { for (let n = 0; n < LONG.length; n += 60) { put1(s + LONG.slice(0, n), 'writing'); await w(30) } put1(s + LONG, 'done'); await w(1200); return { gap: Math.round(gap()), away: away() } }, short)
    ok(`${phone ? 'phone ' : ''}${name} ${round} ::`, r.gap < 3, JSON.stringify([a, m, r])); if (phone || round == 2) await p.screenshot({ path: `${__dirname}/${name.slice(0, 5)}-${phone ? 'phone' : 'desk'}-${process.env.PATCH ?? 'main'}.png` }); await p.context().close()
  }
}
