module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'ski3'), { step } = L
  const p = await open('ski/Ski', { nogl: true, width: 1280, height: 900, wait: 1600 }), { k, tabTo } = require('./keys.cjs')(x, p)
  await k('Tab'); await step(p, 'first stop'); await k('Enter'); await step(p, 'apps'); await k('ArrowDown', 'ArrowDown'); await step(p, 'moved'); await k('Escape'); await step(p, 'shut')
  await tabTo(/^Ana Beridze/, 20); await k('Enter'); await step(p, 'user menu'); await k('ArrowDown', 'ArrowDown'); await step(p, 'in it'); await k('Escape'); await step(p, 'back on user')
  await tabTo(/^Lifts$/, 30); await k('Enter'); await step(p, 'dialog', 900); await k('Tab', 'Tab'); await step(p, 'inside'); await k('ArrowDown', 'Space'); await step(p, 'ticked'); await k('Escape'); await step(p, 'left', 700)
  await tabTo(/People an hour|^People/, 30).catch(() => {}); await k('ArrowRight'); await step(p, 'treemap'); await tabTo(/^Gondola/, 20); await k('Enter'); await step(p, 'marked')
  await tabTo(/^Lifts,|^Lifts.*running/, 20); await k('ArrowRight', 'End', 'Home'); await step(p, 'dock')
  L.sheet(6, 420); await p.done() }
