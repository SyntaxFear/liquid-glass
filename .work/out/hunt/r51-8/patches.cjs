// A or B: the first two, glass-form.tsx (inv.cjs, inv2.cjs). The third, glass-lightbox.tsx (gal.cjs).
module.exports = [
  ['glass-form.tsx', 'const refused = useRef(false)', 'const refused = useRef<EventTarget | null>(null)'],
  ['glass-form.tsx', `if (refused.current) return event.preventDefault()
        refused.current = true
        setTimeout(() => (refused.current = false))`, `// (Asked twice in one turn, \`checkValidity()\` and then \`reportValidity()\`, the first is the first again. One that is not to be seen takes no focus.)
        if (refused.current && refused.current !== event.target) return event.preventDefault()
        if ((event.target as HTMLElement).checkVisibility?.() === false) return
        refused.current = event.target
        setTimeout(() => (refused.current = null))`],
  ...require('./lbp.cjs'),
]
