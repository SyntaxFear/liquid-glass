module.exports = async ({ open }) => {
  let p; const w = (n) => p.waitForTimeout(n); const t = async (n, f) => { try { await f() } catch (e) { console.log('step', n, e.message.split('\n')[0]) } }
  p = await open('Chat', { theme: 'dark', nogl: true }); p.setDefaultTimeout(5000)
  const c = () => p.evaluate(() => { const v = [...document.querySelectorAll('*')].find((e) => e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY)); const top = v.getBoundingClientRect().top; const m = [...v.querySelectorAll('p, [data-glass-message], article')]; const first = m.find((x) => x.getBoundingClientRect().bottom > top + 1); return `n=${m.length} fromEnd=${Math.round(v.scrollHeight - v.scrollTop - v.clientHeight)} first="${first?.textContent.slice(0, 14)}" at ${first && Math.round(first.getBoundingClientRect().top - top)}` })
  await t('chat', async () => { console.log('chat', await c()); await p.mouse.move(400, 200); for (let i = 0; i < 9; i++) { await p.mouse.wheel(0, -350); await w(130); console.log('  up', await c()) } await w(900); console.log('  rest', await c()); for (let i = 0; i < 9; i++) { await p.mouse.wheel(0, -350); await w(130) } await w(1200); console.log('  more', await c()) })
  await p.context().close()
}
