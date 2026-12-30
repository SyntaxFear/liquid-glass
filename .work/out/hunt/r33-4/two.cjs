module.exports = async ({ open, ok }) => {
  const names = 'battery,analog-clock,onboarding-checklist,word-cloud,control-center,gauge,follow-button,sankey-chart,lock-inline,result-page,quick-look,stopwatch,world-clock,shopping-cart,playlist'.split(',')
  const p = await open('two/Kit', { nogl: true, height: 1400 })
  for (const t of names) {
    await p.evaluate((t) => window.put({ t, on: true, two: true }), t); await p.waitForTimeout(500)
    const bad = await p.evaluate(() => {
      const out = [], ids = {}; for (const el of document.querySelectorAll('[id]')) (ids[el.id] ??= []).push(el)
      for (const [id, l] of Object.entries(ids)) if (l.length > 1) out.push('twice ' + id)
      for (const el of document.querySelectorAll('*')) for (const a of ['aria-labelledby', 'aria-describedby', 'aria-controls', 'aria-owns', 'for']) for (const id of (el.getAttribute(a) || '').split(/\s+/).filter(Boolean)) { const to = document.getElementById(id); if (!to) { if (a !== 'aria-controls') out.push(`${a} → none ${id}`) } else { const r = (x) => x.closest('[data-one],[data-two]'); if (r(el) !== r(to) && r(to)) out.push(`${a} leads to the other ${id}`) } }
      for (const el of document.querySelectorAll('[mask],[clip-path],use')) { const m = /#([^)"]+)/.exec(el.getAttribute('mask') || el.getAttribute('clip-path') || ''); if (m && el.closest('svg') !== document.getElementById(m[1])?.closest('svg')) out.push('svg ' + m[1]) }
      const rad = {}; for (const r of document.querySelectorAll('input[type=radio]')) (rad[r.name] ??= new Set()).add(r.closest('[data-one]') ? 1 : 2); for (const k in rad) if (rad[k].size > 1) out.push('radio ' + k)
      return out
    })
    ok(t + ': two of them', !bad.length, bad.slice(0, 5).join(' | '))
    await p.evaluate(() => window.put({ on: false })); await p.waitForTimeout(300)
  }
  await p.done()
  const go = async (t) => { const p = await open('two/Kit', { nogl: true, height: 1400 }); await p.evaluate((t) => window.put({ t, on: true, two: true }), t); await p.waitForTimeout(900); await p.evaluate(() => (calls.length = 0)); return p }
  const said = (p) => p.evaluate(() => calls.splice(0))
  { const p = await go('control-center'); const hs = p.locator('[aria-label="Light"][class*=cursor-ns]'); const a = await hs.nth(0).boundingBox(), b = await hs.nth(1).boundingBox(); await p.mouse.move(a.x + 20, a.y + 100); await p.mouse.down(); await p.mouse.move(a.x + 20, a.y + 80, { steps: 4 }); await p.mouse.move(b.x + 20, b.y + 50, { steps: 8 }); await p.mouse.up(); const s = await said(p); ok('slider drawn over the other: only the first moves', s.every((x) => !x.startsWith('2')), JSON.stringify(s.slice(-3))); await p.done() }
  { const p = await go('playlist'); await p.locator('[data-one]').getByText('Song b').click(); await p.waitForTimeout(600); await p.locator('[data-two]').getByText('Song c').click(); await p.waitForTimeout(700); console.log('two playlists', JSON.stringify(await said(p)), await p.evaluate(() => [...document.querySelectorAll('audio')].map((a) => a.paused))); await p.done() }
  { const p = await go('quick-look'); await p.locator('[data-two] button').nth(1).click(); await p.waitForTimeout(700); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(200); await p.keyboard.press(' '); await p.waitForTimeout(700); console.log('two quick looks', JSON.stringify(await said(p)), await p.evaluate(() => [!!document.activeElement.closest('[data-two]'), document.activeElement.textContent])); await p.done() }
  { const p = await go('lock-inline'); const s = p.locator('[role=slider],input[type=range]'); await s.nth(0).focus(); await p.keyboard.press('End'); await p.waitForTimeout(1200); await s.nth(0).focus().catch(() => {}); await p.keyboard.press('End'); await p.waitForTimeout(1200); await p.evaluate(() => { window.answer = (n) => n.endsWith('check') ? true : undefined }); await p.locator('[data-one] input').first().click(); await p.keyboard.type('1234', { delay: 30 }); await p.waitForTimeout(900); console.log('two locks', JSON.stringify(await said(p)), await p.evaluate(() => [document.activeElement.outerHTML.slice(0, 60), !!document.activeElement.closest('[data-one]'), [...document.querySelectorAll('#under')].map((x) => !!x.closest('[inert]') || x.inert)])); await p.done() }
  { const p = await go('word-cloud'); const c = p.locator('[aria-label="Words"][tabindex]'); await c.nth(0).focus(); await p.keyboard.press('Home'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Tab'); await p.waitForTimeout(500); console.log('two clouds', JSON.stringify(await said(p))); await p.done() }
}
