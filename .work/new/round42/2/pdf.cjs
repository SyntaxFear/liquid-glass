module.exports = async ({ open, settle }) => { const D = __dirname; let p
  if (process.env.S === 'pic') { p = await open('pdf/Two', { width: +process.env.WD, height: 900, dark: process.env.WD === '390', quiet: true }); await settle(p, 14000); await p.screenshot({ path: `${D}/pdf-${process.env.WD}.png` }); return p.done() }
  p = await open('pdf/Two', { nogl: true, quiet: true, width: 1200, height: 900 }); await settle(p, 2500)
  const out = async () => { await p.getByRole('button', { name: 'log' }).click(); return p.textContent('[data-out]') }; const l = p.getByRole('region', { name: 'Left' }), r = p.getByRole('region', { name: 'Right' })
  const box = async (x) => (await x.evaluate((e) => { let s = [e, ...e.querySelectorAll('*'), e.parentElement].find((q) => /auto|scroll/.test(getComputedStyle(q).overflowY)); return s ? [Math.round(s.scrollTop), s.scrollHeight, s.clientHeight] : 'none' }))
  console.log(await out(), await box(l), await box(r))
  await p.getByRole('button', { name: 'third' }).click(); await settle(p, 1200); console.log('third', await out(), await box(l), await box(r))
  await l.hover(); await p.mouse.wheel(0, -4000); await settle(p, 1200); console.log('wheel up', await out(), await box(l), await box(r))
  await p.getByRole('button', { name: 'to lock' }).click(); await settle(p, 800); console.log((await p.locator('body').ariaSnapshot()).slice(0, 1200)); await p.locator('input[type=password]').fill('no'); await p.keyboard.press('Enter'); await settle(p, 700); console.log((await p.locator('body').innerText()).slice(0, 200)); await p.locator('input[type=password]').fill('sea'); await p.keyboard.press('Enter'); await settle(p, 1800); console.log(await out(), await box(l))
  await p.getByRole('button', { name: 'to ./nothing.pdf' }).click(); await settle(p, 1200); console.log((await p.locator('body').innerText()).slice(0, 200)); await p.getByRole('button', { name: 'to null' }).click(); await settle(p, 600); console.log((await p.locator('body').innerText()).slice(0, 200)); await p.getByRole('button', { name: 'to ./guide.pdf' }).click(); await settle(p, 1800); console.log(await out(), await box(l)); await p.done()
}
