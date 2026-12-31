module.exports = async ({ go, ok, settle, HOW }) => {
  const st = (p) => p.evaluate(() => { const a = document.querySelector('audio'); return { v: window.v, on: document.querySelector('[data-glass-item-row][data-selected]')?.innerText.replace(/\s+/g, ' ').slice(0, 16), paused: a.paused, t: +a.currentTime.toFixed(1), src: window.LONG?.find((t) => t.src === a.src)?.id, sh: window.sh, re: window.re } })
  for (const how of HOW) {
    const p = await go(`Playlist&how=${how}`, { rate: how === 'now' ? 6 : 4 }); const row = (n) => p.locator('[data-glass-item-row]').nth(n)
    const press = (n) => row(n).click({ position: { x: 120, y: 20 } })
    await press(1); await press(3); await settle(p, 900); let s = await st(p)
    ok(`${how}: the last of two quick presses plays`, s.v === 'd' && s.src === 'd' && !s.paused && /Song d/.test(s.on), JSON.stringify(s))
    const next = p.getByRole('button', { name: /next/i }).first()
    await next.click(); await next.click(); await next.click(); await settle(p, 900); s = await st(p); ok(`${how}: three quick nexts`, s.v === 'g' && s.src === 'g' && !s.paused, JSON.stringify(s) + JSON.stringify(await p.said()))
    const prev = p.getByRole('button', { name: /previous/i }).first(); await prev.click(); await prev.click(); await settle(p, 900); s = await st(p); ok(`${how}: two quick previous`, s.v === 'e' && !s.paused, JSON.stringify(s))
    const sh = p.getByRole('button', { name: /shuffle/i }), re = p.getByRole('button', { name: /repeat/i }); await sh.click(); await sh.click(); await sh.click(); await re.click(); await re.click(); await settle(p, 600); s = await st(p); ok(`${how}: shuffle thrice, repeat twice`, s.sh === true && s.re === 'one', JSON.stringify(s))
    await sh.click(); await p.evaluate(() => window.tracks((a) => a.filter((x) => x.id !== 'e'))); await settle(p, 500); await next.click(); await settle(p, 700); s = await st(p); ok(`${how}: the one that is on is gone, then next`, s.v === 'f' && !s.paused, JSON.stringify(s))
    await p.getByRole('button', { name: /pause/i }).first().click(); await settle(p, 300); await p.evaluate(() => window.wait()); await settle(p, 300); await p.evaluate(() => window.come()); await settle(p, 600); s = await st(p); ok(`${how}: through Suspense`, s.v === 'f' && s.src === 'f' && s.paused, JSON.stringify(s))
    await p.done()
    const q = await go(`Playlist&short=1&how=${how}`, { rate: 4 }); await q.locator('[data-glass-item-row]').first().click({ position: { x: 120, y: 20 } }); await settle(q, 5000); const e = await q.evaluate(() => [window.v, document.querySelector('audio').paused, window.said]); ok(`${how}: three short songs one after another, then quiet`, e[0] === 'c' && e[1] === true && e[2].join() === 'b,c', JSON.stringify(e)); await q.done()
  }
  const f = await go('PlaylistFiles', { rate: 4, wait: 100 }); await f.locator('[data-glass-item-row]').nth(2).click({ position: { x: 120, y: 20 } }); await settle(f, 2500); const z = await f.evaluate(() => { const a = document.querySelector('audio'); return [a.paused, a.currentTime, document.querySelector('[data-glass-item-row][data-selected]')?.innerText, document.querySelector('main').innerText.slice(0, 200)] }); console.log('files late, pressed before:', JSON.stringify(z)); await f.locator('[data-glass-item-row]').nth(2).click({ position: { x: 120, y: 20 } }); await settle(f, 700); console.log('  pressed again', await f.evaluate(() => document.querySelector('audio').paused)); await f.done()
}
