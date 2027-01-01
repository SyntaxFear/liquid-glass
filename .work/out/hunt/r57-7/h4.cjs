// keys alone
module.exports = async (x) => {
  const { settle } = x, { p, step, b, tab, key, foc, pic } = await require('/home/user/liquid-glass/.work/out/hunt/r57-7/lib.cjs').start(x, 'hall/App', 'h4')
  await settle(p, 1400)
  const val = () => p.evaluate(() => document.activeElement.getAttribute('aria-valuetext'))
  await step('to plot', () => tab(/Routes by/)); await step('arrows', () => key('ArrowRight', 'ArrowRight', 'ArrowRight'), 500, 'plot'); console.log(await val())
  await step('esc', () => key('Escape')); await step('again', () => key('End')); console.log(await val())
  await step('to share', () => tab(/BUTTON Share/)); await step('open', () => key('Enter'), 900); await step('right right enter', () => key('ArrowRight', 'ArrowRight', 'Enter'), 1300, 'omar'); await step('down to copy', () => tab(/Copy link/)); await step('copy', () => key('Enter')); await step('esc', () => key('Escape'), 800)
  await step('to new', () => tab(/New route/, true)); await step('open', () => key('Enter'), 900); await step('icon', () => key('Enter'), 800); await step('type', () => p.keyboard.type('flag'), 400, 'flag'); await step('enter', () => key('ArrowDown', 'Enter'), 800)
  await step('name', async () => { await key('Tab'); await p.keyboard.type('Sunday') }); await step('list', () => tab(/Setters|Ana|listbox/)); await step('tick', () => key(' ', 'ArrowDown', ' '), 300, 'ticked'); await step('add', () => tab(/BUTTON Add/)); await step('enter', () => key('Enter'), 700, 'over')
  await step('set', () => tab(/BUTTON Set it/)); await step('enter', () => key('Enter'), 1100, 'same'); await step('name2', async () => { await p.keyboard.press('Control+A'); await p.keyboard.type('Tuesday'); await key('Enter') }, 1500, 'set'); await step('last?', () => settle(p, 10))
  await step('shoes', () => tab(/^A Shoes/)); await step('enter', () => key('Enter'), 900); await step('viewer', () => tab(/Turn$/)); await step('turn', () => key('ArrowRight', 'ArrowRight', 'PageDown'), 1200, 'turned'); console.log(await val()); await step('play', () => tab(/Turn by itself/)); await step('space', () => key(' '), 1500); await step('stop', () => key(' '), 700)
  await step('me', () => tab(/^A Me/, true)); await step('enter', () => key('Enter'), 900); await step('radar', () => tab(/Strength in/)); await step('arrows', () => key('ArrowRight', 'ArrowRight', 'ArrowRight'), 500, 'radar'); console.log(await val()); await step('song', () => tab(/Push/)); await step('enter', () => key('Enter'), 900); await step('pause', () => key(' '), 500, 'song')
  await p.done()
}
