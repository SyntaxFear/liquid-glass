module.exports = async ({ open }) => {
 for (const s of (process.env.S ?? 'Plain,PlainSheet,Into,IntoSheet').split(',')) {
  const p = await open(s, { theme: 'dark', width: 800, height: 620, nogl: !process.env.GL }); p.setDefaultTimeout(4000); const w = (n) => p.waitForTimeout(n)
  await p.getByRole('button', { name: 'Invite' }).click(); await w(1500)
  const on = async (n, trig, opt, key) => { await trig.click(); await w(700); await p.screenshot({ path: `p1-${s}-${n}.png` })
   const b = await p.locator(opt).first().boundingBox().catch(() => null); if (!b) return console.log(s, n, 'no list')
   const x = b.x + b.width / 2, y = b.y + b.height / 2; const top = await p.evaluate(([x, y, opt]) => { const e = document.elementFromPoint(x, y); return e?.closest(opt.split(':')[0]) ? 'the option' : 'something else: ' + (e?.closest('[data-slot]')?.dataset.slot ?? e?.tagName) }, [x, y, opt]); await p.mouse.click(x, y); await w(500)
   console.log(s, n, 'list at', Math.round(b.x), Math.round(b.y), '| under the mouse:', top, '| chosen:', await p.evaluate((k) => String(window[k]), key), '| dialog open', await p.evaluate(() => !!document.querySelector('[data-slot=dialog-content][data-open],[data-slot=drawer-content][data-open]'))); await p.keyboard.press('Escape'); await w(500); if (!(await p.getByRole('button', { name: 'Copy' }).isVisible())) { await p.getByRole('button', { name: 'Invite' }).click(); await w(1200) } }
  await on('select', p.getByRole('combobox', { name: 'Role' }), '[role=option]:nth-child(2)', 'role')
  await on('menu', p.getByRole('button', { name: 'More' }), '[role=menuitem]', 'did')
  await on('react-select', p.getByLabel('rsel'), '[role=option]:nth-child(2)', 'rs')
  if (/Plain/.test(s)) { await p.getByRole('button', { name: 'Copy' }).click(); await w(900); await p.screenshot({ path: `p1-${s}-toast.png` }) }
  await p.context().close() } }
