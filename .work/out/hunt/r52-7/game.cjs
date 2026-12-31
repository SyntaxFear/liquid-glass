const D = '/home/user/liquid-glass/.work/out/hunt/r52-7'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = process.env.TOUCH === '1', N = (T ? 'gamm' : 'gam') + (process.env.PROD ? '' : 'd')
  const p = await open('game/App', { nogl: true, ...(T ? { width: 390, height: 780, touch: true, theme: 'dark' } : { width: 1280, height: 900 }) })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, N)
  const press = (l) => (T ? l.tap() : l.click())
  const menu = async (n) => { await press(b(/Account/)); await settle(p, 500); await press(p.getByRole('menuitem', { name: n, exact: true })) }
  const cv = () => p.evaluate(() => [...document.querySelectorAll('canvas')].map((c) => c.parentElement?.className?.slice?.(0, 30) + ' ' + c.style.position).join('; '))
  await step('typing as one comes', async () => { await press(p.getByRole('textbox', { name: 'Answer Kwame' })); await p.keyboard.type('With pleasure, after the dishes are done', { delay: 90 }) }, 1500); await pic(1)
  console.log(await p.getByRole('textbox', { name: 'Answer Kwame' }).inputValue(), '|', await p.getByRole('group', { name: 'Invitations' }).getByText(/ of /).innerText())
  await step('yes', () => press(b('Yes')), 900); await pic(2)
  await step('mail droplet', () => press(b(/Omar wants/)), 600); await p.keyboard.type('Hi Omar'); await pic(3)
  await step('won over it', () => settle(p, 3200)); await pic(4)
  await step('again', () => press(b('Again')), 1300); await pic(5)
  await step('open search', () => press(b(/Looking for/)), 700); await pic(6); await step('stop', () => press(b('Stop looking')), 1300); await pic(7)
  await step('answer Omar', async () => { await press(b(/Omar wants/)); await settle(p, 600); await p.keyboard.type('Yes'); await press(b('Send')) }, 1200)
  await step('status', async () => { await press(b(/Account/)); await settle(p, 500); await press(p.getByRole('menuitem', { name: 'Status' })); await settle(p, 500); await pic(8); await press(p.getByRole('menuitem', { name: 'busy' })) }, 700)
  await step('sound', () => menu('Sound'), 900); await step('keys', async () => { await p.getByRole('slider').first().focus(); await p.keyboard.press('PageDown'); await p.keyboard.press('Escape') }, 900); await step('sound again', () => menu('Sound'), 900); console.log(await p.getByRole('slider').first().getAttribute('aria-valuetext')); await pic(9); await step('Escape', () => p.keyboard.press('Escape'), 700)
  await step('name', async () => { await menu('Your name'); await settle(p, 700); await p.keyboard.press('Control+A'); await p.keyboard.type('Yuki T.'); await p.keyboard.press('Enter') }, 1300); await pic(10)
  await step('coins', () => menu('Coins'), 900); await step('without code', () => press(b(/Pay/))); await pic(11); await step('code', async () => { await p.keyboard.type('123'); await p.keyboard.press('Enter') }, 1100); await pic(12); await step('pay', () => press(b(/Pay/)), 1500); await pic(13)
  await step('play here', async () => { await press(b('Gold Hill')); await settle(p, 600); await press(b('Play here')) }, 700); await pic(14); await step('sign out meanwhile', () => menu('Sign out'), 5000); await pic(15); await step('Good', () => press(b('Good')), 800)
  await step('cheer x3', async () => { for (let i = 0; i < 3; i++) { await press(b('Cheer')); await settle(p, 150) } }); await settle(p, 4500); console.log('canvases left', await cv()); await pic(16)
  await p.done()
}
