// Real glass. T=light|dark D=…
module.exports = async ({ open }) => { const t = process.env.T || 'dark'
  for (const d of (process.env.D || 'signup,shop,settings,book,chat,edit').split(',')) { const h = await open(d, { width: 1280, height: 800, gl: true, theme: t }), p = h.p; let i = 0
    const shot = async (ms = 1600) => { await h.wait(ms); await h.shot(`g-${t}-${d}${i++}`) }, B = (n) => p.getByRole('button', { name: n }), tr = async (f) => { try { await f() } catch (e) { console.log(d, e.message.slice(0, 160)) } }
    await shot()
    await tr(async () => {
      if (d === 'signup') { await B('Continue').last().click(); await shot(2500) }
      if (d === 'shop') { await p.locator('[data-good]').first().getByRole('button', { name: 'Add' }).click(); await p.locator('[data-good]').nth(1).getByRole('button', { name: 'Add' }).click(); await shot(2500); await B(/^Cart/).first().click(); await shot(3500); await B('Keep looking').click(); await h.wait(1500); await p.locator('[data-good] img').nth(1).click(); await shot(2500) }
      if (d === 'settings') { await B('Notifications').click(); await shot(); await p.getByRole('button', { name: /Who/ }).or(p.getByRole('combobox', { name: /Who/ })).first().click(); await shot(2500); await p.keyboard.press('Escape'); await h.wait(1200); await B('Security').click(); await h.wait(700); await B('Delete account').click(); await shot(3000) }
      if (d === 'book') { await B(/Choose the dates/).click(); await shot(3000); await p.keyboard.press('Escape'); await h.wait(1500); await B(/guests/).first().click(); await shot(3000) }
      if (d === 'chat') { await B('More').first().click(); await shot(2500) }
      if (d === 'edit') { await B(/^More/).nth(1).click(); await shot(2500); await p.keyboard.press('Escape'); await h.wait(1200); await B('Add a piece').click(); await shot(3000); await B('Add').last().click(); await shot(2500) }
    }); if (h.errs.length) console.log(d, [...new Set(h.errs)].slice(0, 3).join('\n')); await h.close() } }
