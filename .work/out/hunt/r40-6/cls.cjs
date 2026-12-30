const C = ['', 'max-w-md', 'max-w-md mx-auto', 'w-full', 'w-full max-w-sm', 'w-64', 'w-1/2', 'mt-4', 'my-6', 'p-6', 'rounded-xl', 'shadow-none', 'text-sm', 'text-lg', 'font-semibold', 'text-neutral-500', 'bg-white', 'absolute top-4 right-4', 'sticky top-4', 'fixed bottom-4 inset-x-4', 'hidden sm:flex', 'sm:w-80', 'opacity-50', 'z-10']
const FLEX = ['', 'flex-1', 'grow', 'self-end', 'w-full', 'max-w-md', 'ml-auto', 'w-64']
const fs = require('fs')
module.exports = async ({ open, ok }) => {
  const out = {}
  for (const width of (process.env.W ?? '1280,390,320').split(',').map(Number)) {
    const p = await open('cls/One', { nogl: true, width, height: 900, quiet: true })
    for (const [box, list] of [['', C], ['flex items-start gap-2', FLEX], ['flex flex-col', FLEX], ['grid grid-cols-3 gap-2', ['', 'col-span-2']]]) for (const c of list) {
      await p.evaluate(([a, b]) => window.put(a, b), [c, box]); await p.waitForTimeout(250)
      const r = await p.evaluate(() => [document.documentElement.scrollWidth, ...[...document.querySelectorAll('[data-k]')].map((e) => { const x = e.firstElementChild, b = x.getBoundingClientRect(), o = e.getBoundingClientRect(), s = getComputedStyle(x); return [e.dataset.k, Math.round(b.left - o.left), Math.round(b.width), Math.round(b.height), Math.round(o.width), s.marginTop, s.padding, s.position, s.borderRadius, s.display, s.opacity, s.fontSize, s.color, s.backgroundColor, x.scrollWidth - x.clientWidth] })])
      out[`${width}|${box}|${c}`] = r
    }
    await p.done()
  }
  fs.writeFileSync(__dirname + '/cls-' + (process.env.W ?? 'all').replace(/,/g, '-') + '.json', JSON.stringify(out)); ok('measured', true)
}
