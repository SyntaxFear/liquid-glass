const { act, clip, J } = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const S of (process.env.STEP || 'mouse').split(',')) {
    const touch = S === 'touch', keys = S === 'keys', gl = S === 'gl'
    const p = await open('trail/App', { nogl: !gl, touch, ...(touch ? { width: 390, height: 844 } : { width: 1280, height: 800 }) })
    let n = 0; const shot = () => p.screenshot({ path: `${__dirname}/${S}${String.fromCharCode(97 + n++)}.png` })
    const b = (name, o = {}) => p.getByRole(o.role || 'button', { name, exact: o.exact ?? true })
    const hit = async (l) => { try { if (keys) { await l.focus({ timeout: 5000 }); await p.keyboard.press('Enter') } else if (touch) await l.tap({ timeout: 5000 }); else await l.click({ timeout: 5000 }) } catch (e) { console.log('  !! ' + e.message.slice(0, 700).replace(/\n/g, ' ')) } }
    const log = async (w, x) => console.log(w, '·', (await act(p)).replace(/\n+/g, ' '), '·', x ?? '')
    const isl = () => p.locator('[aria-label="Live activities"]').innerText().then((x) => x.replace(/\n+/g, '|')).catch(() => '-')
    const nav = async (name) => { if (touch) { const m = p.getByRole('banner').getByRole('button').or(p.getByRole('button', { name: /menu/i })); await hit(m.last()); await settle(p, 700) } await hit(p.getByRole('link', { name, exact: true }).first()); await settle(p, 800) }
    await settle(p, 1000); await shot()
    // start, look at another section, lap, stop, keep
    await hit(b('Time a run')); await settle(p, 800); await hit(b('Start')); await settle(p, 1500); await log('running'); await hit(b('Lap')); await settle(p, 1200); await hit(b('Lap')); await settle(p, 800); await shot()
    await p.keyboard.press('Escape'); await settle(p, 800); await log('sheet shut', await isl())
    await hit(p.getByRole('combobox', { name: 'Where' })); await settle(p, 500); await (keys ? p.keyboard.type('Ber').then(() => settle(p, 200)).then(() => p.keyboard.press('Enter')) : hit(p.getByRole('option', { name: 'Bergen' }))); await settle(p, 300); await shot(); await settle(p, 1500); await log('bergen', await isl()); await shot()
    await hit(b('Rain in Bergen')); await settle(p, 700); await shot(); await p.keyboard.press('Escape'); await settle(p, 600); await log('esc')
    await hit(p.getByRole('button', { name: /^Run/ })); await settle(p, 700); await hit(p.getByRole('dialog').getByRole('button', { name: 'Open' })); await settle(p, 900); await log('sheet from island', (await p.getByRole('dialog').count()) + ' dialogs'); await shot()
    await hit(b('Stop')); await settle(p, 500); const t1 = await p.getByRole('timer').innerText(); await log('stopped', t1 + ' isl ' + await isl())
    await hit(b('Start')); await settle(p, 900); const t2 = await p.getByRole('timer').innerText(); await hit(b('Stop')); await settle(p, 300); console.log('on again', t1, t2, await p.getByRole('timer').innerText())
    await hit(b('Keep it')); await settle(p, 900); await log('kept', await p.locator('[data-runs]').innerText()); await shot()
    await hit(b('Time a run')); await settle(p, 900); console.log('fresh', (await p.getByRole('dialog').innerText()).replace(/\n+/g, '|')); await p.keyboard.press('Escape'); await settle(p, 700)
    // dark
    await hit(b('Switch to dark')); await settle(p, 500); await log('dark', await p.evaluate(() => document.documentElement.dataset.theme))
    await nav('People'); await log('people', await isl()); await shot()
    const st = async () => (await p.getByRole('button', { name: /^Follow / }).evaluateAll((a) => a.map((x) => x.getAttribute('aria-label') + '=' + x.getAttribute('aria-pressed') + '/' + x.innerText.replace(/\n+/g, ',')))).join(' ; ')
    console.log(await st())
    const top = p.getByRole('group', { name: 'Requests' })
    await hit(p.getByRole('button', { name: 'Follow Nino Kapanadze' }).last()); await settle(p, 700); console.log('nino', await st())
    await hit(b('Join')); await settle(p, 900); await log('joined', await st()); await hit(b('Next card')); await settle(p, 800); await log('next')
    await hit(p.getByRole('button', { name: 'Follow Emre Demir' }).last()); await settle(p, 200); console.log('emre at once', await st()); await settle(p, 1200); console.log('emre refused', await st()); await shot()
    await hit(b('Undo').first()); await settle(p, 900); await log('undo', await st()); await shot()
    for (let i = 0; i < 3; i++) { await hit(b('Join').last()); await settle(p, 800) } await log('all', await p.evaluate(() => document.body.innerText.includes('All answered'))); await shot()
    await hit(b('Tomás Rivera')); await settle(p, 800); await hit(p.getByRole('dialog').getByRole('button', { name: /^Follow/ })); await settle(p, 800); await shot(); await hit(p.getByRole('dialog').getByRole('button', { name: 'Close', exact: true })); await settle(p, 700); await log('closed', await st())
    // talk
    await nav('Talk'); await shot()
    const box = p.getByRole('textbox').first(); await box.fill('fail'); await hit(b('Send')); await settle(p, 1100); await log('fail', J(await p.getByRole('textbox').first().inputValue()) + (await p.getByRole('region').last().innerText()).slice(0, 200).replace(/\n+/g, '|'))
    await hit(p.getByRole('button', { name: /^Reply/ }).first()); await settle(p, 600); await p.keyboard.type('Me too'); await hit(p.getByRole('article').getByRole('button', { name: /^Send/ })); await settle(p, 1300); await log('reply sent'); await shot()
    await hit(p.getByRole('button', { name: /more/i }).last()); await settle(p, 600); await (keys ? p.keyboard.type('Del').then(() => settle(p, 200)).then(() => p.keyboard.press('Enter')) : hit(p.getByRole('menuitem', { name: 'Delete' }))); await settle(p, 800); await shot(); await log('asks'); await hit(b('Cancel')); await settle(p, 700); await log('cancelled')
    await hit(p.getByRole('button', { name: /more/i }).last()); await settle(p, 600); await (keys ? p.keyboard.type('Del').then(() => settle(p, 200)).then(() => p.keyboard.press('Enter')) : hit(p.getByRole('menuitem', { name: 'Delete' }))); await settle(p, 800); await hit(b('Delete it')); await settle(p, 1000); await log('deleted', (await p.getByRole('article').count()) + ' left')
    await nav('Today'); await settle(p, 1200); await log('back', await isl()); await shot(); const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(S + ' no wider', w <= 0, w)
    await p.done()
  }
}
