const O='/home/user/liquid-glass/.work/out/whole/', L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
module.exports = async ({ open, ok, browser }) => { const pics=[]; const V={ width: 760, height: 620 }
  const shot = async (p, n) => { await p.screenshot({ path: O+n+'.png' }); pics.push([n, O+n+'.png']) }
  const w = (p, sel, n) => p.locator(sel).evaluateAll((l) => l.map((s) => getComputedStyle(s).width)).then((x) => console.log(n, x.join()))
  const C='svg:has(path[d="m6 9 6 6 6-6"])', S='svg:has(path[d^="M18 11a7"])'
  for (const theme of ['light','dark']) {
    let p = await open('glass-questionnaire-basic', { theme, ...V }); await p.locator('[role=radio]').first().focus(); await p.keyboard.press('ArrowDown'); await p.mouse.move(5,5); await p.waitForTimeout(900); ok('one chosen '+theme, await p.locator('[role=radio][data-checked]').count() === 1); await shot(p,'q-'+theme); await p.context().close()
    p = await open('glass-emoji-picker-basic', { theme, ...V }); await p.locator('[data-stage] button').last().click(); await p.waitForTimeout(3500); await w(p, S, 'emoji search'); await shot(p,'emoji-'+theme); await p.context().close()
    p = await open('glass-filters-basic', { theme, ...V }); await p.getByText('Due, Late', { exact: true }).first().click(); await p.waitForTimeout(3500); await w(p, C, 'filters'); await shot(p,'filters-'+theme); await p.context().close()
    p = await open('glass-floating-window-basic', { theme, ...V }); await p.getByRole('button', { name: /mini/i }).first().click(); await p.waitForTimeout(2500); await shot(p,'pill-'+theme); await p.context().close() }
  for (const d of ['glass-phone-input-basic','glass-split-button-basic','glass-prompt-input-basic','glass-combobox-basic','glass-toolbar-basic','glass-navigation-menu-basic']) { const p = await open(d, { width: 1000 }); await w(p, C, d); if (/phone|split|prompt/.test(d)) await shot(p, d); await p.context().close() }
  await L.montage(browser, O+'states2.png', 4, 540, pics) }
