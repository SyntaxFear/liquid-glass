const R = require('./rig.cjs')
module.exports = async ({ open, ok, settle }) => {
 for (const [N, W] of [['w', { width: 1280, height: 860 }], ['p', { width: 390, height: 844, touch: true }]]) {
  const go = async (S, fn) => { if (process.env.S && !process.env.S.includes(S)) return; const p = await open('logic/' + S, { ...W, nogl: true, wait: 1200 }); await R.count(p); const hit = (l) => (N === 'p' ? l.tap() : l.click()), b = (name, o) => p.getByRole('button', { name, ...o }), t = (s) => p.locator(s).innerText(); try { await fn(p, hit, b, t) } catch (e) { ok(`${S} ${N} ran`, false, e.message.slice(0, 500)); await p.screenshot({ path: R.D + `/fail-${S}-${N}.png` }) } ; const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(`${S} ${N}: no wider than the page`, wide <= 0, String(wide)); await p.done() }
  await go('Home', async (p, hit, b, t) => {
    await hit(b('Add Mumbai')); await settle(p, 500); await R.gone(p, 'Tokyo', N === 'p'); await settle(p, 900)
    await hit(b(/^Mail/)); await hit(b(/^Notes/)); await settle(p, 500); await hit(b('Close Notes')); await settle(p, 500); await hit(b('Let Mina call')); await settle(p, 700); await hit(b('Answer', { exact: true })); await hit(b(/^Music/)); await settle(p, 1500); await hit(b(/Call with Mina/).first()); await settle(p, 600); await hit(b('Hang up')); await settle(p, 900)
    await R.fresh(p, ok, 'L-home-' + N)
  })
  await go('Club', async (p, hit, b, t) => {
    const f = b('Follow Harbour walkers'); await hit(f); await settle(p, 800); ok('members +1', await t('[data-members]') === '4,121 members'); await hit(f); await settle(p, 800); ok('members back', await t('[data-members]') === '4,120 members'); await hit(f); await settle(p, 800)
    const l = b(/^Like Kazbegi/); await hit(l); await settle(p, 500); await hit(l); await hit(l); await settle(p, 500); ok('liked', await l.getAttribute('aria-pressed') === 'true'); await hit(b(/^Like Batumi/)); await hit(b(/^Like Borjomi/)); await hit(b(/^Like Mestia/)); await settle(p, 600)
    console.log(await p.getByRole('button', { name: /^Like/ }).evaluateAll((l) => l.map((e) => e.textContent + '/' + e.getAttribute('aria-pressed')).join(' ; ')))
    await hit(b('Add a photo')); await settle(p, 500); await hit(b('Add a photo')); await settle(p, 500); await hit(b('Remove the first')); await settle(p, 900)
    await hit(b('Share')); await settle(p, 900); await hit(b(/Omar Haddad/)); await settle(p, 1100); ok('sheet stays after a failure', await p.getByRole('dialog').count() === 1); await hit(b(/Ana Beridze/)); await settle(p, 1700); ok('sheet gone', await p.getByRole('dialog').count() === 0); ok('sent', await t('[data-sent]') === 'Sent to Ana Beridze')
    await hit(b('Share')); await settle(p, 900); console.log('again:', (await p.getByRole('dialog').innerText()).replace(/\n/g, ' | ')); await p.keyboard.press('Escape'); await settle(p, 800)
    await p.reload(); await settle(p, 1500); await R.count(p); await R.fresh(p, ok, 'L-club-' + N)
    await hit(p.getByText('Walkers', { exact: true }).last()); await settle(p, 700); await hit(b('I walked 20 km')); await settle(p, 300); await hit(b('I walked 20 km')); await settle(p, 1500); await hit(b('Yuki leaves')); await settle(p, 1200)
    await R.fresh(p, ok, 'L-walkers-' + N)
  })
  await go('Shop', async (p, hit, b, t) => {
    const all = async () => (await p.locator('main').last().innerText()).replace(/\n+/g, ' | ')
    await p.getByRole('textbox', { name: 'Code' }).fill('nope'); await hit(b('Apply')); await settle(p, 400); await p.getByRole('textbox', { name: 'Code' }).fill('hello'); await hit(b('Apply')); await settle(p, 600)
    await hit(b(/increase|more|plus|add/i).first()); await settle(p, 900); console.log(await all())
    await hit(p.getByRole('combobox').first()); await settle(p, 600); await hit(p.getByRole('option', { name: 'By post' })); await settle(p, 900); await hit(b(/remove.*programme/i)); await settle(p, 1300); console.log(await all())
    await R.fresh(p, ok, 'L-cart-' + N)
    await hit(b(/check ?out/i)); await settle(p, 1300); console.log(await all()); await settle(p, 1500); await hit(b('Back to the cart')); await settle(p, 800); await hit(b(/check ?out/i)); await settle(p, 900); await settle(p, 1500); console.log(await all()); await settle(p, 500)
    await hit(b('Use it')); await settle(p, 500); await hit(b('Not used after all')); await settle(p, 500); await hit(b('Use it')); await settle(p, 900); await R.fresh(p, ok, 'L-done-' + N)
    await hit(b('Buy more')); await settle(p, 800); for (const w of [/remove.*harbour/i, /remove.*programme/i]) { await hit(b(w)); await settle(p, 1300) } console.log(await all()); await hit(b('Fill it again')); await settle(p, 900); await R.fresh(p, ok, 'L-again-' + N)
  })
  await go('Desk', async (p, hit, b, t) => {
    await hit(p.getByRole('tab', { name: /The house/ })); await settle(p, 900); await hit(b('Add a task')); await settle(p, 600); await hit(b('Add a task')); await settle(p, 600); await hit(b('Take the last away')); await settle(p, 900)
    await R.fresh(p, ok, 'L-plan-' + N)
    await hit(b(/new|add/i).first()); await settle(p, 800); console.log(await p.getByRole('tab').evaluateAll((l) => l.map((e) => (e.getAttribute('aria-label') ?? e.textContent) + '/' + e.getAttribute('aria-selected')).join(' ; ')))
    await R.fresh(p, ok, 'L-note-' + N)
    await hit(p.getByRole('tab', { name: /Cover/ })); await settle(p, 800); await hit(b('Evening').first()); await settle(p, 700); await R.fresh(p, ok, 'L-cover-' + N)
  })
 }
}
