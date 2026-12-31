const { shot, said, foc } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const theme of ['light', 'dark']) {
    const p = await open('depotg/App', { width: 1100, height: 760, wait: 2500, quiet: true, theme }), t = 'G' + theme[0]
    const K = async (n, ks, ms = 900) => { for (const k of [].concat(ks)) { typeof k === 'number' ? await settle(p, k) : k.startsWith('"') ? await p.keyboard.type(k.slice(1), { delay: 30 }) : await p.keyboard.press(k); await settle(p, 60) } await settle(p, ms); await shot(p, t + n); console.log('#', n, '|', await foc(p), '|', await said(p)) }
    await K(1, ['Tab', 'Tab', '"2580'], 1800)
    await K(2, ['Tab', 'Tab', 'Tab', 'Enter'], 1500)
    await K(3, ['ArrowDown', 'Enter'], 1500)
    if (theme === 'light') { await K(4, ['Tab', 'Tab', 'Tab', '"tab'], 300); await K(4, ['Shift+Tab', 'Shift+Tab', 'Tab'], 300); await p.getByPlaceholder('Search the record').focus(); await K(4, ['"gat', 'ArrowDown', 'End'], 600); await K(5, ['Shift+Tab', 'Escape'], 600)
      console.log(await p.getByRole('treeitem').allInnerTexts()); await p.getByRole('button', { name: 'Apps' }).focus() ; await K(6, ['Enter', 700, 'ArrowUp', 'Enter'], 1400) }
    else { await p.getByRole('button', { name: 'Apps' }).focus(); await K(6, ['Enter', 700, 'ArrowLeft', 'Enter'], 1400) }
    await p.getByRole('button', { name: /^Apps/ }).click(); await settle(p, 900); await p.getByRole('dialog').getByText('Shelves').click(); await settle(p, 2000); const b = p.getByRole('button', { name: /^Look at/ }); if (await b.count()) { await b.click(); await settle(p, 1800); await shot(p, t + 7) }
    await p.done()
  }
}
