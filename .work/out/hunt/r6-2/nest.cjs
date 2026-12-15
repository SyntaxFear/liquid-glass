const { go, c, t, k, txt } = require('./util.cjs'); const E = k('Escape')
module.exports = ({ browser, url }) => {
 const st = (i) => ['step' + i, (p) => p.evaluate((i) => window.step(i), i)]
 return go(browser, url, [
 ['tour>pop', 'tourout', [c('[data-go]', 'go'), t('POP'), ['type', (p) => p.keyboard.type('hi')], E, t('POP'), c('[data-glass-tour-next]', 'next'), t('DLG'), E, c('[data-glass-tour-next]', 'next'), t('MENU'), txt('Copy'), t('MENU'), E, E]],
 ['tour>rest', 'tourout', [c('[data-go]', 'go'), st(3), c('#d button', 'select'), txt('Batumi'), st(4), t('CONF'), txt('Confirm'), t('CONF'), txt('Cancel'), st(5), c('[data-pics] button', 'pic', 1200), E, E]],
 ['tour in dialog', 'tourin', [t('DLG'), t('HELP'), txt('Show me around', 1000), c('[data-glass-tour-next]', 'next'), c('[data-glass-tour-next]', 'done'), t('HELP'), txt('Show me around', 1000), E, E]],
 ['lb out', 'lbout', [c('[data-pics] button', 'pic', 1200), t('MENU'), txt('Rename'), t('MENU'), E, t('CONF'), txt('Confirm'), t('POP'), ['type', (p) => p.keyboard.type('hi')], k('Enter'), E], { viewport: { width: 1000, height: 760 } }],
 ['lb out2', 'lbout', [c('[data-pics] button', 'pic', 1200), t('DLG'), E, t('POP'), E, c('[data-toast]', 'toast', 1200), txt('Undo'), E, E]],
 ['lb in dlg', 'lbin', [t('DLG'), c('[data-pics] button', 'pic', 1200), k('ArrowLeft'), E, E]],
 ['lb in pop', 'lbpop', [t('POP'), c('[data-pics] button', 'pic', 1200), k('ArrowLeft'), E, E]],
 ['lb in sheet', 'lbsheet', [t('SHEET'), c('[data-pics] button', 'pic', 1200), E, E]],
 ...['Rename dialog', 'Open sheet', 'Say toast', 'Show tour', 'Go to notes'].map((x) => ['cmd>' + x, 'cmdout', [t('CMD'), txt(x, 1200), E, t('CMD'), E]]),
 ['cmd>fail', 'cmdout', [t('CMD'), txt('Fail slowly', 300), ['w', () => {}, 900], E]],
 ['cmd keys', 'cmdkeys', [t('DLG'), k('Control+k'), E, k('Control+j'), E, t('POP'), k('Control+k'), E, E, t('MENU'), k('Control+k'), E, k('Control+k'), k('Control+k'), k('Control+j')]],
 ...['Rename', 'Share', 'Copy', 'Delete'].map((x) => ['ctx>' + x, 'ctxout', [['right', (p) => p.locator('[data-row]').click({ button: 'right' })], txt(x, 1000), E, ['right', (p) => p.locator('[data-row]').click({ button: 'right' })], E]]),
 ...['DLG', 'POP', 'SHEET'].map((x) => ['ctx in ' + x, 'ctxin', [t(x), ['right', (p) => p.locator(`[data-row=${x}]`).click({ button: 'right' })], txt('Copy'), ['right', (p) => p.locator(`[data-row=${x}]`).click({ button: 'right' })], ['away', (p) => p.mouse.click(5, 5)], ['right', (p) => p.locator(`[data-row=${x}]`).click({ button: 'right' })], E, E]]),
 ['ctx pic', 'ctxpic', [['right', (p) => p.locator('[data-pics] button').first().click({ button: 'right' })], txt('Save'), c('[data-pics] button', 'pic', 1200), E]],
 ]) }
