module.exports = async (x) => { const L = require('./lib.js')('b', x), c = L.case
  await c('QL open while closing', 'QL', { open: true, index: 0 }, [[{ open: false }, 120], [{ open: true }, 2600]])
  await c('SP emptied filled size', 'SP', { ground: 'none' }, [[{ data: 'none' }, 50], [{ data: 'b', size: 'lg' }, 50], [{ data: 'a', size: 'sm' }, 700]])
  await c('SP plane narrow rtl dark', 'SP', { ground: 'none' }, [[{ data: 'b', value: ['D9', 'D10'] }, 100], [{ '@width': 360, '@theme': 'dark' }, 100], [{ '@dir': 'rtl', '@lang': 'ar', taken: ['D1'] }, 700]])
  await c('SP props', 'SP', { ground: 'none' }, [[{ disabled: 1, legend: false, stage: false }, 100], [{ disabled: 0, readOnly: 1, noTiers: 1 }, 100], [{ readOnly: 0, legend: true, stage: 'Front', noTiers: 0, hidden: 1 }, 100], [{ hidden: 0, value: ['A2', 'B1'] }, 700]])
  const p = await L.open('SP', { ground: 'none', data: 'b', value: ['D16'] }, { width: 360, dir: 'rtl' }); await p.waitForTimeout(300); console.log(await p.evaluate(() => { const e = document.querySelector('[data-row]').parentElement.parentElement; return [e.scrollLeft, e.scrollWidth, e.clientWidth, document.querySelector('[role=checkbox][aria-checked=true]').getBoundingClientRect().left] })); await p.screenshot({ path: '/home/user/liquid-glass/.work/out/hunt/r38-6/x-sp.png' }); await p.done()
}
