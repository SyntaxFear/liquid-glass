module.exports = async (x) => {
  const { settle } = x, P = process.env.PHONE, L = require('/home/user/liquid-glass/.work/out/hunt/r57-7/lib.cjs'), only = process.env.ONLY ?? ''
  const run = async (n, f) => { if (!only || only.split(',').includes(n)) { const o = await L.start(x, 's2/' + n, 's2' + n); await settle(o.p, 700); try { await f(o) } finally { await o.p.done() } } }
  const T = (p, n) => p.getByRole('radio', { name: n }).or(p.getByRole('tab', { name: n })).first()
  await run('Viewer', async ({ p, step, b, hit, tab, key, pic }) => {
    const a = async () => console.log('    angle', await p.getByTestId('a').textContent(), await p.evaluate(() => [...document.querySelectorAll('[role=slider]')].map((e) => e.getAttribute('aria-valuetext')).join()))
    await pic('wait'); await settle(p, 1400); await pic('came'); await a()
    await step('keys', async () => { await tab(/Turn$/); await key('ArrowRight') }, 500); await a()
    await step('silk', () => hit(T(p, 'silk')), 900, 'silk'); await a(); await step('key', async () => { await tab(/Turn$/); await key('ArrowRight') }, 700); await a()
    await step('felt', () => hit(T(p, 'felt')), 900, 'felt'); await step('key', async () => { await tab(/Turn$/); await key('ArrowRight') }, 500); await a(); await step('wool', () => hit(T(p, 'wool')), 900, 'wool')
    await step('larger', () => hit(b('Larger')), 1300, 'large'); await step('ring', async () => { const r = await p.getByRole('dialog').getByRole('slider').boundingBox(); console.log(JSON.stringify(r)); P ? await p.touchscreen.tap(r.x + 20, r.y + r.height - 20) : await p.mouse.click(r.x + r.width / 2 - 100, r.y + r.height - 44) }, 1100, 'ring'); await a(); await step('esc', () => key('Escape'), 900, 'small'); await a()
  })
  await run('Tilt', async ({ p, step, b, hit, tab, key }) => {
    await step('hover corner', async () => { const r = await p.getByText('Otar, born').boundingBox(); P ? await p.touchscreen.tap(r.x + 5, r.y) : await p.mouse.move(r.x + 5, r.y, { steps: 4 }) }, 800, 'lean')
    await step('select', () => hit(p.getByRole('combobox').first()), 800, 'open'); await step('father', () => hit(p.getByRole('option', { name: 'Father' })), 800, 'chosen'); await step('toggle', () => hit(b('Living')), 500); await step('write', async () => { await hit(p.getByLabel('Name', { exact: true })); await p.keyboard.press('End'); await p.keyboard.type(' Kiknadze') }, 500, 'named')
  })
  await run('Icons', async ({ p, step, b, hit, pic }) => {
    await pic('empty'); await settle(p, 1500); await pic('came'); await step('open', () => hit(b(/^Icon/).first()), 900, 'open'); await step('search rye', async () => { await hit(p.getByPlaceholder(/Search/).first()); await p.keyboard.type('rye'); await settle(p, 400); await p.keyboard.press('Enter') }, 600, 'rye'); await step('esc esc', async () => { await p.keyboard.press('Escape'); await settle(p, 200); await p.keyboard.press('Escape') }, 800, 'shut'); await step('gone', () => hit(b('Old one')), 400, 'gone'); await step('panel', async () => { await hit(p.getByPlaceholder(/Search/).last()); await p.keyboard.type('bread 12'); await settle(p, 300); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter') }, 500, 'panel')
  })
  await run('Mask', async ({ p, step, b, hit, key }) => {
    const v = async () => console.log('   ', await p.getByLabel('Case').inputValue(), '|', await p.getByTestId('v').textContent(), '| caret', await p.evaluate(() => document.activeElement.selectionStart)), f = p.getByLabel('Case')
    await step('type', async () => { await hit(f); await p.keyboard.type('k00422026') }, 300, 'typed'); await v(); await step('example', () => hit(b('Example')), 400); await v(); await step('type on', () => p.keyboard.type('7'), 200); await v()
    await step('empty', () => hit(b('Empty')), 300); await step('type', () => p.keyboard.type('a1'), 200); await v(); await step('family', () => hit(T(p, 'family')), 500, 'family'); await v(); await step('type', async () => { await hit(f); await p.keyboard.press('End'); await p.keyboard.type('12x9y') }, 300); await v()
    await step('select middle and type', async () => { await f.evaluate((e) => e.setSelectionRange(0, 2)); await p.keyboard.type('3') }, 200); await v(); await step('ctrl z', () => key('Control+z'), 200); await v(); await step('cut all, paste', async () => { await key('Control+a', 'Control+x'); await v(); await key('Control+v') }, 300); await v()
  })
  await run('Keys', async ({ p, step, b, hit, pic }) => {
    const keys = async (s) => { for (const c of s) { await hit(p.getByRole('group', { name: /keyboard/i }).last().getByRole('button', { name: c, exact: true }).first()); await settle(p, 60) } }, val = async (l) => console.log('   ', await l.evaluate((e) => e.value ?? e.innerText))
    await pic('home'); const ph = p.getByRole('textbox', { name: /Phone/ }).first(); await step('phone', async () => { await hit(ph); await keys(['123', '5', '5', '5', '1', '2', '3', 'Delete']) }, 300, 'phone'); await val(ph)
    await step('otp', async () => { await hit(p.getByLabel(/Code/).first()); await keys(['4', '2', '7', '1']) }, 400, 'otp')
    await step('tags', async () => { await hit(p.getByRole('textbox', { name: 'Tags' }).or(p.getByRole('combobox', { name: 'Tags' })).first()); await keys(['ABC', 'r', 'y', 'e', 'return', 'o', 'a', 't', 'return', 'Delete']) }, 400, 'tags')
    const pr = p.getByLabel('Price'); await step('price', async () => { await hit(pr); await keys(['123', '4', '.', '5', 'Delete', 'Delete', '7']) }, 300); await val(pr)
    await step('note', async () => { await hit(p.getByLabel('Note')); await keys(['ABC', 'h', 'i', 'return', 'y']) }, 300, 'note'); await val(p.getByLabel('Note'))
    await step('search', async () => { await hit(p.getByRole('searchbox').or(p.getByLabel('Search')).first()); await keys(['o', 'k']) }, 400, 'search')
  })
  await run('Reels', async ({ p, step, b, hit }) => {
    const au = async () => console.log('   ', await p.evaluate(() => { const a = document.querySelector('audio'); return `${a.paused ? 'still' : 'plays'} ${a.currentTime.toFixed(1)} of ${a.duration} | ` + [...document.querySelectorAll('button[aria-pressed=true]')].map((e) => e.getAttribute('aria-label') ?? e.innerText).join() }))
    await step('tram', () => hit(b(/^The last tram/)), 900, 'tram'); await au(); await step('other box', () => hit(T(p, 'b')), 800, 'b'); await au(); await settle(p, 3500); await au(); await step('box a', () => hit(T(p, 'a')), 700); await step('rain', () => hit(b(/^Rain/)), 600); await au(); await settle(p, 3300); await au(); await step('pause', () => hit(b('Pause').first()), 400); await au(); await step('next', () => hit(b(/Next/)), 900, 'next'); await au()
  })
}
