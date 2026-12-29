module.exports = async ({ open, ok }) => {
  const p = await open('pk/Read', { wait: 1500, nogl: true, width: 860, height: 700 }), k = p.keyboard
  await p.waitForTimeout(1800)
  const n = () => p.evaluate(() => { const b = document.querySelector('[data-glass-pdf] [role=region]'); return { top: Math.round(b.scrollTop), of: b.scrollHeight - b.clientHeight, on: document.activeElement === b ? 'reader' : document.activeElement.tagName } })
  await p.locator('[data-glass-pdf] [data-sheet] a').first().focus(); console.log('link', await n())
  const tops = []; for (let i = 0; i < 9; i++) { await k.press('PageDown'); await p.waitForTimeout(700); const s = await n(); tops.push(`${s.top} ${s.on}`) } console.log(tops.join(' | '), (await n()).of)
  await k.press('Home'); await p.waitForTimeout(900); const e = await n(); console.log('Home', e); ok('the keys still read', e.top < 5 && e.on === 'reader'); await p.done() }
