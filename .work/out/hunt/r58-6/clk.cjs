const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('clay/App', { nogl: true, width: 1280, height: 900 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'ck')
  const k = async (...ks) => { for (const q of ks) { await p.keyboard.press(q); await settle(p, 90) } }
  const say = async (n, l) => console.log('   ', n, JSON.stringify(await l.allInnerTexts().catch((e) => e.message)))
  await settle(p, 900)
  await step('bell', async () => { await b(/Notifications/).first().focus(); await k('Enter') }, 900); await step('tabs', () => k('Tab', 'Tab', 'Tab'), 300); await pic(1); await step('enter', () => k('Enter'), 800); await pic(2); await step('esc', () => k('Escape', 'Escape'), 800)
  await step('viewer', () => p.getByRole('slider', { name: 'Turn' }).focus(), 200); await step('turn', () => k('ArrowRight', 'ArrowRight', 'PageUp', 'Home'), 900)
  for (let i = 0; i < 6; i++) await step('tab', () => k('Tab'), 200)
  await step('magnify', async () => { await b(/Magnify/).focus(); await k('Enter', 'ArrowRight', 'Shift+ArrowUp') }, 700); await pic(3); await step('space play meanwhile', () => p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }), 600); await pic(4); await step('tab', () => k('Tab'), 500); await pic(5)
  await step('wheel 6', async () => { await p.keyboard.type('6') }, 800); await step('tab', () => k('Tab'), 200); await step('copy', () => k('Enter'), 400); await step('apply', () => k('Tab', 'Enter'), 1100); await step('apply', () => k('Enter'), 1100); await step('order', () => k('Tab', 'Enter'), 1000); await pic(6)
  await step('form', async () => { await p.keyboard.type('Ana'); await k('Tab', 'Tab', 'Enter') }, 800); await step('wave', async () => { await p.keyboard.type('wav'); await k('Enter') }, 800); await step('send', async () => { await k('Tab') }, 200); await step('send', () => k('Enter'), 1400); await step('send', () => k('Enter'), 2300); await pic(7); await step('esc', () => k('Escape'), 900)
  await step('glazes', async () => { await p.getByRole('link', { name: 'Glazes' }).focus(); await k('Enter') }, 900); await step('into pad', async () => { await p.getByRole('group', { name: /Calculator/ }).getByRole('button').first().focus(); for (const c of ['2', '.', '5', '*', '4']) await p.keyboard.type(c); await k('Enter') }, 400); await say('t', p.locator('#tape,#recipe')); await step('0/0', async () => { for (const c of '8/0') await p.keyboard.type(c); await k('Enter') }, 400); await say('t', p.locator('#tape,#recipe')); await pic(8)
  await p.done()
}
