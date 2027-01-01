module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'pip1'), { step } = L
  const p = await open('pipes/App', { nogl: true, width: 1280, height: 860, wait: 1300 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), bx = (l) => l.boundingBox()
  await step(p, 'there', 300)
  const j = await bx(p.getByRole('slider', { name: 'Drive' })); console.log(JSON.stringify(j)); const s = await p.evaluate(() => { const e = document.querySelector('[data-slot=joystick]') ?? [...document.querySelectorAll('canvas,input[type=range]')][0]; return e?.outerHTML.slice(0, 300) })
  const cx = j.x + j.width / 2, cy = j.y + j.height / 2
  await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + 60, cy - 10, { steps: 5 }); await step(p, 'pushing', 900); await step(p, 'low while held', 1500); await p.mouse.up(); await step(p, 'let go', 400)
  await p.getByRole('dialog').getByRole('button', { name: 'Charge' }).click(); await step(p, 'charging', 4500); await b('Unplug').click(); await step(p, 'unplugged', 700)
  await p.getByRole('combobox', { name: /Robot/ }).click(); await settle(p, 400); await p.getByRole('option', { name: 'Newt' }).click(); await step(p, 'no reading', 900)
  await p.getByRole('combobox', { name: /Robot/ }).click(); await settle(p, 400); await p.getByRole('option', { name: 'Eel' }).click(); await settle(p, 600)
  await p.getByRole('switch').click(); await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + 40, cy - 60, { steps: 5 }); await step(p, 'eel, four ways', 600); await p.mouse.up()
  const l = await bx(p.getByRole('group', { name: 'Lamp' })); await p.mouse.click(l.x + l.width * .8, l.y + l.height * .4); await step(p, 'lamp', 500); await p.mouse.dblclick(l.x + l.width * .3, l.y + l.height * .6); await step(p, 'lamp twice', 500)
  await p.getByRole('tab', { name: 'Crew' }).click(); await step(p, 'crew', 900); await p.getByText('Tom Achterberg').click(); await step(p, 'tom', 800); await b('Watch Tom Achterberg').click(); await step(p, 'watched', 900)
  await p.getByRole('button', { name: /South|2/ }).first().click({ timeout: 3000 }).catch((e) => console.log('no disc button')); await step(p, 'south open', 900); await p.getByText('Sara Haddad').click({ timeout: 3000 }).catch(() => console.log('no sara')); await step(p, 'sara', 700); await b('Watch Sara Haddad').click({ timeout: 3000 }).catch(() => 0); await step(p, 'sara refuses', 900)
  await b('Send South home').click(); await step(p, 'south gone', 900); await b('Undo').click(); await step(p, 'back', 900)
  await p.getByRole('tab', { name: 'Shift' }).click(); await step(p, 'shift', 1400); const w = await bx(p.getByRole('listbox', { name: 'Hours' })); await p.mouse.move(w.x + w.width / 2, w.y + w.height / 2); await p.mouse.wheel(0, 400); await step(p, 'wheel', 1200); await b('Set it').click(); await step(p, 'sent', 1100)
  await p.getByRole('tab', { name: 'Log' }).click(); await step(p, 'log', 900); await p.evaluate(() => { other(); other(); other() }); await step(p, 'others', 600); await b(/new/).click(); await step(p, 'brought', 600); await p.getByRole('tab', { name: 'Drive' }).click(); await step(p, 'drive again', 900)
  L.sheet(5, 560); await p.done() }
