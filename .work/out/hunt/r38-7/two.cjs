const { all, page } = require('./h.cjs')
module.exports = async ({ open }) => { for (const theme of (process.env.TH ?? 'light').split(',')) {
  const G = ['linear-gradient(90deg, #ff2d55, #6155f5)', 'linear-gradient(135deg, #00c3d0, #0088ff, #6155f5)', 'conic-gradient(from 0deg, #ff383c, #ffcc00, #34c759, #0088ff, #ff383c)', 'radial-gradient(circle at 30% 40%, #fdf3e1 10%, #ff8d28 40%)']
  const press = (name) => async (p) => { await p.getByRole('button', { name }).first().click(); await p.mouse.move(890, 790); await p.waitForTimeout(900) }
  const cover = async (p) => { await p.locator('[data-slot=color-picker] button').first().click(); await p.mouse.move(890, 790); await p.waitForTimeout(900) }
  const set = (patches, before) => [before, ...[].concat(patches)]
  const live = (open, steps) => steps.map(([n, x]) => [n + ' open', [open, ...[].concat(x)], { again: open }])
  const g = [['value', { value: G[1] }], ['conic', { value: G[2] }], ['radial', { value: G[3] }], ['fast', [{ value: G[1] }, 90, { value: G[2] }, 90, { value: G[0] }]], ['none', { value: null }], ['presets', { presets: true }]]
  const a = [['fewer', { n: 2 }], ['none', { n: 0 }], ['none-more', [{ n: 0 }, 130, { n: 12 }]], ['turned', { turned: true, value: 'People' }], ['columns', { columns: 4, n: 12 }], ['foot', { foot: true }], ['badge', { badge: true, off: true }], ['ar', [page.rtl, { ar: true }]], ['value', { value: 'Billing' }]]
  const r = [['fewer', { n: 3 }], ['more', { n: 10 }], ['fast', [{ n: 2 }, 100, { n: 8 }]], ['turned', { turned: true }], ['spread', { spread: 'top' }], ['radius', { radius: 140 }], ['size', { size: 'sm' }], ['tinted', { tinted: true }], ['off', { off: true }], ['rtl', page.rtl], ['theme', page.turn], ['wide', { pageWidth: 420 }], ['above', { above: 90 }]]
  await all(open, 'two', [
    ['Thread', { list: 'all', send: true }, [['none', { list: 'none' }], ['none-all', [{ list: 'none' }, 130, { list: 'all' }]], ['one', { list: 'one' }], ['turned', { list: 'turned' }], ['removed', { list: 'removed' }], ['liked', { list: 'liked' }], ['many', [{ list: 'many' }, 100, { lines: 2, more: true }]], ['flat', { depth: 0 }], ['deep', [{ depth: 0 }, 100, { depth: 4 }]], ['lines', { lines: 2 }], ['nosend', { send: false, nolike: true }], ['locale', { locale: 'ka' }], ...page.steps]],
    ['Thread', { list: 'all', send: true }, live(async (p) => { await p.getByRole('button', { name: /^Reply/ }).first().click(); await p.keyboard.type('A long answer that goes on. '.repeat(5)); await p.mouse.click(890, 790); await p.waitForTimeout(400) }, [['narrow', { pageWidth: 340 }], ['theme', page.turn], ['rtl', page.rtl], ['liked', { list: 'liked' }], ['turned', { list: 'turned' }]])],
    ['Radial', { n: 6, size: 'lg', spread: 'around', open: true }, r],
    ['Radial', { n: 6, size: 'lg', spread: 'around' }, [['size shut', { size: 'sm' }], ['disabled', { disabled: true }], ['tinted shut', { tinted: true }]]],
    ['Apps', { n: 6, value: 'Mail', size: 'md', columns: 3 }, [['size', { size: 'lg' }], ['plain', { variant: 'plain' }], ...page.steps, ...live(press('Apps'), a)]],
    ['Apps', { n: 6, value: 'Mail', size: 'md', columns: 3, open: true, badge: true }, [['born open', { value: 'Calls' }], ['born open theme', page.turn]]],
    ['Gradient', { value: G[0], size: 'md' }, [...g, ['size', { size: 'lg' }], ['disabled', { disabled: true }], ...page.steps, ...live(cover, [...g, ['theme', page.turn], ['rtl', page.rtl]])]],
    ['Gradient', { value: G[1], size: 'md', open: true, presets: true }, [['born open', { value: G[3] }]]],
  ], { theme }) } }
