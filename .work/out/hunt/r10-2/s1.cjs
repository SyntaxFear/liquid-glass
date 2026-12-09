// lists out of frozen stores
module.exports = async ({ open }) => { for (const s of (process.env.S ?? 'Rtk,Valtio,Mobx').split(',')) {
 const p = await open(s, { nogl: true, height: 1500 }); p.setDefaultTimeout(3000); const w = (n) => p.waitForTimeout(n), k = p.keyboard; const g = (x) => p.evaluate((x) => JSON.stringify(window.s[x]), x)
 const t = async (n, key, f) => { try { await f() } catch (e) { console.log(s, n, 'STEP', e.message.split('\n').slice(0, 4).join(' ; ').slice(0, 300)) } await w(700); console.log(s, n, await g(key)) }
 await t('text', 'text', async () => { await p.getByLabel('text').click(); await k.type('hello world', { delay: 15 }); await k.press('Home'); await k.type('Oh ', { delay: 15 }) })
 await t('tags', 'tags', async () => { await p.getByRole('textbox', { name: 'tags' }).click(); await k.type('y'); await k.press('Enter'); await k.type('z'); await k.press('Enter') })
 await t('many', 'many', async () => { await p.getByRole('combobox', { name: 'many' }).click(); await w(400); await p.locator('[data-glass-popup] [role=option]').filter({ hasText: 'Gamma' }).click(); await k.press('Escape') })
 await t('sel', 'sel', async () => { await p.getByRole('listbox', { name: 'sel' }).getByRole('option', { name: 'Gamma' }).click() })
 await t('range', 'range', async () => { await p.getByRole('button', { name: /choose/i }).first().click(); await w(500); await p.getByRole('gridcell').filter({ hasText: /^10$/ }).first().click(); await p.getByRole('gridcell').filter({ hasText: /^15$/ }).first().click(); await w(300); await k.press('Escape') })
 await t('rows', 'rows', async () => { const h = p.locator('[data-sortable-handle]').first(); await h.focus(); await k.press('Space'); await w(200); await k.press('ArrowDown'); await w(200); await k.press('ArrowDown'); await w(200); await k.press('Space') })
 await t('table pick', 'picked', async () => { await p.getByRole('checkbox', { name: /select/i }).nth(1).click({ force: true }) })
 await t('table sort', 'sort', async () => { await p.getByRole('columnheader', { name: 'N', exact: true }).getByRole('button').first().click() }); console.log('   rows', (await p.getByRole('table', { name: 'table' }).locator('tbody tr').allInnerTexts()).join('/').replace(/\s+/g, ' '))
 await t('cards', 'cards', async () => { const c = p.getByText('Card one', { exact: true }).first(); const b = await c.boundingBox(), d = await p.getByText('Card three', { exact: true }).first().boundingBox(); await p.mouse.move(b.x + 20, b.y + 8); await p.mouse.down(); await p.mouse.move(b.x + 40, b.y + 12, { steps: 4 }); await p.mouse.move(d.x + 20, d.y + 10, { steps: 12 }); await w(400); await p.mouse.up() })
 await t('tree', 'exp', async () => { await p.getByRole('treeitem', { name: 'Folder' }).click() }); await t('leaf', 'leaf', async () => { await p.getByRole('treeitem', { name: 'File' }).click() })
 await t('event', 'events', async () => { const e = p.getByText('Stand up').first(); await e.scrollIntoViewIfNeeded(); const b = await e.boundingBox(); await p.mouse.move(b.x + 20, b.y + 6); await p.mouse.down(); await p.mouse.move(b.x + 20, b.y + 30, { steps: 5 }); await p.mouse.move(b.x + 20, b.y + 60, { steps: 5 }); await w(300); await p.mouse.up() })
 await t('open', 'open', async () => { await p.getByRole('button', { name: 'Less' }).click() })
 await t('on', 'on', async () => { await p.getByRole('switch', { name: 'on' }).click({ force: true }) }); await t('vol', 'vol', async () => { await p.getByRole('slider', { name: 'vol' }).focus(); await k.press('ArrowRight') })
 await p.context().close() } }
