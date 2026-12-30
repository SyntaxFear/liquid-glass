// Cookie card in the light: does it come to rest, and when (real glass, software GL)
module.exports = async ({ open, ok }) => {
  const p = await open('kit/Rig', { theme: 'light', wait: 100, width: 760, height: 420 })
  await p.evaluate(() => { document.body.style.background = '#eef0f3'; rig({ what: 'cookie-consent', more: OPENS['cookie-consent'] ?? {} }) })
  const look = () => p.evaluate(() => { let e = [...document.querySelectorAll('button')].find((b) => /Accept all/.test(b.textContent)), o = 1; for (; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o })
  let o = 0; const t = Date.now()
  for (let i = 0; i < 15; i++) { await p.waitForTimeout(2000); o = await look(); console.log(Date.now() - t, o); if (o === 1) break }
  ok('the card is fully there', o === 1, o)
  await p.waitForTimeout(1500); await p.screenshot({ path: '/tmp/r33-2-l-cookie.png', timeout: 30000 }); await p.done()
}
