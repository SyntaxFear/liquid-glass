module.exports={
 'glass-alert.tsx':[["    el.style.setProperty('--glass-fold-gap', `${gap + el.offsetHeight - el.clientHeight}px`)","    const fresh = open && !el.style.getPropertyValue('--glass-fold-gap')\n    if (fresh) el.style.transition = 'none'\n    el.style.setProperty('--glass-fold-gap', `${gap + el.offsetHeight - el.clientHeight}px`)\n    if (fresh) {\n      void el.offsetHeight\n      el.style.transition = ''\n    }"]],
 'glass-banner.tsx':[["useEffect, useRef","useEffect, useLayoutEffect, useRef"],["  const { there, folded } = useFold(inner, shown)\n","  const { there, folded } = useFold(inner, shown)\n  useLayoutEffect(() => {\n    if (!folded && side === 'top') inner.current?.parentElement?.animate({ clipPath: ['inset(0 0 -6rem)', 'inset(0 0 -6rem)'] }, 320)\n  }, [folded, side])\n"]],
}
Object.assign(module.exports,{
 'glass-multi-select.tsx':[9,11,11].map((n,i)=>[`has-[[data-glass-chip]]:-ms-[${n}px]', input: '${['h-6','h-7','h-8'][i]}'`,`has-[[data-glass-chip]:not([inert])]:-ms-[${n}px]', input: '${['h-6','h-7','h-8'][i]}'`]),
 'glass-chip.tsx':[["    const note = () => {\n      places.clear()","    let start = 0\n    const note = () => {\n      places.clear()\n      start = el.offsetLeft"],["      const still = matchMedia","      const moved = start - el.offsetLeft\n      const still = matchMedia"],["x: was.x + x - chip.offsetLeft","x: was.x + moved + x - chip.offsetLeft"],["left: `${was.x}px`","left: `${was.x + moved}px`"]],
})
Object.assign(module.exports,{ 'glass-data-table.tsx':[
 ["fades: boolean; children: ReactNode }>","fades: boolean; filter: string; children: ReactNode }>"],
 ["getSnapshotBeforeUpdate({ order }: { order: string[] }) {","getSnapshotBeforeUpdate({ order, filter }: { order: string[]; filter: string }) {"],
 ["if (stays.every(","if (!stays.length || (filter !== this.props.filter || next.length > order.length || stays.length === order.length) && stays.every("],
 ["    for (const slide of this.slides.values()) slide.cancel()","    if (fades) for (const row of body.rows) if (!before.has(row.dataset.glassRow ?? '')) row.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out' })\n    for (const slide of this.slides.values()) slide.cancel()"],
 ["<Moves body={body} order={order}","<Moves body={body} order={order} filter={filter}"],
]})
