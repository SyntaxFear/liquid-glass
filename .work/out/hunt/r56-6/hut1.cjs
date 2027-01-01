const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'ht' : 'hm'
  const p = await open('hut/App', { nogl: process.env.GL !== '1', width: T ? 390 : 1000, height: T ? 844 : 860, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click(), c = await p.context().newCDPSession(p), d = p.getByRole('dialog'), view = (n) => go(p.getByRole('radio', { name: n })), th = () => p.evaluate(() => document.documentElement.dataset.theme + '/' + localStorage.hut)
  await pic(0)
  await step('settings', () => go(b('Settings')), 800); await step('dark', () => go(p.getByRole('radio', { name: 'Dark' })), 600); console.log(await th()); await pic(1); await step('system', () => go(p.getByRole('radio', { name: 'System' })), 500); console.log(await th()); await step('done', () => go(b('Done')), 700); await step('compact', () => go(b(/Switch to/)), 500); console.log(await th()); await step('compact again', () => go(b(/Switch to/)), 500); console.log(await th())
  await step('listen', () => go(b('Listen')), 1600); await pic(2); await step('hover/clear while it comes', async () => { if (!T) await p.getByRole('list').first().hover(); const more = b(/more/).first(); if (await more.count()) await go(more) }, 1900); await pic(3); await step('beds', () => go(b('Beds').first()), 300); await step('wait', () => settle(p, 3500)); await step('stop', () => go(b('Stop'))); await pic(4); await step('clear hut', () => go(b('Clear Hut')), 900); await pic(5); await step('clear', () => go(b('Clear').first()), 900); await pic(6)
  await step('bed', () => go(b(/^Bed:/)), 900); await step('tap loft', async () => { await go(d.getByRole('option', { name: 'The loft' })) }, 1200); await pic(7); await step('End', async () => { await d.getByRole('listbox').focus(); await p.keyboard.press('End') }, 900); await step('done', () => go(b('Done')), 700)
  await step('edit', () => go(b('Edit')), 900); await step('save empty', () => go(b('Save')), 700); await pic(8); await step('write', async () => { await go(p.getByRole('textbox', { name: 'Dinner' })); await p.keyboard.type('Dumplings'); await p.keyboard.press('Enter') }, 900); await pic(9); await step('turn back', () => go(b('Edit')), 900); await pic(10)
  await step('copy', () => go(b(/Copy/)), 500)
  await p.done()
}
