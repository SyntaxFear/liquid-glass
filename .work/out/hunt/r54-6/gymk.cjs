const H = require('./h.cjs')
module.exports = async (x) => { const { p, step, keys, L, log } = await H.start(x, 'gym/App', 'k')
  const tabTo = async (re, back) => { for (let i = 0; i < 25; i++) { const f = await L.foc(p); if (re.test(f)) return; await keys(back ? 'Shift+Tab' : 'Tab') } console.log('!! never reached', re) }
  await tabTo(/Reps/); await log('reps'); await keys('"12', 'Tab', 'Enter', 1000); await step('done by Enter'); await keys('Tab', 'Tab'); await log('two on'); await tabTo(/Next card/); await keys('Enter', 700, 'Enter', 900); await step('last by next twice')
  await tabTo(/Done/, true); await keys('Enter', 1000); await step('done last'); await tabTo(/Done/); await keys('Enter', 900); await step('then'); await tabTo(/Done/); await keys('Enter', 1100); await step('all done'); console.log(await L.tree(p, '#root'))
  await keys('F6', 300); await log('F6'); await keys('Tab', 'Tab'); await log('in toast'); await keys('Enter', 1200); await step('undo by key'); 
  await tabTo(/Rest|Yoga/, true); await log('island'); await keys('Enter', 900); await step('island open'); await keys('Tab', 'Escape', 700); await log('esc'); 
  await tabTo(/BUTTON Today/); await keys('ArrowRight', 'ArrowRight', 1800); await step('sets'); await tabTo(/Month/, true); await keys('Enter', 700, 'ArrowUp', 'Enter', 1700); await step('sept?'); await keys('Enter', 700, 'PageUp', 300); await log('pageup in months'); await keys('Escape', 500); await tabTo(/Month/); await keys('Enter', 600, '"a', 'Enter', 1700); await step('a letter'); await tabTo(/Sets by/); await keys('End', 500); await step('end point'); await keys('ArrowLeft', 'ArrowLeft', 500); await log('two left'); await keys('Tab', 400); await step('left the plot')
  await p.done() }
