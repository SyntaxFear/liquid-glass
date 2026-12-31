const H = require('./h.cjs')
module.exports = async (x) => { const { p, step, keys, L, log } = await H.start(x, 'fest/App', 'k')
  const tabTo = async (re, back) => { for (let i = 0; i < 45; i++) { const f = await L.foc(p); if (re.test(f)) return; await keys(back ? 'Shift+Tab' : 'Tab') } console.log('!! never reached', re) }
  await keys('Tab'); await log('first tab'); await tabTo(/Choose/); await keys('Enter', 700); await log('choose'); await keys('Space', 300); await tabTo(/Save/); await keys('Enter', 800); await step('saved; focus?')
  await tabTo(/Next card/); await keys('Enter', 700); await tabTo(/Vote/, true); await keys('Enter', 900); await log('voted'); await keys('ArrowRight', 700); await step('arrow in a card'); await keys('ArrowLeft', 700); await log('left')
  await tabTo(/Fox/); await keys('Enter', 900); await log('list vote'); await keys('Tab'); await log('next row')
  await tabTo(/My wristband/, true); await keys('Enter', 1100); await tabTo(/Name on it/); await tabTo(/BUTTON q|^BUTTON .* 4\dx/); await log('keyboard'); 
  for (let i = 0; i < 12 && !/BUTTON/.test(await L.foc(p)); i++) await keys('Tab')
  await log('on a key'); await keys('ArrowRight', 'ArrowRight', 'Enter', 'Space', 'ArrowDown', 'Enter'); await step('typed by keys'); console.log('name', await p.getByRole('textbox', { name: 'Name on it' }).inputValue(), 'note', await p.getByRole('textbox', { name: 'For the desk' }).inputValue())
  await tabTo(/Where from/, true); await keys('"uk', 300); await step('uk'); await keys('Enter', 500); await log('taken'); await tabTo(/Name on it/, true); await keys('"Ana', 'Enter', 1500); await step('sent by Enter'); await tabTo(/Give it back/); await log('band'); await tabTo(/Desk|wristband is/, true); await log('droplet'); await keys('Enter', 800); await step('droplet open'); await keys('Escape', 600); await log('shut'); await tabTo(/Give it back/); await keys('Enter', 900); await step('given back')
  await tabTo(/^BUTTON Cookies/); await keys('Enter', 800); await step('cookies'); await keys('Escape', 700); await log('esc'); await keys('Tab', 'Enter', 900); await step('forget')
  await p.done() }
