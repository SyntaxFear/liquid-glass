const { shot, said, foc } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('depotk/App', { width: 1280, height: 860, wait: 2500, quiet: true, theme: process.env.TH ?? 'light', nogl: !process.env.GL }); let i = 0
  const K = async (n, ks, ms = 500) => { for (const k of [].concat(ks)) { typeof k === 'number' ? await settle(p, k) : k.startsWith('"') ? await p.keyboard.type(k.slice(1), { delay: 30 }) : await p.keyboard.press(k); await settle(p, 60) } await settle(p, ms); await shot(p, 'dk' + ++i); console.log('#', i, n, '|', await foc(p), '|', await said(p)) }
  await K('to the pad, typed wrong', ['Tab', 'Tab', '"258', 'Backspace', '"81'], 1500)
  await K('typed right', ['"2580'], 1300)
  await K('number', ['Tab', 'Tab', 'Tab', 'Tab', '"1002x3'])
  await K('arrows, enter', ['Backspace', 'Home', 'ArrowDown', 'ArrowRight', 'Enter'])
  await K('sheet', ['Tab', 'Enter'], 1300)
  await K('open cascader', ['Enter'], 700)
  await K('right into hall b (fails)', ['ArrowDown', 'ArrowRight'], 1200)
  await K('retry by keys', ['Tab', 'Enter'], 1200)
  await K('in, down, right', ['ArrowRight', 300, 'ArrowDown', 'ArrowRight'], 1200)
  await K('left, left, left', ['ArrowLeft', 300, 'ArrowLeft', 300, 'ArrowLeft'], 400)
  await K('to cold, shelf', ['"c', 'ArrowRight', 400, 'Enter'], 900)
  await K('backspace on it', ['Enter', 500, 'Escape'], 600)
  await K('size, note, enter', ['Tab', 'Tab', '"6', 'Tab', '"heavy', 'Enter'], 1500)
  await K('apps', ['Escape', 300, 'Shift+Tab', 'Shift+Tab', 'Enter'], 900)
  await K('to records', ['ArrowDown', 'Enter'], 1200)
  await K('viewer: search', ['Tab', 'Tab', 'Tab', '"heav', 'ArrowDown', 'End'], 600)
  await K('copy the row', ['Control+c'], 300)
  await K('escape', ['Shift+Tab', 'Escape'], 600)
  await p.done()
}
