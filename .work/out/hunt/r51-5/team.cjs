module.exports = async (x) => { const { open, ok, settle } = x, { J, heard, keys, finger, look } = require('./lib.cjs')(x)
 const MODES = { m: { width: 1280, height: 900 }, t: { width: 390, height: 844, touch: true }, k: { width: 1280, height: 900 } }
 for (const k of (process.env.MODE ?? 'm').split('')) { const o = { nogl: true, ...MODES[k] }, p = await open('team/App', o)
  const s = async () => (await p.locator('[data-s]').innerText()).replace(/"cities.*?\],/, '')
  const clocks = async (n = 'Offices') => (await p.getByRole('list', { name: n }).locator('li').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').replace(/(0 1 2 3 4 5 6 7 8 9 ?:? ?)+/g, '')).join(' / ')
  const say = async (w, extra = '') => console.log(k, w, await s(), J(await look(p)), J((await heard(p)).slice(-5)), extra)
  const shot = (n) => p.screenshot({ path: `${__dirname}/team-${k}-${n}.png` })
  const press = async (l, ms = 600) => { if (k === 't') await l.tap(); else if (k === 'k') { await l.focus(); await p.keyboard.press('Enter') } else await l.click(); await settle(p, ms) }
  const B = (n, e = true) => p.getByRole('button', { name: n, exact: e })
  const menu = async () => { if (k === 't') await press(B('Toggle sidebar').first(), 900) }
  try {
  await say('start'); await settle(p, 900); await say('come'); await shot('01'); console.log(await clocks())
  if (k === 't') { const r = await p.getByRole('listitem').filter({ hasText: /Tokyo/ }).boundingBox(); await (await finger(p)).drag(r.x + r.width * 0.8, r.y + r.height / 2, -120, 0); await settle(p, 700); await shot('00'); await B('Remove').last().tap(); await settle(p, 1000) } else { await press(p.getByRole('listitem').filter({ hasText: /Tokyo/ }).getByRole('button', { name: 'More' }), 600); await press(p.getByRole('menuitem', { name: 'Remove' }), 900); }
  await say('taken', await clocks()); await press(B('Undo'), 700); await say('undone', await clocks())
  await press(p.getByRole('combobox', { name: /One more/ }), 800); await p.keyboard.press('End'); if (k === 't') await p.getByRole('option', { name: /New_York/ }).tap(); else await p.keyboard.press('Enter'); await settle(p, 800); await say('added', await clocks())
  await press(p.getByRole('article').first().getByRole('button'), 600); await say('unfold', (await p.getByRole('article').first().innerText()).replace(/\s+/g, ' '))
  await press(B('Plan it'), 900); await say('plan'); await shot('02'); await press(p.getByRole('dialog').getByRole('option', { name: /10:00/ }), 700); await say('10', await clocks('Then')); await shot('03'); await press(p.getByRole('dialog').getByRole('option', { name: /4:00/ }), 700); console.log(await clocks('Then'))
  await press(B('Plan'), 900); await say('planned', await clocks()); await press(B('Move it'), 900); await say('again', await clocks('Then')); await keys(p, ['Escape'], 800); await say('esc', await clocks()); await shot('04')
  await press(B('New'), 700); await press(p.getByRole('menuitem', { name: 'Vote' }), 1000); await say('vote'); await press(p.getByRole('checkbox', { name: 'Boats' }), 300); if (k === 'k') await keys(p, [' ', 'ArrowDown', ' '], 200); await press(B('End the vote'), 700); await say('over', await p.getByRole('dialog').innerText().then((t) => t.replace(/\s+/g, ' '))); await shot('05'); await press(B('Open again'), 500); await keys(p, ['Escape'], 800); await say('vote shut')
  await press(p.getByRole('link', { name: 'Join the call' }), 400); await say('calling'); await settle(p, 900); await say('in call'); await shot('06'); await press(B(/captions/i, false), 300); await say('captions'); await press(B('Dark'), 600)
  await press(B('New'), 700); await shot('07'); await press(p.getByRole('menuitem', { name: 'Vote' }), 1000); await say('vote in call'); await shot('08'); await keys(p, ['Escape'], 800); await say('back in call')
  await press(B('Leave'), 900); await say('leave failed'); await press(B('Leave'), 1000); await say('left', (await p.getByRole('article').first().innerText()).replace(/\s+/g, ' ')); await shot('09')
  await menu(); await press(p.getByRole('button', { name: /^Workspace/ }), 700); await say('spaces'); await shot('10'); await press(p.getByRole('menuitemradio', { name: /Personal/ }), 200); await say('solo at once', await p.getByRole('meter').getAttribute('aria-valuetext').catch(() => '-')); await settle(p, 900); await say('solo'); await shot('11')
  await press(p.getByRole('button', { name: /^Workspace/ }), 700); await press(p.getByRole('menuitem', { name: 'Plan a call' }), 1000); await say('plan from menu'); await shot('12'); await keys(p, ['Escape'], 800); await say('esc 2'); if (k === 't') { await keys(p, ['Escape'], 800); await say('esc 3') }
  await press(p.getByRole('toolbar', { name: 'Quick' }).getByRole('link', { name: /Call/ }), 1300); await say('dock call'); await press(p.getByRole('toolbar', { name: 'Quick' }).getByRole('link', { name: /Board/ }), 900); await say('dock board', await clocks()); await shot('13')
  } catch (e) { console.log('STOP', e.message.slice(0, 500)); await say('at'); await shot('stop') }
  await p.done() }
}
