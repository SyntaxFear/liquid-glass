module.exports = async ({ open, ok, settle }) => {
  const st = (p) => p.evaluate(() => JSON.stringify(window.st) + ' foc=' + (document.activeElement.ariaLabel || document.activeElement.textContent.slice(0, 20)) + ' said=' + (window.said ?? []).join())
  for (const o of process.env.W ? [] : [{ touch: true, width: 390, height: 780, theme: 'dark' }]) {
    const p = await open('call/Call', o); const hit = (l) => (o.touch ? l.tap() : l.click()); const n = o.touch ? 'm' : 'd'
    const b = (name) => p.getByRole('button', { name })
    await p.screenshot({ path: `${process.env.DIR}/call-${n}-0.png` })
    await hit(b('Answer')); await settle(p, 800); console.log(await st(p)); await hit(b('Answer')); await settle(p, 1000); console.log(await st(p)); ok('on', (await p.getByRole('timer').innerText()).startsWith('0:0'), await p.getByRole('timer').innerText())
    await hit(b('Mute')); await settle(p, 300); await hit(b('Stop video')); await settle(p, 300); if (!o.touch) { await b('Share screen').click(); await settle(p, 500) } else ok('no screen', !(await b('Share screen').isVisible()))
    console.log(await st(p)); await p.evaluate(() => (window.noCam = 1)); await hit(b('Stop video')); await settle(p, 300); ok('cam refused', JSON.parse((await st(p)).split(' foc')[0]).cam === true && await b('Stop video').getAttribute('aria-pressed') === 'true')
    await settle(p, 500); await p.screenshot({ path: `${process.env.DIR}/call-${n}-1.png` })
    await hit(b('Notes')); await settle(p, 700); ok('sheet', await p.getByRole('dialog').count() === 1); await p.getByRole('textbox', { name: 'Notes' }).fill('x'); await p.keyboard.press('Escape'); await settle(p, 700); await settle(p,900); ok('sheet shut', await p.getByRole('dialog').count() === 0); console.log(await st(p))
    await hit(b('Room')); await settle(p, 900); await p.screenshot({ path: `${process.env.DIR}/call-${n}-2.png` })
    const s = await p.getByRole('slider', { name: 'Light' }).locator('xpath=ancestor::*[contains(@class,"rounded")][1]').boundingBox(); await p.mouse.move(s.x + s.width / 2, s.y + s.height * 0.7); await p.mouse.down(); await p.mouse.move(s.x + s.width / 2, s.y + s.height * 0.2, { steps: 5 }); await p.mouse.up(); await settle(p, 300)
    await hit(p.getByRole('button', { name: /Night/ })); await settle(p, 400); console.log(await st(p)); await p.screenshot({ path: `${process.env.DIR}/call-${n}-3.png` }); await p.keyboard.press('Escape'); await settle(p, 500)
    await hit(b('Leave')); await settle(p, 400); await hit(b('Again')); await settle(p, 400); await p.getByRole('button', { name: 'Decline' }).focus(); await p.keyboard.press('ArrowRight'); console.log(await st(p)); await p.keyboard.press('Enter'); await settle(p, 900); console.log(await st(p)); await p.done()
  }
  for (const width of [390, 700, 1100]) { const p = await open('call/Labels', { nogl: true, width }); console.log(width, await p.evaluate(() => [...document.querySelectorAll('[role=toolbar]')].map((t) => [...t.children].map((c) => { const r = c.getBoundingClientRect(), b = c.querySelector('button').getBoundingClientRect(); return `${c.querySelector('button').ariaLabel}:${Math.round(r.x)}+${Math.round(r.width)}/${Math.round(b.x)}+${Math.round(b.width)}` }).join(' ')))); await p.done() }
}
