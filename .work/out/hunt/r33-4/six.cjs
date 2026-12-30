// What round 32 changed: Playlist in a panel that opens later, Follow Button pressed as the pointer arrives
module.exports = async ({ open, ok }) => {
  const p = await open('six/Later', { nogl: true }); const seen = () => p.evaluate(() => { const r = document.querySelector('[data-glass-item-row][data-selected]'), b = r.closest('.overflow-y-auto').getBoundingClientRect(), a = r.getBoundingClientRect(); return [r.textContent, a.top >= b.top - 1 && a.bottom <= b.bottom + 1] })
  const show = async (on) => { await p.evaluate((on) => show(on), on); await p.waitForTimeout(400) }
  await show(true); let s = await seen(); ok('opened later: in sight', s[1], JSON.stringify(s)); await show(false); await p.evaluate(() => song('a')); await show(true); s = await seen(); ok('another while hidden: in sight', s[1], JSON.stringify(s)); await p.evaluate(() => song('g')); await p.waitForTimeout(900); s = await seen(); ok('another in sight', s[1], JSON.stringify(s)); await p.done()
  const q = await open('six/Kit', { nogl: true }); await q.evaluate(() => window.put({ t: 'follow-button', on: true })); await q.waitForTimeout(500); let n = 0
  for (let i = 0; i < 12; i++) { await q.mouse.move(600, 500); await q.evaluate(() => (calls.length = 0)); await q.locator('[data-one] button').nth(i % 2).click(); await q.waitForTimeout(60); n += await q.evaluate(() => calls.length) } ok('12 presses are 12', n === 12, n); await q.done()
}
