// keys alone
module.exports = async ({ open, ok, settle }) => {
  const p = await open('qso/App', { nogl: true, width: 1000, height: 860 })
  const { step, b, pic, foc } = require('/home/user/liquid-glass/.work/out/hunt/r55-7/lib.cjs')({ ok, settle }, p, 'qk')
  const k = (...ks) => async () => { for (const x of ks) { await p.keyboard.press(x); await settle(p, 130) } }
  const to = async (re, back) => { for (let i = 0; i < 40; i++) { await p.keyboard.press(back ? 'Shift+Tab' : 'Tab'); if (re.test(await foc())) return } throw new Error('never at ' + re) }
  await step('record', async () => { await to(/JA1NUT/); await k('Enter')() }, 1000)
  await step('tree', async () => { await to(/treeitem/); await k('End', 'ArrowLeft', 'ArrowLeft')() }, 600)
  await step('letter', k('b', 'r'), 400); await step('copy', k('Control+c'), 500)
  await step('search', async () => { await to(/Search/, true); await p.keyboard.type('pm95') }, 500)
  await step('search', async () => { await k('Control+a')(); await p.keyboard.type('5'); await settle(p, 400); await k('ArrowDown', 'ArrowDown')() }, 500); await pic('2')
  await step('esc', async () => { await to(/Search/, true); await k('Escape')() }, 400); await step('esc', k('Escape'), 900)
  await step('open', async () => { await to(/JA1NUT/); await k('Enter')() }, 900)
  await step('tree', async () => { await to(/treeitem/); await k('End', 'ArrowUp', '*', 'End')() }, 600)
  await step('came', async () => { await to(/Card came/); await k('Enter', 'Enter')() }, 700); await pic('6')
  await step('back', async () => { await to(/treeitem/, true); await k('End')() }, 600); await pic('7')
  await p.done()
}
