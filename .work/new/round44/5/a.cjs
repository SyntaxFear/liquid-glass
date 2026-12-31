const { slow, w, J, MODES, box, idle } = require(process.env.LIB)
module.exports = async ({ open, ok, settle }) => {
  const only = process.env.ONLY ?? 'keys'
  if (only === 'keys') for (const m of MODES) for (const rate of (process.env.RATE ?? "1,4").split(",").map(Number)) {
    const p = await open(`a/Keys&mode=${m}&heavy=${rate > 1 ? 30 : 0}`, { nogl: true }); await slow(p, rate)
    const b = p.locator('[data-glass-recorder]'), sent = () => p.evaluate(() => new FormData(document.forms[0]).get('k'))
    await b.click(); await p.keyboard.press('Control+k'); await settle(p, 30)
    // again at once, before the page has answered
    await b.click(); await p.keyboard.press('Control+Shift+l', { delay: 40 }); await settle(p, 900)
    ok(`${m} ${rate} two quick`, J(await w(p, 'said')) === '["mod+k","mod+shift+l"]' && (await sent()) === 'mod+shift+l' && (await w(p, 'now_said')) === 'mod+shift+l', J([await w(p, 'said'), await sent(), await b.innerText()]))
    await b.click(); await p.keyboard.press('Control+j'); await settle(p, 60); await p.keyboard.press('Control+u'); await settle(p, 20); await p.keyboard.press('Backspace'); await settle(p, 900)
    ok(`${m} ${rate} refused, taken, cleared`, J((await w(p, 'said')).slice(2)) === '["mod+u",""]' && (await sent()) === '', J([await w(p, 'said'), await sent(), await w(p, 'on')]))
    await b.click(); await b.click(); await b.click(); await p.keyboard.press('Escape'); await settle(p, 500); ok(`${m} ${rate} ends`, (await b.getAttribute('data-recording')) === null && (await w(p, 'on')).length % 2 === 0)
    await p.done()
  }
  if (only === 'lang2') { for (const m of MODES) for (const rate of (process.env.RATE ?? "1,4").split(",").map(Number)) {
    const p = await open(`a/Lang&mode=${m}&heavy=${rate > 1 ? 30 : 0}`, { nogl: true, touch: rate > 1 }); await slow(p, rate)
    const b = p.getByRole('button', { name: /Language/ })
    for (const [name, v] of [['Deutsch', 'de'], ['Français', 'fr'], ['Türkçe', 'tr']]) { await b.click(); await p.getByRole('menuitemradio', { name }).click(); await settle(p, 90) }
    await settle(p, 900); ok(`${m} ${rate} three`, J(await w(p, 'said')) === '["de","fr","tr"]' && /Türkçe/.test(await b.innerText()), J([await w(p, 'said'), await b.innerText()]))
    await b.click(); await b.click(); await b.click(); await settle(p, 700); const n = await p.getByRole('menu').count(); await p.keyboard.press('Escape'); await settle(p, 600)
    ok(`${m} ${rate} shut`, (await p.locator('[role=menu]:visible').count()) === 0, `${n} ${J(await idle(p))}`)
    await p.done() }
    } if (only === 'lang') { for (const m of ['now', 'trans']) for (const rate of (process.env.RATE ?? "1,4").split(",").map(Number)) { const p = await open(`a/LangApp&mode=${m}`, { nogl: true, wait: 1500 }); await slow(p, rate)
      const b = p.getByRole('button', { name: /Language/ })
      for (const [name, v, t] of [['Deutsch', 'de', 1500], ['Français', 'fr', 250], ['Türkçe', 'tr', 1800]]) { await b.click(); await p.getByRole('menuitemradio', { name }).click(); await settle(p, 200); console.log(m, rate, v, J(await p.evaluate(() => document.querySelector('#root').innerText)), await p.evaluate(() => document.documentElement.lang)); await b.waitFor(); await settle(p, t) }
      ok(`app ${m} ${rate}`, /Türkçe/.test(await b.innerText()) && (await p.locator('#words').innerText()) === 'words tr', J([await w(p, 'said'), await b.innerText()])); await p.done() } }

  if (only === 'tilt') { for (const rate of [4, 6]) for (const nogl of [true]) {
    const p = await open('a/Tilt', { nogl }); const back = await slow(p, rate); const t = p.locator('#t'), b = await box(t), st = (id = 't') => p.evaluate((id) => document.getElementById(id)?.style.transform, id)
    await p.mouse.move(b.x + 5, b.cy); await settle(p, 400); ok(`${rate} leans`, /rotateX/.test(await st()))
    for (let i = 0; i < 14; i++) await p.mouse.move(b.x + (i % 2 ? 5 : b.width - 5), b.cy + i); await p.mouse.move(b.x + 5, 5); await settle(p, 900); ok(`${rate} flat after a quick way off`, (await st()) === '', await st())
    await p.mouse.move(b.cx, b.y + 8); await settle(p, 60); await p.mouse.move(5, 5); await settle(p, 40); await p.mouse.move(b.cx, b.y + 8); await settle(p, 40); await p.mouse.move(5, 600); await settle(p, 1000); ok('in, out, in, out', (await st()) === '')
    await p.mouse.move(b.cx, b.y + 8); await settle(p, 60); await p.evaluate(() => window.show(false)); await settle(p, 300); await p.evaluate(() => window.show(true)); await p.mouse.move(5, 600); await settle(p, 900); ok('gone and back', (await st()) === '' && (await idle(p)).n === 0, J(await idle(p)))
    await p.getByRole('button', { name: 'press' }).click(); ok('pressed', (await w(p, 'b')).length === 1); await p.mouse.move(5, 600); await settle(p, 900)
    await p.mouse.move(b.cx, b.y + 8); await settle(p, 100); await p.setViewportSize({ width: 700, height: 700 }); await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await p.mouse.move(5, 600); await settle(p, 1000); ok('window, theme', (await st()) === ''); await p.done()
  } const p = await open('a/Tilt', { nogl: true, touch: true, width: 390 }); await slow(p, 4); const c = await p.context().newCDPSession(p), b = await box(p.locator('#t'))
    const touch = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    await touch('touchStart', b.x + 8, b.cy); for (let i = 1; i < 8; i++) await touch('touchMove', b.x + 8 + i * 12, b.cy); await touch('touchEnd'); await settle(p, 1000); ok('finger', (await p.evaluate(() => document.getElementById('t').style.transform)) === ''); await p.done() }
  if (only === 'spot') for (const v of ['plain', 'glass']) for (const rate of [4, 6]) { const p = await open(`a/Spot&v=${v}`, { nogl: true }); await slow(p, rate); const lit = () => p.evaluate(() => [...document.querySelectorAll('[data-spotlight-card]')].map((e) => +e.hasAttribute('data-lit')).join('')); const b = await box(p.locator('[data-i="0"]'))
    await p.mouse.move(b.x + 10, b.cy); await settle(p, 80); ok('lit', (await lit())[0] === '1', await lit()); for (let i = 0; i < 12; i++) await p.mouse.move(b.x + i * 60, b.cy); await p.mouse.move(500, 740); await settle(p, 400); ok('out', /^0+$/.test(await lit()), await lit())
    await p.evaluate(() => window.n(6)); await settle(p, 200); const l = await box(p.locator('[data-i="5"]')); await p.mouse.move(l.cx, l.cy); await settle(p, 200); ok('one that came', (await lit())[5] === '1', await lit())
    await p.evaluate((v) => window.variant(v === 'glass' ? 'plain' : 'glass'), v); await settle(p, 200); await p.mouse.move(l.cx + 3, l.cy); await settle(p, 200); ok('another variant', (await lit())[5] === '1', await lit()); await p.evaluate(() => window.n(1)); await p.mouse.move(b.cx, b.cy); await settle(p, 200); ok('fewer', (await lit()) === '1'); await p.done() }
  if (only === 'hold') for (const v of ['glass', 'soft']) for (const rate of (process.env.RATE ?? "1,4").split(",").map(Number)) { const p = await open(`a/Hold&v=${v}`, { nogl: true }); await slow(p, rate); const h = p.locator('#h'), b = await box(h), st = () => h.getAttribute('data-state'), n = async () => ((await w(p, 'ok')) ?? []).length
    const clean = () => p.evaluate(() => [...document.querySelectorAll('[data-hold]')].every((e) => !e.style.display && !e.style.visibility))
    await p.mouse.move(b.cx, b.cy); for (let i = 0; i < 5; i++) { await p.mouse.down(); await settle(p, 120); await p.mouse.up(); await settle(p, 50) } await settle(p, 700); ok(`${v} ${rate} short ones do nothing`, (await n()) === 0 && (await st()) === 'idle' && await clean(), J([await n(), await st(), await clean()]))
    await p.mouse.down(); await settle(p, 1000); await p.mouse.up(); ok('held', (await n()) === 1, await st()); await settle(p, 100); await p.mouse.down(); await settle(p, 700); await p.mouse.up(); ok('while it works: nothing', (await n()) === 1); await settle(p, 2200); ok('back', (await st()) === 'idle' && await clean(), J([await st(), await clean(), await idle(p)]))
    await p.evaluate(() => { window.fail = true; window.ms = 60 }); await p.mouse.down(); await settle(p, 1100); ok('failed while held', (await st()) === 'idle' && /Failed/.test(await p.getByRole('status').innerText()), await p.getByRole('status').innerText()); await p.mouse.up(); await settle(p, 600); ok('clean', await clean() && (await n()) === 2)
    await p.mouse.down(); await settle(p, 300); await p.evaluate(() => { window.off(true) }); await settle(p, 900); await p.mouse.up(); await p.evaluate(() => window.off(false)); await settle(p, 500); ok('off half way', (await n()) === 2 && await clean())
    await h.focus(); await p.keyboard.down('Enter'); await settle(p, 1100); await p.keyboard.up('Enter'); ok('Enter', (await n()) === 3); await settle(p, 500); await p.keyboard.down(' '); await settle(p, 250); await p.keyboard.up(' '); await settle(p, 500); ok('Space short', (await n()) === 3 && await clean())
    await p.mouse.down(); await settle(p, 300); await p.evaluate(() => { document.documentElement.dataset.theme = 'dark'; window.show(false) }); await settle(p, 900); await p.mouse.up(); ok('gone half way', (await n()) === 3 && (await idle(p)).run === 0); await p.done() }

  if (only === 'center') for (const m of (process.env.SET ?? 'frame,trans,defer,late80,late200').split(',')) for (const rate of (process.env.RATE ?? "1,4").split(",").map(Number)) {
    const p = await open(`a/Center&mode=${m}&heavy=${rate > 1 ? 30 : 0}&v=glass`, { nogl: true }); await slow(p, rate)
    const S = p.getByRole('slider', { name: 'Sound' }), hand = p.locator('[aria-label="Sound"].touch-pan-x'), b = await box(hand), val = async () => +(await S.getAttribute('aria-valuenow') ?? await S.inputValue())
    await p.mouse.move(b.cx, b.y + b.height * 0.6); await p.mouse.down(); for (let i = 1; i <= 10; i++) { await p.mouse.move(b.cx, b.y + b.height * (0.6 - i * 0.05)); await settle(p, 12) } await p.mouse.up(); await settle(p, 900)
    const said = await w(p, 'said'), sent = () => p.evaluate(() => new FormData(document.forms[0]).get('s'))
    ok(`${m} ${rate} drag`, said.every((x, i) => !i || x >= said[i - 1]) && (await val()) === said.at(-1) && J(await w(p, 'commit')) === J([said.at(-1)]) && +(await sent()) === said.at(-1) && Math.abs(said.at(-1) - 88) < 5, J([said, await val(), await w(p, 'commit'), await sent()]))
    // again at once: drag down, let go, take it again
    for (const k of [0, 1]) { await p.mouse.move(b.cx, b.y + b.height * 0.3); await p.mouse.down(); for (let i = 1; i <= 5; i++) await p.mouse.move(b.cx, b.y + b.height * (0.3 + i * 0.04)); await p.mouse.up(); await settle(p, 40) } await settle(p, 900)
    ok(`${m} ${rate} two drags`, Math.abs((await val()) - (said.at(-1) - 34)) < 5 && (await val()) === (await w(p, 'now_said')), J([await val(), await w(p, 'commit')]))
    const v0 = await val(); await S.focus(); for (let i = 0; i < 6; i++) { await p.keyboard.press('ArrowDown', { delay: 30 }); await settle(p, 60) } await settle(p, 900); ok(`${m} ${rate} six keys`, (await val()) === v0 - 6, J([v0, await val(), (await w(p, 'commit')).slice(-6)]))
    const t = p.getByRole('button', { name: /Wi-Fi/ }); await t.click(); await settle(p, 500); await t.click(); await settle(p, 500); await t.click(); await settle(p, 600); ok(`${m} ${rate} toggle`, J(await w(p, 'wifi')) === '[true,false,true]' && (await t.getAttribute('aria-pressed')) === 'true' && (await t.innerText()).includes('Home'), J([await w(p, 'wifi'), await t.innerText()]))
    const o = p.getByRole('button', { name: 'Own' }); for (let i = 0; i < 5; i++) await o.click(); await settle(p, 600); ok(`${m} ${rate} five quick`, J(await w(p, 'own')) === '[true,false,true,false,true]' && (await o.getAttribute('aria-pressed')) === 'true')
    ok('still', (await idle(p)).run === 0, J(await idle(p))); await p.done() }
  if (only === 'late') { const p = await open('a/Late&mode=trans', { nogl: true, wait: 200 }); await slow(p, 4); const S = p.getByRole('slider', { name: 'Light' }); await S.waitFor({ state: 'attached' }); await S.focus(); await p.keyboard.press('ArrowUp'); await settle(p, 400); ok('lazy', J(await w(p, 'light')) === '[51]', J(await w(p, 'light'))); await p.locator('[data-glass-recorder]').click(); await p.keyboard.press('Control+k'); await settle(p, 400); ok('lazy keys', J(await w(p, 'said')) === '["mod+k"]'); await p.done() }
}
