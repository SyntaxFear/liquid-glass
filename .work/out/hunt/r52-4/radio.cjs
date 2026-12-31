const { act } = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const S of (process.env.STEP || 'mouse').split(',')) {
    const touch = S === 'touch', keys = S === 'keys', gl = S === 'gl'
    const p = await open('radio/App', { nogl: !gl, touch, ...(touch ? { width: 390, height: 844 } : { width: 1280, height: 800 }), theme: process.env.THEME || 'light' })
    let n = 0; const shot = () => p.screenshot({ path: `${__dirname}/${S}${String.fromCharCode(97 + n++)}.png` })
    const b = (name, o = {}) => p.getByRole(o.role || 'button', { name, exact: o.exact ?? true })
    const hit = async (l) => { try { if (keys) { await l.focus({ timeout: 5000 }); await p.keyboard.press('Enter') } else if (touch) await l.tap({ timeout: 5000 }); else await l.click({ timeout: 5000 }) } catch (e) { console.log('  !! ' + e.message.slice(0, 700).replace(/\n/g, ' ')) } }
    const log = async (w, x) => console.log(w, '·', (await act(p)).replace(/\n+/g, ' '), '·', x ?? '')
    const tabs = () => p.getByRole('tab').evaluateAll((a) => a.map((x) => (x.getAttribute('aria-selected') === 'true' ? '*' : '') + (x.getAttribute('aria-label') || x.innerText).replace(/\n+/g, ' ')).join(' ; '))
    const text = async (l) => (await l.innerText().catch(() => '-')).replace(/\n+/g, '|').slice(0, 300)
    const show = () => p.evaluate(() => JSON.stringify(window.shows.map((s) => [s.name, s.tracks.join(), s.length / 60000])))
    await shot(); await log('start', await tabs()); await settle(p, 900)
    // second tab: send too early
    await hit(b('Late letters', { role: 'tab' }), 1); await settle(p, 500); await hit(b('Save')); await settle(p, 700); await log('early', await text(p.locator('form'))); await shot()
    // transfer
    const opt = (n) => p.getByRole('option', { name: n }).first()
    if (keys) { await p.getByRole('listbox', { name: 'Shelf' }).focus(); await p.keyboard.press('Space'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Space') } else { await hit(opt(/Sea shanty/)); await hit(opt(/News at six/)) }
    await hit(b('Add')); await settle(p, 900); await log('moved', await show()); await shot()
    await p.getByRole('textbox', { name: /filter/i }).or(p.getByRole('searchbox')).first().fill('la').catch((e) => console.log('nofilter', e.message.slice(0, 200))); await settle(p, 400)
    // duration
    const hrs = p.getByRole('listbox').filter({ hasNot: p.locator('zzz') }); console.log('listboxes', await hrs.evaluateAll((a) => a.map((x) => x.getAttribute('aria-label') + '/' + x.tabIndex).join(' ; ')))
    const m = p.getByRole('listbox', { name: /min/i }); if (keys || touch) { await m.focus(); await p.keyboard.press('ArrowDown') } else { const bb = await m.boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2 - 60, { steps: 6 }); await settle(p, 100); await p.mouse.up() }
    await settle(p, 1200); await log('turned', await show()); await shot()
    await hit(b('Save')); await settle(p, 300); console.log('saving', await tabs()); await shot(); await settle(p, 1300); await log('saved', await tabs())
    // rename and refuse
    await p.getByRole('textbox', { name: 'Name' }).fill('Pirate'); await hit(b('Save')); await settle(p, 1500); await log('refused', await tabs() + ' ' + await text(p.locator('form')))
    // close unsaved
    await p.getByRole('tab', { selected: true }).focus(); await p.keyboard.press('Delete'); await settle(p, 700); await log('asks', await text(p.getByRole('alertdialog'))); await hit(b('Keep it')); await settle(p, 700); await log('kept', await tabs())
    await p.getByRole('tab', { selected: true }).focus(); await p.keyboard.press('Delete'); await settle(p, 700); await hit(b('Close it')); await settle(p, 800); await log('closed', await tabs()); await shot()
    // archive
    await hit(b(/^Archive/)); await settle(p, 1500); await log('archive', await text(p.locator('[data-n]'))); await shot()
    await hit(b('To the oldest')); await settle(p, 900); await log('oldest', (await p.getByRole('list', { name: 'Recordings' }).innerText()).split('\n').slice(-3).join('|')); await p.getByRole('textbox', { name: 'Find a recording' }).fill('mill 3'); await settle(p, 800); await log('found', await text(p.locator('[data-n]')) + ' ' + (await p.getByRole('list', { name: 'Recordings' }).innerText()).slice(0, 60)); await shot()
    await p.getByRole('textbox', { name: 'Find a recording' }).fill('zz'); await settle(p, 500); await shot(); await p.getByRole('textbox', { name: 'Find a recording' }).fill('mill 3'); await settle(p, 600)
    await hit(p.getByRole('button', { name: /^Open Old/ }).nth(1)); await settle(p, 1000); await log('opened', await tabs()); await shot()
    await hit(b(/^Archive/)); await settle(p, 1500); console.log('again', await p.getByRole('textbox', { name: 'Find a recording' }).inputValue(), await text(p.locator('[data-n]'))); await p.keyboard.press('Escape'); await settle(p, 700); await log('esc')
    // mixer
    await hit(b(/^Mixer/)); await settle(p, 900); await log('mixer', await p.getByRole('meter').getAttribute('aria-valuetext')); await hit(b('On air')); await settle(p, 2700); await log('air', await p.getByRole('meter').getAttribute('aria-valuetext')); await shot(); await hit(b('Close')); await settle(p, 800); await log('dock', await p.getByRole('toolbar', { name: 'Tools' }).getByRole('button').evaluateAll((a) => a.map((x) => x.getAttribute('aria-label') || x.innerText).join(';')))
    await hit(b(/^Phone/)); await settle(p, 1500); await log('phone', await text(p.getByRole('region', { name: /notif/i }).first())); await shot()
    // dark, word cloud, heatmap
    await hit(b('Switch to dark')); await settle(p, 500)
    await hit(p.getByRole('combobox', { name: /Listeners wrote/ })); await settle(p, 500); if (keys) { await p.keyboard.type('Eve'); await settle(p, 200); await p.keyboard.press('Enter') } else await hit(b('Evening', { role: 'option' })); await settle(p, 1400); await shot()
    const hm = p.getByLabel('Listeners by the hour').first(); await hm.scrollIntoViewIfNeeded(); const h = await hm.boundingBox(); if (touch) await p.touchscreen.tap(h.x + h.width / 2, h.y + 60); else if (keys) { await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight') } else await p.mouse.move(h.x + h.width / 2, h.y + 60); await settle(p, 700); await log('heat', await text(p.locator('[data-cell]'))); await shot()
    // new tab, close all
    await hit(b(/new|add tab|open/i, { exact: false }).first().or(p.getByRole('button', { name: 'New tab' })).first()); await settle(p, 800); await log('new', await tabs()); await shot()
    for (let i = 0; i < 4; i++) { const t = p.getByRole('tab', { selected: true }); if (!(await t.count())) break; await t.focus(); await p.keyboard.press('Delete'); await settle(p, 600); if (await b('Close it').count()) { await hit(b('Close it')); await settle(p, 700) } await log('del', await tabs()) }
    await shot(); const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(S + ' no wider', w <= 0, w); await p.done()
  }
}
