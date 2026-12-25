// the Set used by hand in: Shadow, InFrame, Tsr /a, Pages; report what each did
module.exports = async ({ open }) => { for (const s of (process.env.S ?? 'Shadow,InFrame').split(',')) {
 const p = await open(s, { nogl: !process.env.GL, width: 1000, height: 700 }); const w = (n) => p.waitForTimeout(n), k = p.keyboard; if (s === 'Tsr') { await p.getByRole('link', { name: 'to a', exact: true }).click(); await w(1500) } if (s === 'Pages') { await p.getByRole('button', { name: 'Next page' }).click(); await w(2500) }
 const f = s === 'InFrame' ? p.frameLocator('iframe') : p; p.setDefaultTimeout(3500); const v = () => p.evaluate(() => JSON.stringify(window.v))
 const t = async (n, fn) => { try { await fn() } catch (e) { console.log(s, n, 'STEP', e.message.split('\n').slice(0, 6).join(' ; ').slice(0, 420)) } await w(500) }
 await t('press', () => f.getByRole('button', { name: 'Press', exact: true }).click())
 await t('select', async () => { await f.getByRole('combobox', { name: /Kind/ }).click(); await w(600); await p.screenshot({ path: `g1-${s}-sel.png` }); await f.getByRole('option', { name: 'Beta' }).click() })
 await t('date', async () => { await f.getByRole('button', { name: /choose/i }).click(); await w(600); await f.getByRole('gridcell').filter({ hasText: /^20$/ }).first().click() })
 await t('combo', async () => { await f.getByRole('combobox', { name: 'Combo' }).click(); await k.type('gam', { delay: 40 }); await w(400); await f.getByRole('option', { name: 'Gamma' }).click() })
 await t('name', async () => { await f.getByLabel('Name').click(); await k.type('hey', { delay: 30 }) }); await t('tabs', () => f.getByRole('radio', { name: 'Beta' }).click({ force: true })); await t('sw', () => f.getByRole('switch', { name: 'Sw' }).click({ force: true })); await t('ck', () => f.getByRole('checkbox', { name: 'Ck' }).click({ force: true }))
 await t('vol', async () => { const b = await f.getByRole('slider', { name: 'Vol' }).evaluate((e) => { const r = (e.closest('[data-slot*=track]') ?? e.parentElement).getBoundingClientRect(); return [r.x, r.y, r.width, r.height] }); await f.getByRole('slider', { name: 'Vol' }).focus(); await k.press('ArrowRight') })
 await t('menu', async () => { await f.getByRole('button', { name: 'menu' }).click(); await w(600); await f.getByRole('menuitem', { name: 'Do it' }).click() })
 await t('pop', async () => { await f.getByRole('button', { name: 'pop', exact: true }).click(); await w(600); await f.getByRole('button', { name: 'In pop' }).click(); await k.press('Escape') })
 await t('tip', async () => { await f.getByRole('button', { name: 'tip' }).hover(); await w(1200); console.log(s, 'tip seen', await f.getByText('Hint').first().isVisible()) })
 await t('dialog', async () => { await f.getByRole('button', { name: 'dialog' }).click(); await w(900); await p.screenshot({ path: `g1-${s}-dlg.png` }); await f.getByRole('button', { name: 'Close' }).click(); await w(700); console.log(s, 'dialog gone', await f.getByRole('dialog').count()) })
 console.log(s, await v()); await p.context().close() } }
