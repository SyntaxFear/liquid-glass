module.exports = async ({ open, ok }) => {
  const p = await open('glass-attachment-basic')
  const r = await p.evaluate(async () => { const el = document.querySelector('[role=list]'); let left = 0, back = 0; new MutationObserver((c) => c.forEach((x) => { x.addedNodes.forEach((n) => n.inert && left++); x.removedNodes.forEach((n) => n.inert && back++) })).observe(el, { childList: true }); const b = el.querySelector('button[aria-haspopup]'); b.focus(); b.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true, cancelable: true })); await new Promise((r) => setTimeout(r, 1500)); return [left, back, el.children.length] })
  ok('goes softly, once, and is gone', r[0] === 1 && r[2] === 2, r.join(' ')); await p.context().close()
  const s = await open('glass-message-scroller-basic'); await s.locator('[data-slot=scroll-area-viewport]').hover()
  const seen = s.evaluate(async () => { const at = []; for (let i = 0; i < 160; i++) { const e = document.querySelector('[data-glass-message-body]') && [...document.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'Go to the newest')?.parentElement; if (e) at.push(+getComputedStyle(e).scale || 1); await new Promise(requestAnimationFrame) } return at })
  await s.mouse.wheel(0, -260); const at = await seen; ok('jump comes from 0.92', at.length > 1 && Math.min(...at) >= 0.919 && Math.max(...at) <= 1.02, `${at.length} ${Math.min(...at)} ${Math.max(...at)}`)
  await s.context().close()
  const t = await open('glass-trace-basic'); const o = await t.evaluate(() => [...document.querySelectorAll('span')].filter((e) => e.className.includes?.('motion-safe:opacity-70')).map((e) => getComputedStyle(e).opacity)); ok('what runs: 70%', o.length && o.every((x) => x === '0.7'), o.join()); await t.context().close()
}
