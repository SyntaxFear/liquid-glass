// others' popups in kit Dialog / Sheet / Popover: chosen by mouse, then Escape closes only the inner
module.exports = async ({ open }) => {
 for (const s of (process.env.S ?? 'InDialog,InSheet,InPopover').split(',')) {
  const p = await open(s, { nogl: !process.env.GL, theme: 'light', width: 1000, height: 900 }); p.setDefaultTimeout(2500); const w = (n) => p.waitForTimeout(n), k = p.keyboard
  const up = () => p.evaluate(() => !!document.querySelector('[data-host]') && !document.querySelector('[data-host]').closest('[data-closed]'))
  const start = async () => { if (!(await up())) { await p.getByText('open', { exact: true }).click(); await w(900) } }
  const t = async (n, trig, f, esc = true) => { let e1 = ''
   try { await start(); await trig(); await w(500); if (esc) { await k.press('Escape'); await w(500); e1 = 'after Escape host ' + (await up()); await start(); await trig(); await w(500) } if (process.env.PIC) await p.screenshot({ path: `o2-${s}-${n}.png` }); await f(); await w(600) } catch (e) { console.log(s, n, 'STEP', e.message.split('\n').filter((l) => /Error|intercept|disabled|visible|wait/.test(l)).join(' ; ').slice(0, 500)) }
   console.log(s, n, await p.evaluate(() => JSON.stringify(window.o)), 'host', await up(), e1, 'focus', await p.evaluate(() => { const a = document.activeElement; return a?.tagName + ':' + (a?.getAttribute('aria-label') || a?.innerText || '').slice(0, 20) })) }
  await t('rs', () => p.getByRole('combobox', { name: 'rs', exact: true }).click(), () => p.getByRole('option', { name: 'Beta' }).click())
  await t('rm', () => p.getByRole('button', { name: 'rm' }).click(), () => p.getByRole('menuitem', { name: 'Beta' }).click())
  await t('rp', () => p.getByRole('button', { name: 'rp' }).click(), async () => { await p.getByPlaceholder('cmdk').click(); await k.type('gam', { delay: 40 }); console.log('   typed', await p.getByPlaceholder('cmdk').inputValue()); await p.getByRole('option', { name: 'Gamma' }).click(); await w(300); if (await p.getByPlaceholder('cmdk').isVisible()) await k.press('Escape') })
  await t('rday', () => p.getByRole('button', { name: 'rday' }).click(), async () => { await p.getByText('15', { exact: true }).first().click(); await k.press('Escape') })
  await t('rsel', () => p.locator('#rsel').click(), () => p.getByRole('option', { name: 'Beta' }).click())
  await t('hl', () => p.getByRole('button', { name: 'hl' }).click(), () => p.getByRole('option', { name: 'Beta' }).click())
  await t('bs', () => p.getByRole('combobox', { name: 'bs' }).click(), () => p.getByRole('option', { name: 'Beta' }).click())
  await t('ra', () => p.getByRole('button', { name: 'ra', exact: true }).click(), () => p.getByRole('button', { name: 'Yes' }).click())
  await t('toast', () => p.getByRole('button', { name: 'say' }).click(), () => p.getByRole('button', { name: 'Undo' }).click(), false)
  await p.context().close()
 }
}
