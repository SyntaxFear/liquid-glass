const { act, clip, J } = require('./lib.cjs')
const shot = (p, n) => p.screenshot({ path: __dirname + '/' + n + '.png' })
module.exports = async ({ open, ok, settle }) => {
  for (const S of (process.env.STEP || 'mouse').split(',')) {
    const touch = S === 'touch', keys = S === 'keys', gl = S === 'gl'
    const p = await open('bank2/App', { nogl: !gl, touch, theme: gl ? 'dark' : 'light', ...(touch ? { width: 390, height: 844 } : { width: 1280, height: 800 }) })
    await clip(p)
    const b = (name, o = {}) => p.getByRole(o.role || 'button', { name, exact: o.exact ?? true })
    const hit = async (l) => { if (keys) { await l.focus(); await p.keyboard.press('Enter') } else if (touch) await l.tap(); else await l.click() }
    const isl = () => p.locator('[aria-label="Live activities"]').innerText().then((x) => x.replace(/\n+/g, '|')).catch(() => '-')
    await hit(b('Continue with email')); await settle(p, 1200)
    await p.locator('input').first().focus(); await p.keyboard.type('2580'); await settle(p, 1300)
    ok(S + ' in', await b('New pot').isVisible())
    // delete + undo while icon pane open earlier
    await hit(b('Delete Home')); await settle(p, 600); console.log('after delete', await act(p)); await hit(b('Undo')); await settle(p, 700); console.log('after undo', (await p.locator('[data-pot]').evaluateAll((a) => a.map((x) => x.dataset.pot))).join(), await act(p))
    await hit(p.getByRole('tab', { name: 'Pay' })); await settle(p, 400)
    await hit(p.getByRole('combobox', { name: /From/ })); await settle(p, 500); await hit(p.getByRole('option', { name: 'Home' })); await settle(p, 500)
    const pad = p.locator('[aria-label="Amount"]')
    await b('4').focus(); await p.keyboard.type('123456.789'); await settle(p, 100); console.log('typed', await p.locator('output').first().innerText())
    for (let i = 0; i < 8; i++) await p.keyboard.press('Backspace'); await p.keyboard.type('12.5'); console.log('typed', await p.locator('output').first().innerText())
    const send = p.getByRole('button', { name: /^Send \$/ })
    await hit(send); await settle(p, 700); console.log('isl', await isl())
    await hit(p.getByRole('button', { name: /^Sending to/ })); await settle(p, 700)
    // leave with it open: tab
    await hit(p.getByRole('tab', { name: 'Me' })).catch((e) => console.log('tab under open island', e.message.slice(0, 200))); await settle(p, 700)
    console.log('Me selected?', await p.getByRole('tab', { selected: true }).innerText(), 'dialogs', await p.getByRole('dialog').count())
    await hit(p.getByRole('tab', { name: 'Me' })); await settle(p, 500)
    if (await p.getByRole('radio', { name: 'Dark' }).count()) { if (keys) { await p.getByRole('radio', { name: /System/ }).focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight') } else await hit(p.getByRole('radio', { name: 'Dark' })); await settle(p, 500); console.log('theme', await p.evaluate(() => document.documentElement.dataset.theme), await act(p)) }
    await shot(p, S + 'a')
    await settle(p, 2600); console.log('toast', await p.evaluate(() => document.body.innerText.includes('Sent')), await isl()); await shot(p, S + 'b')
    await hit(b('Receipt')); await settle(p, 900); await shot(p, S + 'c'); console.log('receipt', (await p.getByRole('dialog').first().innerText()).replace(/\n+/g, '|'), await act(p))
    await hit(p.getByRole('dialog').getByRole('button', { name: /Copy/ })); await settle(p, 300); console.log('copied', J(await p.evaluate(() => window.copied)))
    await hit(b('Done')); await settle(p, 700); console.log('after', await act(p))
    await hit(p.getByRole('tab', { name: 'Past' })); await settle(p, 400); await hit(b('Receipt Ana')); await settle(p, 700); await p.keyboard.press('Escape'); await settle(p, 600); console.log('esc', await act(p))
    // a failing one, and lock meanwhile
    await hit(p.getByRole('tab', { name: 'Pay' })); await settle(p, 400); await p.getByRole('textbox', { name: 'To' }).fill('Nobody')
    await hit(p.getByRole('combobox', { name: /From/ })); await settle(p, 500); await hit(p.getByRole('option', { name: 'Trip' })); await settle(p, 500); await b('7').focus(); await p.keyboard.type('7'); await hit(send); await settle(p, 300)
    await hit(p.getByRole('tab', { name: 'Me' })); await settle(p, 300); await hit(b('Lock')); await settle(p, 700); await shot(p, S + 'd'); await hit(p.locator('[role=alertdialog],[role=dialog]').getByRole('button', { name: 'Lock' })).catch((e) => console.log(e.message.slice(0, 300))); await settle(p, 800); console.log('locked', await act(p), await isl())
    for (const d of '25') await hit(b(d)); await settle(p, 3500); await shot(p, S + 'e'); console.log('failed said', await p.evaluate(() => document.body.innerText.includes('It came back')), await isl())
    await hit(b('8')); await hit(b('0')); await settle(p, 1200); await hit(p.getByRole('tab', { name: 'Pots' })); await settle(p, 400); console.log('pots', (await p.locator('[data-pot]').allInnerTexts()).join('|').replace(/\n+/g, ' ')); await shot(p, S + 'f')
    await p.done()
  }
}
