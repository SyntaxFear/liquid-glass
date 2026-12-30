const { stale } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => { const phone = process.env.PHONE, gl = !!process.env.GL, theme = process.env.TH ?? 'light', w = gl ? 2200 : 700
  for (const s of (process.env.S ?? 'Trip Group').split(' ')) {
    const p = await open('screen/' + s, { ...(phone ? { width: 390, height: 844, touch: true } : { width: 1280, height: 800 }), theme, nogl: !gl, wait: gl ? 4000 : 1200, timeout: 40000 }), at = (n, r = 'button') => p.getByRole(r, { name: n }).first(), hit = async (l) => { await (phone ? l.tap() : l.click()); await settle(p, w) }, text = (q) => p.locator(q).first().innerText()
    const look = async (n) => { if (!phone) await p.mouse.move(2, 790); await settle(p, gl ? 2500 : 300); if (gl) { const [d, m] = await stale(p, settle, `${__dirname}/pic-${s}-${n}`); ok(`${s} ${n}: the glass shows what lies behind it`, d < 80, `${d} px, most ${m}`) } else if (process.env.PIC) await p.screenshot({ path: `${__dirname}/pic-${s}-${n}.png` }); const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(`${s} ${n}: no wider than the page`, over <= 0, over) }
    if (s === 'Trip') {
      await hit(p.getByRole('button', { name: /dismiss|close/i }).first()); if (gl) await look('banner gone')
      await hit(at('To', 'combobox')); await p.keyboard.type('lis'); await settle(p, w); await p.keyboard.press('Enter'); await settle(p, w); ok('Lisbon', (await at('To', 'combobox').inputValue()) === 'Lisbon', await at('To', 'combobox').inputValue())
      if (!gl) { await hit(p.locator('[aria-label="Speed"],[role=combobox]').filter({ hasText: 'Standard' }).first()); await hit(at('Express', 'option')); await at(/Nights/, 'slider').focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await settle(p, w); ok('five nights', /\$500/.test(await text('#total')), await text('#total')) }
      await hit(at('Next')); await hit(p.getByText('Meals')); await hit(p.getByText('News')); await at('Note', 'textbox').fill('One\nTwo\nThree\nFour\nFive\nSix'); await settle(p, w); await look('extras')
      await hit(at('Next')); const sum = await text('#sum'); ok('the sum is true', gl ? /Lisbon, standard, 3 nights, meals, news/.test(sum) : /Lisbon, express, 5 nights, meals, news/.test(sum), sum)
      await hit(at('Previous')).catch(() => hit(at(/back|prev/i))); ok('the note is kept', (await at('Note', 'textbox').inputValue()).startsWith('One'), ''); await hit(p.getByText('Meals')); await hit(at('Next')); ok('meals off again', !/meals/.test(await text('#sum')), await text('#sum'))
      await hit(at('Book')); ok('booked, 100', /100/.test(await at('Done', 'progressbar').getAttribute('aria-valuenow')), ''); ok('a toast', await p.getByText('Undo').first().isVisible(), ''); await look('booked')
      await hit(at('Start over')); await hit(at('Clear all')); ok('empty again', (await at('To', 'combobox').inputValue()) === '' && /\$300/.test(await text('#total')), await text('#total')); await settle(p, 1500); await look('over')
    } else {
      await settle(p, 800); ok('245', (await text('#sum')) === '$245', await text('#sum')); await look('come')
      await hit(at('Add guest')); ok('255, four', (await text('#sum')) === '$255' && (await p.getByText('4 guests').count()) === 1, await text('#sum'))
      await hit(at('No reminder')); await hit(at('Tonight')); ok('Tonight', await at('Tonight').isVisible(), '')
      await hit(p.getByRole('button', { name: /Kwame/ }).first()); await hit(at('More')); await hit(at('Remove chosen', 'menuitem')); ok('175 without Kwame', (await text('#sum')) === '$175', await text('#sum')); await hit(at('More')); await hit(at('Turn round', 'menuitem')); ok('turned', /Guest 1/.test(await p.locator('tbody tr').first().innerText()), '')
      if (!phone) { await at('Info').hover(); await settle(p, 1200); ok('tooltip', await p.getByText('All in dollars').first().isVisible(), '') }
      await hit(at('Settings')); await hit(p.getByText('Quiet', { exact: true })); await hit(at('Done')); ok('quiet', (await p.getByText('3 guests, quiet').count()) === 1, ''); await hit(at(/play/i)); await settle(p, 3000); ok('played to its end', await at(/play/i).isVisible(), ''); await look('end')
    }
    await p.done() } }
