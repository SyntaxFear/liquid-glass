module.exports = async ({ open }) => {
  let p; const w = (n) => p.waitForTimeout(n); const t = async (n, f) => { try { await f() } catch (e) { console.log('step', n, e.message.split('\n')[0]) } }
  const st = () => p.evaluate(() => { const h = document.documentElement, b = document.body; const seen = [...document.querySelectorAll('[role=dialog],[role=menu],[role=listbox],[data-glass-popup],[data-slot*=overlay],[data-slot*=backdrop]')].filter((e) => e.checkVisibility({ opacityProperty: true })); const mid = document.elementFromPoint(600, 400); return JSON.stringify({ page: document.querySelector('span:not([aria-hidden])')?.textContent, seen: seen.map((e) => (e.getAttribute('role') ?? '') + '.' + (e.dataset.slot ?? '')), inert: [...document.querySelectorAll('[inert]')].map((e) => e.tagName + '.' + (e.id || e.className).slice(0, 20)), overflow: getComputedStyle(h).overflow + '/' + getComputedStyle(b).overflow, pe: getComputedStyle(b).pointerEvents, attr: [...h.attributes].map((a) => a.name + '=' + a.value.slice(0, 40)).join(' '), mid: mid?.tagName + '.' + (mid?.className?.slice?.(0, 40) ?? ''), other: window.other }) })
  const press = async () => { await p.getByRole('button', { name: 'Other' }).click({ timeout: 2500 }).catch((e) => console.log('    OTHER NOT PRESSABLE', e.message.split('\n').filter((l) => /intercepts|inert/.test(l))[0])); }
  for (const how of ['inside', 'outside']) for (const k of ['dialog', 'sheet', 'popover', 'menu', 'dropdown', 'select']) {
    if (process.env.ONLY && !process.env.ONLY.split(',').includes(k)) continue
    p = await open('Opened', { theme: 'dark', nogl: true }); p.setDefaultTimeout(5000); await t(k, async () => {
      const trig = k === 'select' ? p.getByRole('combobox') : p.getByRole('button', { name: k })
      await trig.click(); await w(1000)
      if (how === 'inside') await (k === 'select' ? p.locator('[data-glass-popup] [role=option]:visible').first() : p.locator('[data-glass-popup],[role=dialog]').getByText('leave').last()).click(); else await p.evaluate(() => window.hide())
      await w(1200); console.log(how, k, 'left', await st()); await press()
      await p.evaluate(() => window.show()); await w(1200); console.log('   back', await st())
      if (await p.locator('[role=dialog]:visible').count()) { await p.keyboard.press('Escape'); await w(900); console.log('   esc ', await st()) }
      await press(); await trig.click(); await w(1000); console.log('   anew', await p.evaluate(() => [...document.querySelectorAll('[role=dialog],[role=menu],[role=listbox],[role=option]')].filter((e) => e.checkVisibility({ opacityProperty: true })).length))
    }); await p.context().close()
  }
  for (const k of ['dialog', 'sheet']) { p = await open('Errors', { theme: 'dark', nogl: true }); p.setDefaultTimeout(5000); await t('err ' + k, async () => { await p.getByRole('button', { name: k }).click(); await w(1000); await p.getByRole('button', { name: 'explode' }).click(); await w(1000); console.log('threw in', k, await st()); await press(); await p.getByRole('button', { name: 'try again' }).click(); await w(500); await p.getByRole('button', { name: k }).click(); await w(900); console.log('  again', await p.getByRole('button', { name: 'explode' }).isVisible()) }); await p.context().close() }
}
