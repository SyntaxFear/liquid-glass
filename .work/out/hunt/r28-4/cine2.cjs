const only = process.env.ONLY
module.exports = async ({ open, ok, settle }) => {
  const run = async (n, f) => { if (!only || only.split(',').includes(n)) try { await f() } catch (e) { ok(n + ' ran', false, e.message.slice(0, 400)) } }
  const get = (p, k) => p.evaluate((k) => window[k], k)
  await run('pin', async () => { for (const s of ['PinUsage', 'PinBoth']) { const p = await open('cine2/' + s, { nogl: true })
    for (const d of '2580') await p.getByRole('button', { name: d, exact: true }).click(); await settle(p, 200); const a = JSON.stringify(await get(p, 'Lunlock'))
    for (let i = 0; i < 4; i++) await p.getByRole('button', { name: /Delete/ }).click(); await p.getByRole('textbox', { name: 'PIN' }).first().click(); await p.keyboard.type('1234'); await settle(p, 300)
    ok(s + ': pressed once, typed once', a === '["2580"]' && JSON.stringify(await get(p, 'Lunlock')) === '["2580","1234"]', a + ' → ' + JSON.stringify(await get(p, 'Lunlock'))); await p.done() } })
  await run('sorted', async () => { const p = await open('cine2/Sorted', { nogl: true, width: 1280 })
    const top = () => p.evaluate(() => { const x = innerWidth / 2, y = innerHeight / 2; return document.elementsFromPoint(x, y).map((e) => e.getAttribute('alt') || e.querySelector?.(':scope > img')?.alt).filter(Boolean)[0] })
    await p.getByRole('button', { name: /Night Tram/ }).first().click(); await settle(p, 1200); console.log('at', await top(), await get(p, 'order'), (await get(p, 'Lwho')))
    for (const k of ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight']) { await p.keyboard.press(k); await settle(p, 1000); console.log(k, await top(), '|', await get(p, 'order'), '|', String(await get(p, 'Lwho')), '|', await p.evaluate(() => String(Lopen))) }
    await settle(p, 5200); console.log('by itself', await top(), await p.evaluate(() => String(Lseen) + ' ' + String(Lopen))); await p.done() })
  await run('finder', async () => { const p = await open('cine2/Finder', { nogl: true, width: 390, height: 844, touch: true })
    const pins = () => p.evaluate(() => [...document.querySelectorAll('[role=application] ~ * button, [role=application] button')].map((b) => (b.getAttribute('aria-label') || b.innerText).replace(/\s+/g, ' ') + '@' + Math.round(b.getBoundingClientRect().x) + ',' + Math.round(b.getBoundingClientRect().y)).join(' | '))
    await p.getByRole('option', { name: 'East Point' }).tap(); await settle(p, 1500); console.log(await pins()); ok('card', await p.getByText('9 halls, parking').isVisible())
    await p.screenshot({ path: __dirname + '/finder.png' })
    await p.getByRole('textbox', { name: 'Find' }).fill('a'); await settle(p, 900); console.log('a:', await pins(), await get(p, 'on'))
    await p.getByRole('textbox', { name: 'Find' }).fill('apo'); await settle(p, 900); console.log('apo:', await pins(), await get(p, 'on')); ok('no card of one that is gone', !(await p.getByText('9 halls, parking').isVisible()))
    await p.getByRole('textbox', { name: 'Find' }).fill(''); await settle(p, 1200); console.log('back:', await pins(), await get(p, 'on')); await p.screenshot({ path: __dirname + '/finder2.png' }); await p.done() })
}
