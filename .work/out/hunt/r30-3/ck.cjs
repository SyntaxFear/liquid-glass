const focus = (p) => p.evaluate(() => { const a = document.activeElement; return a.tagName + ' ' + (a.getAttribute('aria-label') ?? a.textContent.slice(0, 24)) })
module.exports = async ({ open, ok, settle }) => {
  const g = process.env.GL ? {} : { nogl: true }, R = process.env.GL ? 2500 : 600
  for (const s of (process.env.S ?? 'InDialog,InSheet,InPopover,InMenu').split(',')) { const p = await open('ck/' + s, { ...g, timeout: 2500, theme: process.env.TH ?? 'light', width: +(process.env.W ?? 1000), height: 700, wait: 1200 }), B = (n) => p.getByRole('button', { name: n, exact: true })
    try { await B('Only necessary').click(); await settle(p, R); await B('Settings').click(); await settle(p, R)
      if (s === 'InMenu') await p.getByRole('menuitem').click(); else await B('Cookies').click(); await settle(p, R)
      if (process.env.PIC) await p.screenshot({ path: `${__dirname}/ck-${s}.png` })
      const card = p.locator('[data-glass-cookies]'); console.log(s, 'cards', await card.count(), 'focus', await focus(p), 'inert', await card.evaluate((e) => !!e.closest('[inert]') || !!e.closest('[aria-hidden=true]')).catch(() => '-'))
      const top = await B('Accept all').evaluate((e) => { const b = e.getBoundingClientRect(), t = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); return e.contains(t) ? 'itself' : t?.outerHTML.slice(0, 120) }).catch((e) => 'none'); ok(`${s}: a press on Accept all lands on it`, top === 'itself', top)
      const b = await p.locator('[data-glass-cookies] button', { hasText: 'Accept all' }).boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await settle(p, R)
      const log = await p.evaluate(() => log); ok(`${s}: Accept all is heard`, log.length === 2 && log[1].statistics, JSON.stringify(log)); console.log(s, 'after: cards', await card.count(), 'dialogs', await p.getByRole('dialog').count(), 'focus', await focus(p))
      if (process.env.PIC) await p.screenshot({ path: `${__dirname}/ck-${s}-after.png` })
    } catch (e) { ok(s, false, e.message.slice(0, 300)) } await p.done() }
  if (process.env.S) return
  { const p = await open('ck/Opens', { nogl: true }); await p.getByRole('button', { name: 'Accept all' }).click(); await settle(p, 800); console.log('Opens focus', await focus(p)); await p.keyboard.press('Escape'); await settle(p, 600); console.log('then', await focus(p), await p.getByRole('dialog').count()); await p.done() }
  { const p = await open('ck/Gone', { nogl: true }); await p.getByRole('button', { name: 'Accept all' }).click(); await settle(p, 500); console.log('Gone', await p.evaluate(() => log), await p.locator('[data-glass-cookies]').count(), await focus(p)); await p.done() }
  { const p = await open('ck/Welcome', { nogl: true, timeout: 2500 }); await p.screenshot({ path: __dirname + '/ck-welcome.png' }); console.log('Welcome focus', await focus(p)); await p.getByRole('button', { name: 'Go on' }).click(); await settle(p, 700); await p.getByRole('button', { name: 'Accept all' }).click(); await settle(p, 500); ok('Welcome: answered after', (await p.evaluate(() => log.length)) === 1); await p.done() }
}
