module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'arc2'), { step } = L
  const p = await open('archive/App', { nogl: true, width: 1280, height: 800, wait: 1300 }), k = async (...a) => { for (const c of a) { await p.keyboard.press(c); await settle(p, 90) } }
  await k('Tab', 'Tab'); await step(p, 'tab2', 200); await k('Tab', 'Tab', 'Tab', 'Tab', 'Tab'); await step(p, 'tab7', 200); await k('Tab'); await step(p, 'in list', 200); await k('Tab', 'Tab', 'Tab'); await step(p, 'rows', 300)
  await k('Space'); await step(p, 'space', 400); await k('End'); await step(p, 'End', 1200); await k('Tab'); await step(p, 'tab after end', 400); await k('Shift+Tab', 'Shift+Tab'); await k('Enter'); await step(p, 'enter', 1100)
  await k('Tab'); await step(p, 'eq', 200); await k('ArrowUp', 'ArrowUp', 'ArrowRight', 'Shift+ArrowDown', 'End'); await step(p, 'eq set', 300); await k('Tab', 'ArrowRight', 'Shift+ArrowUp'); await step(p, 'pad', 300); await k('Tab', 'Enter'); await step(p, 'as it was', 400)
  await k('Shift+Tab', 'PageUp', 'Home'); await step(p, 'pad home', 300); await k('Tab', 'Tab', 'Tab'); await step(p, 'keep?', 200); await k('Enter'); await step(p, 'kept', 1000)
  await k('Tab', 'Tab', 'Tab'); await step(p, 'on', 300)
  await p.getByRole('link', { name: 'Activity' }).focus(); await k('Enter'); await step(p, 'feed', 500); await p.evaluate(() => { someone() }); await settle(p, 400); await k('Tab', 'Tab', 'Tab'); await step(p, 'tabs feed', 300); await k('Enter'); await step(p, 'enter', 500)
  L.sheet(5, 560); await p.done() }
