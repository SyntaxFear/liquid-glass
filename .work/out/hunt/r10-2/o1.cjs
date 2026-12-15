// kit fields in Radix/vaul/Headless/react-modal/Base dialogs
module.exports = async ({ open }) => {
 for (const s of (process.env.S ?? 'KitInRadix,KitInVaul,KitInHeadless,KitInModal,KitInBase').split(',')) {
  const p = await open(s, { nogl: !process.env.GL, theme: 'light', width: 1000, height: 900 }); p.setDefaultTimeout(2500); const w = (n) => p.waitForTimeout(n), k = p.keyboard
  const up = () => p.evaluate(() => !!document.querySelector('[data-host]')), v = (x) => p.evaluate((x) => JSON.stringify(window.v[x]), x)
  const start = async () => { if (!(await up())) { await p.getByText('open', { exact: true }).click(); await w(900) } }
  const t = async (n, f) => { try { await start(); await f(); await w(500) } catch (e) { console.log(s, n, 'STEP', e.message.split('\n').slice(0, 12).filter((l) => /Error|intercept|disabled|visible|wait/.test(l)).join(' ; ').slice(0, 400)) } console.log(s, n, await v(n), 'host', await up(), 'focus', await p.evaluate(() => { const a = document.activeElement; return a?.tagName + ':' + (a?.getAttribute('aria-label') || a?.innerText || '').slice(0, 20) })); await k.press('Escape'); await w(400); if (await up()) { await p.evaluate(() => document.activeElement?.blur?.()) } }
  await t('sel', async () => { await p.locator('[data-host]').getByRole('combobox').first().click().catch(async () => p.getByRole('button', { name: /sel/ }).first().click()); await w(600); await p.getByRole('option', { name: 'Beta' }).first().click() })
  await t('combo', async () => { await p.getByLabel('combo').first().click(); await k.type('gam', { delay: 40 }); await w(500); await p.getByRole('option', { name: 'Gamma' }).click() })
  await t('multi', async () => { await p.getByLabel('multi').first().click(); await w(500); await p.getByRole('option', { name: 'Beta' }).click(); await w(200); await p.getByRole('option', { name: 'Gamma' }).click() })
  await t('date', async () => { await p.locator('[data-host]').getByRole('button', { name: /calendar|date|choose/i }).first().click(); await w(600); await p.getByRole('gridcell').filter({ hasText: /^15$/ }).first().click() })
  await t('time', async () => { await p.locator('[data-host]').getByRole('button', { name: /time|clock/i }).first().click(); await w(600); await p.getByRole('option', { name: /^0?9/ }).first().click() })
  await t('phone', async () => { await p.locator('[data-host]').getByRole('button', { name: /country/i }).first().click(); await w(600); await k.type('Geor', { delay: 40 }); await w(400); await p.getByRole('option').first().click() })
  await t('drop', async () => { await p.getByRole('button', { name: 'drop' }).click(); await w(500); await p.getByRole('menuitem', { name: 'Beta' }).click() })
  await t('menu', async () => { await p.getByRole('button', { name: 'menu' }).click(); await w(500); await p.getByRole('menuitem', { name: 'Beta' }).click() })
  await t('pop', async () => { await p.getByRole('button', { name: 'pop', exact: true }).click(); await w(500); await p.getByLabel('inpop').click(); await k.type('hey'); const got = await p.getByLabel('inpop').inputValue(); if (got !== 'hey') console.log('   typed', got); await p.getByRole('button', { name: 'In pop' }).click() })
  await start(); if (process.env.PIC) { await p.locator('[data-host]').getByRole('combobox').first().click(); await w(800); await p.screenshot({ path: `o1-${s}.png` }) }
  await p.context().close()
 }
}
