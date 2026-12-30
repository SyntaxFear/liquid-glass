const { twin, idle, S, shot } = require('./lib7.cjs')
const LAST = ['notice','flip','lock','unlock','lock, a minute, theme, open with code']
module.exports = async ({ open, ok }) => {
  const theme = process.env.TH ?? 'light', touch = !!process.env.TOUCH, P = process.env.P ?? 'home'
  const p = await open('phone/Phone', { theme, touch, width: touch ? 390 : 1280, height: touch ? 844 : 800, wait: 2500 })
  const b = (n) => p.getByRole('button', { name: n, exact: true })
  const hit = (l) => (touch ? l.tap() : l.click())
  const t = async (n, act) => { try { if (!(process.env.TW ?? 'LAST').split(',').some((x) => n.includes(x) || (x === 'LAST' && LAST.includes(n)))) { await act(); await p.waitForTimeout(700); return } await twin(p, `phone-${theme}${touch ? '-touch' : ''} ${n}`, act) } catch (e) { console.log('ERR', n, e.message.slice(0, 500)) } }
  if (P === 'home') {
    await shot(p, 'phone0-' + theme + touch)
    await t('plane', () => hit(b('Aeroplane mode')))
    await t('wifi+torch', async () => { await hit(b('Aeroplane mode')); await hit(b('Wi-Fi')); await hit(b('Torch')); await hit(b(/Focus/)) })
    await t('slider', async () => { const r = await p.getByRole('slider', { name: 'Volume' }).locator('xpath=ancestor-or-self::*[1]').boundingBox(); await p.getByRole('slider', { name: 'Volume' }).focus(); for (let i = 0; i < 6; i++) await p.keyboard.press('ArrowUp') })
    await t('sky', () => hit(b('Camera')))
    await t('charge', () => hit(b('Charge')))
    await t('minute', () => hit(b('A minute')))
    await t('notice', () => hit(b('Notice')))
    await t('flip', () => hit(b('Turn over')))
    await shot(p, 'phone1-' + theme + touch); console.log(JSON.stringify(await S(p)))
    await idle(p, ok, 'phone')
  }
  if (P === 'music') {
    await hit(p.getByRole('radio', { name: 'Music' })); await p.waitForTimeout(1500)
    await t('remove', async () => { if (touch) return p.evaluate(() => window.put((was) => ({ ids: was.ids.slice(1) }))); await hit(p.getByRole('button', { name: /^More/ }).first()); await p.waitForTimeout(700); await hit(p.getByRole('menuitem', { name: 'Remove' })) })
    await t('all', () => hit(b('All songs')))
    await t('lock', () => hit(b('Lock'))); await shot(p, 'lock-' + theme + touch)
    const open_ = async () => { const s = p.getByRole('slider').last(); await s.focus(); await p.keyboard.press('End') }
    await t('unlock', open_)
    await t('home again', () => hit(p.getByRole('radio', { name: 'Home' })))
  }
  if (P === 'lock') {
    const open_ = async () => { const s = p.getByRole('slider').last(); await s.focus(); await p.keyboard.press('End') }
    await p.evaluate(() => window.put({ code: true }))
    await t('lock, a minute, theme, open with code', async () => { await hit(b('Lock')); await p.waitForTimeout(700); await p.evaluate(() => { window.put({ at: '2026-12-29T10:00Z', charge: 9 }); const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }); await p.waitForTimeout(500); await open_(); await p.waitForTimeout(900); console.log('stage', await p.evaluate(() => document.querySelector('[role=dialog]')?.innerText.replace(/\s+/g, ' ') + ' | ' + document.activeElement.outerHTML.slice(0, 120))); await p.keyboard.type('1111'); await p.waitForTimeout(1500); await p.keyboard.type('2468'); await p.waitForTimeout(1500) })
    await shot(p, 'phone2-' + theme + touch); console.log(JSON.stringify(await S(p)))
    await idle(p, ok, 'phone after')
  }
  if (P === 'song') {
    await hit(p.getByRole('radio', { name: 'Music' })); await p.waitForTimeout(1600)
    const what = () => p.evaluate(() => { const a = document.querySelector('audio'); return { src: a.src.length, paused: a.paused, t: +a.currentTime.toFixed(1), song: window.S.song, ids: window.S.ids.join(), on: [...document.querySelectorAll('[aria-current]')].map((e) => e.textContent.slice(0, 30)), buttons: [...document.querySelectorAll('main button')].map((e) => e.getAttribute('aria-label')).filter(Boolean).slice(0, 9).join('|') } })
    console.log('arrived', JSON.stringify(await what()))
    await hit(p.getByRole('button', { name: /Rain on/ }).first()); await p.waitForTimeout(900); console.log('rain', JSON.stringify(await what())); await shot(p, 'song1-' + theme + touch)
    await p.evaluate(() => window.put((w) => ({ ids: w.ids.filter((x) => x !== 's1') }))); await p.waitForTimeout(900); console.log('rain taken off', JSON.stringify(await what())); await shot(p, 'song2-' + theme + touch)
    await p.waitForTimeout(3500); console.log('after its end', JSON.stringify(await what()))
    await hit(b('Lock')); await p.waitForTimeout(1500); console.log('locked', JSON.stringify(await what()))
    await p.getByRole('slider').last().focus(); await p.keyboard.press('End'); await p.waitForTimeout(1500); console.log('open', JSON.stringify(await what()))
    await hit(b('Pause')); await p.waitForTimeout(400); await hit(b('All songs')); await p.waitForTimeout(800); console.log('paused, all', JSON.stringify(await what())); await shot(p, 'song3-' + theme + touch)
    const { count } = require('./lib7.cjs'); await count(p)
    const watch = () => p.evaluate(async () => { const seen = []; const o = new MutationObserver((l) => l.forEach((m) => { const k = m.type + ' ' + (m.attributeName ?? '') + ' ' + m.target.nodeName + '.' + (m.target.className?.slice?.(0, 40) ?? ''); W[k] = (W[k] ?? 0) + 1 })); const W = {}; o.observe(document.body, { subtree: true, attributes: true, childList: true, characterData: true }); for (let i = 0; i < 6; i++) { const a = D.d; await new Promise((r) => setTimeout(r, 500)); seen.push(D.d - a) } o.disconnect(); return { seen, W } })
    console.log('hovering', JSON.stringify(await watch())); await p.mouse.move(2, 2); await p.waitForTimeout(1500); console.log('away', JSON.stringify(await watch()))
    await idle(p, ok, 'songs')
  }
  await p.done()
}
