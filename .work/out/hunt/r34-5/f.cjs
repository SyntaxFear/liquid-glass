const S = __dirname
module.exports = async ({ open, ok, settle }) => { const W = (p, f, a) => p.evaluate(f, a); let p = await open('f/Path', { nogl: true }); await settle(p, 500); ok('targets', true, JSON.stringify(await W(p, () => [...document.querySelectorAll('[data-share-target]')].map((a) => [a.getAttribute('href'), a.target])))); await p.done()
  p = await open('f/ShareBasic', { width: 390, height: 800, theme: 'dark' }); await p.getByRole('button').first().click(); await settle(p, 1800); await p.screenshot({ path: S + '/f-share.png' }); await p.done()
  p = await open('f/NotifToasts', { width: 700 }); for (let i = 0; i < 3; i++) { await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 200) } await settle(p, 800); await p.getByRole('button', { name: /unread/ }).click(); await settle(p, 1800); await p.screenshot({ path: S + '/f-notif.png' }); await p.done()
  p = await open('f/NotifBasic', { width: 500, theme: 'dark' }); await settle(p, 800); await p.screenshot({ path: S + '/f-center.png' }); await p.done()
  p = await open('f/SignBasic', { width: 500 }); await p.getByRole('button').first().click(); await settle(p, 900); await p.screenshot({ path: S + '/f-sign.png' }); await p.done()
  p = await open('f/SignGlass', { width: 700, theme: 'dark' }); await settle(p, 500); await p.screenshot({ path: S + '/f-signg.png' }); await p.done() }
