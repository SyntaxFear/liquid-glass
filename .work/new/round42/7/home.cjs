module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => { const e = document.activeElement; return e.ariaLabel || e.name || e.textContent.slice(0, 30) || e.tagName })
  const J = (p) => p.evaluate(() => JSON.stringify(window.home ?? window.learn) + ' ' + (window.said ?? []).join(' | '))
  for (const o of process.env.L ? [] : [{ touch: true, width: 390, height: 780, theme: 'dark' }]) {
    const p = await open('home/Home', o); const hit = (l) => (o.touch ? l.tap() : l.click()); await settle(p, 1200); const n = o.touch ? 'm' : 'd'
    console.log(await p.evaluate(() => [...document.querySelectorAll('[role=meter]')].map((m) => m.ariaValueText || m.getAttribute('aria-valuetext'))))
    await p.screenshot({ path: `${process.env.DIR}/home-${n}-0.png` })
    await hit(p.getByRole('button', { name: 'Turn over' })); await settle(p, 1300); await p.getByRole('textbox', { name: 'Name' }).fill(''); await p.keyboard.press('Enter'); await settle(p, 400); console.log('err', await p.getByText('A name, please.').count(), await foc(p))
    await p.keyboard.type('Attic'); await hit(p.getByRole('button', { name: /^Since/ })); await settle(p, 900); await p.screenshot({ path: `${process.env.DIR}/home-${n}-1.png` }); await hit(p.locator('[role=grid] >> text=Mar').first()); await settle(p, 900); console.log(await J(p), await foc(p))
    await hit(p.getByRole('button', { name: 'Done' })); await settle(p, 1000); console.log(await J(p), await p.getByRole('alert').innerText()); await p.evaluate(() => { window.good = 1; window.setList((l) => l.map((d) => ({ ...d, level: d.id === 'b' ? 12 : d.level }))) }); await settle(p, 600); await p.screenshot({ path: `${process.env.DIR}/home-${n}-2.png` })
    await hit(p.getByRole('button', { name: 'Done' })); await settle(p, 2000); console.log(await J(p), await foc(p)); await p.screenshot({ path: `${process.env.DIR}/home-${n}-3.png` }); await p.done()
  }
  const p = await open('home/Learn', { nogl: true }); await p.getByText('pan').click(); await settle(p, 800); console.log(await J(p)); await p.getByRole('link').click(); await p.getByRole('button', { name: 'I knew it' }).click(); await settle(p, 100); ok('front at once', await p.getByText('mar').isVisible()); await p.keyboard.press('Shift+Tab'); console.log(await foc(p)); await p.keyboard.press('Shift+Tab'); console.log(await foc(p))
  await p.getByText('Front').click(); await settle(p, 900); await p.getByRole('button', { name: 'act' }).click(); await settle(p, 300); ok('act works', (await J(p)).includes('in back') && await p.getByText('act').isVisible()); await p.done()
}
