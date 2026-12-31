const { focus, pic, show } = require('./lib.cjs'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  // Theme tab: the picker in a form, by keys; then its pane with a finger and a mouse
  for (const o of [{ width: 1280, height: 800 }, { width: 390, height: 844, touch: true }]) {
    const p = await open('studio/Studio', { nogl: true, ...o, wait: 1300 }), act = (l) => o.touch ? l.tap() : l.click(), b = (n) => p.getByRole('button', typeof n === 'string' ? { name: n, exact: true } : { name: n })
    const say = async (n) => console.log(n, '| focus', await focus(p), '|', J(await show(p)).slice(0, 200)), L = () => p.evaluate(() => JSON.stringify(window.L)), css = () => p.locator('main form button').first().evaluate((e) => (e.outerHTML.match(/(linear|radial|conic)-gradient\([^;"]*\)/) ?? [''])[0].replace(/&quot;/g, ''))
    const T = (n) => p.getByRole('tab', { name: n })
    await act(T('Theme')); await settle(p, 900); await act(b(/^Base/).or(p.locator('main form button').first()).first()); await settle(p, 900); await say('open'); await pic(p, 't0' + o.width)
    const S = p.getByRole('dialog').getByRole('slider'); console.log(J(await S.evaluateAll((a) => a.map((e) => e.getAttribute('aria-label') + '=' + (e.getAttribute('aria-valuetext') ?? e.value)))))
    const bar = await S.first().boundingBox(); console.log(J(bar))
    // press between the two drops for one more colour, drag it, delete it by its button
    const dlg = p.getByRole('dialog'); const box = await dlg.boundingBox(); const first = await S.nth(0).boundingBox(), second = await S.nth(1).boundingBox(); const mx = (first.x + first.width / 2 + second.x + second.width / 2) / 2, my = first.y + first.height / 2
    if (o.touch) await p.touchscreen.tap(mx, my); else await p.mouse.click(mx, my); await settle(p, 400); console.log('three', await css()); await say('added')
    await act(dlg.getByRole('button', { name: /remove|delete/i }).first()); await settle(p, 300); console.log('two', await css()); await say('deleted')
    await p.keyboard.press('Escape'); await settle(p, 700); await say('shut'); await act(b('Set')); await settle(p, 900); console.log(await L()); await act(b('Reset')); await settle(p, 400); console.log('reset', await css())
    await act(b('Title')); await settle(p, 700); await say('hotspot'); await act(T('Covers')); await settle(p, 900); await say('covers, one press'); if (await p.getByText('Set in white.').count()) await act(T('Covers')); await settle(p, 700)
    await act(b('New')); await settle(p, 900)
    if (!o.touch) { // the sketch by keys
      const to = async (re, key = 'Tab') => { for (let i = 0; i < 25; i++) { await p.keyboard.press(key); if (re.test(await focus(p))) return } ok('reach ' + re, false) }
      await to(/Sheet/); await p.keyboard.press('Space'); for (let i = 0; i < 6; i++) await p.keyboard.press('Shift+ArrowRight'); await p.keyboard.press('Space'); await settle(p, 300); console.log('key line', await p.evaluate(() => window.edit.ink.strokes.length)); await p.keyboard.press('Control+z'); await settle(p, 200); console.log('ctrl z', await p.evaluate(() => window.edit.ink?.strokes.length ?? 0)); await p.keyboard.press('Control+Shift+z'); await settle(p, 200); console.log('redo', await p.evaluate(() => window.edit.ink?.strokes.length))
      await p.keyboard.press('Space'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Escape'); await settle(p, 500); await say('escape in a line'); console.log(await p.evaluate(() => window.edit.ink?.strokes.length)); await p.keyboard.press('Escape'); await settle(p, 600); await say('escape'); await p.keyboard.press('Escape'); await settle(p, 600); await say('again'); await to(/Name|INPUT/); await p.keyboard.type('Keys'); await p.keyboard.press('Enter'); await settle(p, 900); await say('refused'); await p.keyboard.press('Enter'); await settle(p, 400); await p.keyboard.type('!'); await p.keyboard.press('Enter'); await settle(p, 1300); await say('kept'); console.log(await L())
    } await p.done()
  }
}
