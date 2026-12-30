const L = ['', 'md:absolute md:top-4 md:right-4', 'fixed bottom-4 inset-x-4 md:static', 'sm:hidden', 'max-md:hidden', 'hidden sm:flex', 'hidden sm:block', 'md:w-1/2', 'mx-4 md:mx-0', 'mx-4', 'm-4', 'lg:mx-8', 'max-md:mx-4', '-mx-4', 'mx-4 md:w-80', 'inset-x-0 mx-auto absolute max-w-sm', 'absolute inset-0', 'absolute left-1/2 -translate-x-1/2', 'absolute left-1/2 -translate-x-1/2 w-60','md:fixed md:inset-x-4 md:bottom-4', 'absolute inset-x-4 md:right-4 md:left-auto md:w-96', 'mx-auto max-w-sm', 'mx-auto', 'ms-auto', 'w-full md:w-auto', 'w-fit', 'mx-4 max-w-sm', 'absolute left-4 right-4 md:relative', 'self-center', 'justify-self-center']
module.exports = async ({ open, ok }) => {
  if (!process.env.CLS) return ok('places: with CLS=1', true)
  const out = []
  for (const width of (process.env.W ?? '1280').split(',').map(Number)) { const p = await open('parts/All', { nogl: true, width, height: 900, quiet: true })
    for (const place of (process.env.P ?? 'block,row,col,colstart,grid,ulpad,ulspace,prose,center,stars').split(',')) for (const c of L) {
      await p.evaluate(([c, w]) => window.cls(c, w), [c, place]); await p.waitForTimeout(90)
      const r = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-k]')].map((e) => { const x = (e.dataset.k === 'h radial' ? null : e.querySelector('[data-c]')) ?? e.querySelector('[data-box]').firstElementChild; const b = x.getBoundingClientRect(), q = e.getBoundingClientRect(), s = getComputedStyle(x), n = e.querySelector('[data-beside]').getBoundingClientRect(); return [e.dataset.k, { x: Math.round(b.x - q.x), r: Math.round(q.right - b.right), w: Math.round(b.width), h: Math.round(b.height), y: Math.round(b.y - (s.position === 'fixed' ? 0 : q.y)), pos: s.position, d: s.display === 'none' ? 'none' : 'on', m: s.margin, pad: s.padding, n: Math.round(q.right - n.right), data: x.hasAttribute('data-c') }] })))
      out.push({ width, place, c, r })
    } await p.done() }
  require('fs').writeFileSync(__dirname + '/parts-' + (process.env.PATCH ? 'p' : '') + (process.env.W ?? '1280') + '.json', JSON.stringify(out)); ok('ran', true)
}
