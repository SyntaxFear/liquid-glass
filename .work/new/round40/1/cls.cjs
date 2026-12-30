const L = ['', 'max-w-md', 'max-w-md mx-auto', 'w-full', 'w-full max-w-sm', 'w-64', 'w-1/2', 'mt-4', 'mb-8', 'my-6', 'p-6', 'rounded-xl', 'text-lg', 'flex-1', 'grow', 'self-end', 'col-span-2', 'absolute top-4 right-4', 'sticky top-4', 'fixed bottom-4 inset-x-4', 'hidden sm:flex', 'sm:w-80', 'opacity-50', 'z-10']
module.exports = async ({ open, ok }) => {
  const out = []
  for (const width of (process.env.W ?? '1280,390,320').split(',').map(Number)) { const p = await open('cls/All', { nogl: true, width, height: 900, quiet: true })
    for (const place of ['block', 'row', 'col', 'colstart', 'grid']) for (const c of L) {
      await p.evaluate(([c, w]) => window.cls(c, w), [c, place]); await p.waitForTimeout(130)
      const r = await p.evaluate(() => ({ wide: document.documentElement.scrollWidth - document.documentElement.clientWidth, all: Object.fromEntries([...document.querySelectorAll('[data-k]')].map((e) => { const x = e.querySelector('[data-c]') ?? e.firstElementChild; const b = x.getBoundingClientRect(), q = e.getBoundingClientRect(), s = getComputedStyle(x), n = e.querySelector('[data-beside]')?.getBoundingClientRect(); return [e.dataset.k, { w: Math.round(b.width), h: Math.round(b.height), x: Math.round(b.x - q.x), r: Math.round(q.right - b.right), q: Math.round(q.width), mt: s.marginTop + '/' + s.marginBottom, pos: s.position, d: s.display, op: s.opacity, z: s.zIndex, rad: s.borderTopLeftRadius, pad: s.paddingLeft, fs: s.fontSize, n: n && Math.round(n.right - q.right) }] })), bad: [...document.querySelectorAll('[data-bad]')].map((e) => e.textContent) }))
      out.push({ width, place, c, ...r }); if (r.bad.length) console.log('BAD', c, place, r.bad)
    } await p.done() }
  require('fs').writeFileSync(__dirname + '/cls-' + (process.env.W ?? 'all') + '.json', JSON.stringify(out)); ok('ran', true)
}
