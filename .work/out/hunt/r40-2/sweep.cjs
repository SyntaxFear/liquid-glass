const C = [['', 'block'], ['max-w-md', 'block'], ['max-w-md mx-auto', 'block'], ['w-full', 'block'], ['w-full max-w-sm', 'block'], ['w-64', 'block'], ['w-1/2', 'block'], ['mt-4', 'block'], ['mb-8', 'block'], ['my-6', 'block'], ['p-6', 'block'], ['rounded-xl', 'block'], ['shadow-none', 'block'], ['text-sm', 'block'], ['text-lg', 'block'], ['font-semibold', 'block'], ['text-neutral-500', 'block'], ['bg-white', 'block'], ['', 'row'], ['flex-1', 'row'], ['grow', 'row'], ['max-w-md', 'row'], ['w-64', 'row'], ['', 'col'], ['self-end', 'col'], ['max-w-md', 'col'], ['mx-auto max-w-md', 'col'], ['flex-1', 'col'], ['', 'grid'], ['col-span-2', 'grid'], ['max-w-md', 'grid'], ['w-full', 'grid'], ['absolute top-4 right-4', 'block'], ['sticky top-4', 'block'], ['fixed bottom-4 inset-x-4', 'block'], ['hidden sm:flex', 'block'], ['sm:w-80', 'block'], ['opacity-50', 'block'], ['z-10', 'block']]
module.exports = async ({ open, ok, settle }) => {
  for (const [vw, w] of [[1280, 600], [390, 358], [320, 288]]) {
    const p = await open('sweep/One', { nogl: true, width: vw, height: 800, quiet: true })
    for (const [c, box] of C) {
      await p.evaluate((o) => window.put(o), { c, w, box }); await settle(p, 160)
      const r = await p.evaluate(({ c, box, w }) => {
        const out = [], root = (k) => { const b = document.querySelector(`[data-k="${k}"]`); const e = k === 'back' ? b.querySelector('a') : [...b.children].filter((x) => x.tagName !== 'SPAN' || b.children.length === 1).map((x) => (getComputedStyle(x).display === 'contents' ? x.firstElementChild : x))[0] ?? b.lastElementChild; return [b, e] }
        const P = ['margin-top', 'margin-bottom', 'padding-top', 'padding-left', 'border-top-left-radius', 'box-shadow', 'font-size', 'font-weight', 'color', 'background-color', 'flex-grow', 'align-self', 'grid-column-start', 'position', 'opacity', 'z-index', 'display', 'max-width']
        const [rb, re] = root('REF'), [, r0] = root('REF0'), a = getComputedStyle(re), z = getComputedStyle(r0)
        const diff = P.filter((x) => a[x] !== z[x] || a.getPropertyValue(x) !== z.getPropertyValue(x)), rr = re.getBoundingClientRect(), rbx = rb.getBoundingClientRect()
        for (const b of document.querySelectorAll('[data-k]')) {
          const k = b.dataset.k; if (k.startsWith('REF')) continue
          const [, e] = root(k), s = getComputedStyle(e), B = b.getBoundingClientRect(), R = e.getBoundingClientRect(), bad = []
          for (const x of diff) if (s.getPropertyValue(x) !== a.getPropertyValue(x)) bad.push(`${x}: ${s.getPropertyValue(x).slice(0, 50)} not ${a.getPropertyValue(x).slice(0, 50)}`)
          if (R.width && R.right > B.right + 1 && !/absolute|fixed/.test(c)) bad.push(`WIDER ${Math.round(R.width)} at ${Math.round(R.left - B.left)} in ${B.width}`)
          if (/(^| )(w-|sm:w-)|fixed|col-span/.test(c) && Math.abs(R.width - rr.width) > 1) bad.push(`width ${Math.round(R.width)} not ${Math.round(rr.width)}`)
          if (/mx-auto|absolute|fixed|self-end/.test(c) && R.width && Math.abs((R.left + R.width / 2 - B.left) - (/absolute|self-end/.test(c) ? B.width - (/abs/.test(c) ? 16 : 0) - R.width / 2 : /fixed/.test(c) ? rr.left + rr.width / 2 - B.left : B.width / 2)) > 1.5) bad.push(`place left=${Math.round(R.left - B.left)} w=${Math.round(R.width)}`)
          // what sticks out of the part
          if (R.width) { let worst = 0, who = ''; for (const d of e.querySelectorAll('*')) { if (d.closest('.sr-only,[aria-hidden],svg,[inert]')) continue; const q = d.getBoundingClientRect(); if (!q.width || !d.childNodes.length) continue; let clip = false; for (let n = d.parentElement; n && n !== e.parentElement; n = n.parentElement) if (/hidden|clip|auto|scroll/.test(getComputedStyle(n).overflowX)) clip = true; if (clip) continue; const o = Math.max(q.right - R.right, R.left - q.left); if (o > worst + 1) { worst = o; who = d.tagName + '.' + String(d.className).slice(0, 60) } } if (worst > 3) bad.push(`inner sticks out ${Math.round(worst)} ${who}`) }
          if (!c) bad.push(`base ${Math.round(R.width)}x${Math.round(R.height)}`)
          if (bad.length) out.push(`${k}: ${bad.join(' | ')}`)
        }
        return out
      }, { c, box, w })
      if (r.length) console.log(`## ${vw} [${c}] ${box}\n` + r.join('\n'))
    }
    await p.done()
  }
}
