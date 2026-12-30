process.env.DIR = __dirname
require('/home/user/liquid-glass/.work/tools/scenes.cjs').run('main', ['ofk'], async ({ open, settle }) => {
  let p = await open('ofk/Flip', { nogl: true, touch: true, width: 390, height: 500 }); await p.evaluate(() => { window.ev = []; for (const t of ['pointerdown', 'pointerup', 'pointercancel', 'click']) document.addEventListener(t, (e) => window.ev.push(t + ' ' + e.target.tagName + '.' + (e.target.getAttribute('class') || '').slice(0, 40) + ' ' + Math.round(e.clientX) + ',' + Math.round(e.clientY) + ' d' + e.detail), true) })
  const c = await p.getByRole('group', { name: 'W' }).boundingBox(); console.log(JSON.stringify(c))
  for (const [x, y] of [[274, 162], [240, 162], [200, 162], [274, 130], [274, 100], [274, 70], [200, 60], [140, 60], [140, 165]]) { await p.touchscreen.tap(c.x + x, c.y + y); await settle(p, 900); console.log(x, y, await p.evaluate(() => { const s = window.ev; window.ev = []; const t = window.said; window.said = []; return s.join(' | ') + ' => ' + t })); if (await p.getByRole('button', { name: 'Turn over' }).first().getAttribute('aria-pressed') === 'true') { await p.getByRole('button', { name: 'Turn over' }).first().click(); await settle(p, 900); await p.evaluate(() => { window.ev = []; window.said = [] }) } }
  await p.done()
})
