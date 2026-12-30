const BLOCK = ['', 'mx-4', 'mx-4 md:mx-0', 'md:mx-4', 'md:ml-64', 'max-md:mx-4', '-mx-4 md:mx-0', '-mx-4', 'md:-mx-4', 'fixed inset-x-4', 'fixed inset-x-4 md:static', 'md:absolute md:inset-x-4', 'max-md:fixed max-md:inset-x-4', 'inset-x-0 mx-auto absolute max-w-60', 'absolute inset-0', 'absolute inset-x-0', 'absolute left-1/2 -translate-x-1/2', 'absolute left-1/2 -translate-x-1/2 w-60', 'md:absolute md:right-4', 'md:relative', 'hidden md:block', 'hidden md:flex', 'md:hidden', 'max-md:hidden', 'md:w-1/2', 'max-w-sm mx-auto', 'max-w-sm md:mx-auto', 'w-60 mx-auto', 'sticky top-0', 'md:sticky md:top-0', 'float-right w-40', 'max-w-sm mx-4', 'px-10', 'md:p-10', 'border-4', 'invisible md:visible', 'order-2', 'w-[calc(100%-2rem)] mx-4', 'w-screen', 'me-6', 'absolute end-0', 'md:fixed md:inset-x-0 md:bottom-0', 'min-w-0', 'min-w-80','max-w-prose', 'w-full mx-4', 'md:max-w-xs']
const FLEX = ['', 'flex-1', 'grow', 'w-full', 'ml-auto', 'mx-4', 'mx-auto', 'max-w-60', 'self-end', 'self-center', 'md:w-1/2', 'md:flex-1','w-1/3','basis-1/2', 'shrink-0 w-64', 'md:mx-4']
const RULES = [['*:mx-4 md:*:mx-8', ''], ['space-y-4', ''], ['divide-y', ''], ['[&>*]:absolute [&>*]:inset-x-4', ''], ['p-4 *:w-1/2', ''], ['*:max-w-60', ''], ['[&>*]:hidden md:[&>*]:block', ''], ['max-md:*:hidden', ''], ['prose', '']]
module.exports = async ({ open, ok }) => {
  for (const width of (process.env.W ?? '1280,390').split(',').map(Number)) {
    const p = await open('cls/One', { nogl: true, width, height: 900, quiet: true })
    for (const [box, list] of [['', BLOCK], ['flex flex-row items-start gap-2', FLEX], ['flex flex-col', FLEX], ['grid grid-cols-3 gap-2', ['', 'col-span-2', 'mx-4', 'justify-self-end', 'md:col-span-2', 'place-self-center']], ...RULES.map(([b, c]) => [b, [c]])]) for (const c of list) {
      await p.evaluate(([a, b]) => window.put(a, b), [c, box]); await p.waitForTimeout(130)
      const r = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-k]')].map((e) => { const x = e.firstElementChild, b = x.getBoundingClientRect(), o = e.getBoundingClientRect(), s = getComputedStyle(x), inner=e.querySelector('footer>*'); const y = s.display === 'contents' ? x.firstElementChild : x, q = y.getBoundingClientRect(), t = getComputedStyle(y); return [e.dataset.k, [Math.round(q.left - o.left), Math.round(q.width), t.position, t.display === 'none' ? 'none' : 'seen', t.visibility, Math.round(q.height)]] })))
      const bad = (keys, base) => { for (const k of keys) { const a = r[k], b = r[base]; if (!a) { console.log('missing', k); continue } const d = []; if (Math.abs(a[0] - b[0]) > 1) d.push(`left ${a[0]}/${b[0]}`); if (base === 'div' && Math.abs(a[1] - b[1]) > 1) d.push(`width ${a[1]}/${b[1]}`); if (base === 'btn' && (/(^|\s)w-/.test(c) || a[1] > width) && Math.abs(a[1] - b[1]) > 1) d.push(`width ${a[1]}/${b[1]}`); for (const i of [2, 3, 4]) if (a[i] !== b[i] && !(i === 2 && b[2] === 'static' && a[2] === 'relative')) d.push(`${a[i]}/${b[i]}`); if (/inset-0/.test(c) && Math.abs(a[5] - b[5]) > 1) d.push(`height ${a[5]}/${b[5]}`); if (d.length) (out[`${d.join(' ')}`] ??= []).push(k) } }
      const out = {}, O = ['recorder', 'font', 'lang', 'hold', 'holdSoft', 'control', 'controlGlass', 'controlBare']
      bad(Object.keys(r).filter((k) => !O.includes(k) && k !== 'div' && k !== 'btn'), 'div'); bad(O, 'btn')
      if (Object.keys(out).length) console.log(`${width} [${box}] "${c}"\n` + Object.entries(out).map(([a, b]) => `     ${a}: ${b.join(' ')}`).join('\n'))
    }
    await p.done()
  }
  ok('measured', true)
}
