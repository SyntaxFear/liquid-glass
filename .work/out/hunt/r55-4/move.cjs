const S = require('./step.cjs'), L = require('./lib.cjs'), PART = process.env.PART ?? 'a', PHONE = !!process.env.PHONE
module.exports = async ({ open, ok }) => {
  const p = await open('move/App', { nogl: !process.env.GL, theme: process.env.DARK ? 'dark' : 'light', ...(PHONE ? { width: 390, height: 800, touch: true } : { width: 1100, height: 900 }) })
  const st = S(p, 'mv' + (PHONE ? 'p' : 'm') + PART), B = (name, x = true) => p.getByRole('button', { name, exact: x }), go = (l) => (PHONE ? l.tap() : l.click())
  const tab = async (n) => { await go(p.getByRole('tab', { name: n })); await p.waitForTimeout(800) }, D = p.getByRole('dialog'), ch = async (sel, o) => { await go(p.getByRole('combobox', { name: sel }).or(p.getByRole('button', { name: new RegExp('^' + sel) })).first()); await p.waitForTimeout(700); await go(p.getByRole('option', { name: o, exact: true })); await p.waitForTimeout(500) }
  if (PART === 'a') {
    const m = B('Magnify'), at = async () => { const b = await m.boundingBox(); return [b.x + b.width * 0.12, b.y + b.height * 0.87] }
    await st('lens put down', async () => { const [x, y] = await at(); PHONE ? await p.touchscreen.tap(x, y) : await p.mouse.click(x, y) })
    await st('study', () => go(B('Study')))
    await st('look at all', () => go(B('Look at all')), 1100)
    await st('next', () => go(D.getByRole('button', { name: 'Next' })))
    await st('close', () => go(D.getByRole('button', { name: 'Close' })))
    await st('not the piano', () => go(B('Not the piano')))
    await st('less', async () => { for (const w of ['sofa', 'plants', 'cat', 'bicycle']) { await go(B('Not the ' + w)); await p.waitForTimeout(250) } })
    await st('none', () => go(B('Not the forty boxes of books')))
  }
  if (PART === 'b') {
    await tab('Where')
    const from = p.getByRole('group', { name: 'From' }), to = p.getByRole('group', { name: 'To' })
    await st('from', async () => { await from.getByRole('textbox', { name: /Street/ }).fill('Ring 4'); await from.getByRole('textbox', { name: /Postal/ }).fill('53111'); await from.getByRole('textbox', { name: /City/ }).fill('Bonn') })
    await st('same', () => go(p.getByRole('checkbox')))
    await st('from goes on', () => from.getByRole('textbox', { name: /City/ }).fill('Bonn am Rhein'))
    await st('sent same', () => go(B('Save')), 1300)
    await st('not same', () => go(p.getByRole('checkbox')))
    await st('mum', () => ch('One you know', 'Mum'))
    await st('work', () => ch('One you know', 'Work'))
    await st('sent', () => go(B('Save').or(B(/Sav|Sent/)).first()), 1300)
  }
  if (PART === 'c') {
    await tab('Day')
    await st('slot ana', () => go(p.getByRole('option').nth(1)))
    await st('bo', () => ch('Crew', 'Bo'))
    await st('too early', () => go(B('Book')))
    await st('slot bo', () => go(p.getByRole('option').first()))
    await st('ana keeps', () => ch('Crew', 'Ana'))
    await st('cy has none', () => ch('Crew', 'Cy'))
    await st('back to ana', () => ch('Crew', 'Ana'))
    await st('month', async () => { await go(p.getByRole('button', { name: /Rent the old/ })); await p.waitForTimeout(600); await go(D.getByRole('button', { name: 'Next' })); await p.waitForTimeout(500); await go(D.getByRole('gridcell', { name: /February/ })) })
    await st('book', () => go(B('Book')), 1300)
    await st('reset', () => go(B('Start again')))
  }
  if (PART === 'd') {
    await tab('Cost')
    await st('yen, ja', async () => { await ch('Money', 'JPY'); await ch('Language', 'ja') })
    await st('van fails', () => go(p.getByRole('article').first().getByRole('button')), 1200)
    await st('chf, de', async () => { await ch('Money', 'CHF'); await ch('Language', 'de') })
    await st('crew', () => go(p.getByRole('article').nth(1).getByRole('button')), 1500)
    await st('live and read', async () => { await go(B('Live')); const c = p.getByRole('slider', { name: 'Diesel' }); await c.scrollIntoViewIfNeeded(); await c.focus(); await p.keyboard.press('End') }, 200)
    await st('later', null, 3000)
    await st('to the left', () => p.keyboard.press('ArrowLeft'), 2000)
    await st('stop', () => go(B('Stop')))
    await tab('News')
    await st('wrong code', () => go(B('With a code')), 1300)
    await st('key', () => go(B('With a key')), 1500)
    await st('fold out', () => go(p.getByRole('button', { name: /more/ }).first()))
    await st('clear group, server refuses', () => go(B(/Clear Crew/)), 600)
    await st('back again', null, 1500)
  }
  await p.done()
}
