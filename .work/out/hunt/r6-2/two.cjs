const { go, c, t, k, txt } = require('./util.cjs'); const E = k('Escape')
const shot = (n) => ['shot', (p) => p.screenshot({ path: __dirname + `/${n}.png` }), 0]
const nowhere = (x = 5) => ['away', (p) => p.mouse.click(x, 5)]
module.exports = ({ browser, url }) => go(browser, url, [
 ['lb dlg', 'lbout', [c('[data-pics] button', 'pic', 1500), t('DLG', 1200), shot('lbdlg'), ['html', async (p) => console.log(await p.evaluate(() => { const e = document.querySelector('[data-n=DLG]'), s = getComputedStyle(e), r = e.getBoundingClientRect(); return [s.opacity, s.visibility, r.x, r.y, r.width, r.height, e.innerText, e.checkVisibility({ opacityProperty: true, visibilityProperty: true }), e.outerHTML.slice(0, 200)].join('|') }))], c('text=ShutDLG', 'shut'), E]],
 ['menu in dialog away', 'router', [t('DLG'), t('POP'), t('MENU'), nowhere()]],
 ['menu in pop away', 'router', [t('P2'), t('M2'), nowhere()]],
 ['conf in dlg away', 'conflist', [t('DLG'), t('CC'), nowhere()]],
 ['sheet>ctx', 'ctxin', [t('SHEET'), nowhere()]],
 ['conflist', 'conflist', [t('DLG'), t('CA'), txt('Confirm', 250), ['w', () => {}, 1200], t('CB'), txt('Confirm', 1200), txt('Cancel'), t('CC'), txt('Confirm'), E]],
 ['conflistp', 'conflistp', [t('CA'), k('Tab', 100), k('Enter', 250), ['w', () => {}, 1200], k('Tab', 200), t('CB'), k('Tab', 100), k('Enter', 1200), E, t('CC'), k('Tab', 100), k('Enter'), k('Tab', 200)]],
 ['toast DLG', 'toasts', [t('DLG'), c('[data-toast=DLG]', 'toast', 1000), txt('Undo'), c('[data-toast=DLG]', 'toast', 1000), c('[data-toast=DLG]', 'toast', 1000), shot('toastdlg'), c('[aria-label^=Close]', 'cross', 900), k('F6', 300), E, E]],
 ['toast POP', 'toasts', [t('POP'), c('[data-toast=POP]', 'toast', 1000), txt('Undo'), c('[data-promise=POP]', 'promise', 1500), E]],
 ['toast SHEET', 'toasts', [t('SHEET'), c('[data-toast=SHEET]', 'toast', 1000), txt('Undo'), E]],
 ['slow DLG', 'slow', [t('DLG'), ['type', (p) => p.locator('input[name=email]').last().pressSequentially('a@b.c')], k('Enter', 300), ['w', () => {}, 1200], shot('slow'), k('Enter', 200), E, ['w', () => {}, 1200], t('DLG')]],
 ['slow POP', 'slow', [t('POP'), ['type', (p) => p.locator('input[name=email]').last().pressSequentially('a@b.c')], k('Enter', 300), ['w', () => {}, 1200], txt('Send', 200), nowhere(), ['w', () => {}, 1200], t('POP')]],
 ['slow OK', 'slow', [t('OK'), ['type', (p) => p.locator('input[name=email]').last().pressSequentially('a@b.c')], k('Enter', 300), ['w', () => {}, 1200], E]],
 ...['DLG', 'P2', 'SHEET'].map((x) => ['router ' + x, 'router', [t(x), c('[data-link]', 'link', 1200), t('D3'), E]]),
 ['router DLG>POP>MENU', 'router', [t('DLG'), t('POP'), t('MENU'), ['go', (p) => p.evaluate(() => window.go('two')), 1000], t('P3'), E]],
 ...['NAV', 'DROP'].map((x) => ['router ' + x, 'router', [t(x), txt('Go two', 1200), t('D3'), E]]),
 ['router conf', 'router', [t('CONF'), txt('Confirm', 1200), t('D3'), E]],
 ['router cmd', 'router', [t('CMD'), txt('Go two', 1200), t('D3'), E]],
 ['router ctx', 'router', [['right', (p) => p.locator('[data-row]').click({ button: 'right' })], txt('Go two', 1200), t('D3'), E]],
 ['router sel', 'router', [c('#tt button', 'sel'), txt('Batumi', 1200), t('D3'), E]],
 ['router pics', 'router', [c('[data-pics] button', 'pic', 1000), ['go', (p) => p.evaluate(() => window.go('two')), 1000], t('D3'), E]],
 ['router tour', 'router', [['tour', (p) => p.evaluate(() => window.at('TOUR'))], ['go', (p) => p.evaluate(() => window.go('two')), 1000], t('D3'), E]],
 ], 4)
