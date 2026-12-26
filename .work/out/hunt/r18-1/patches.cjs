module.exports = [
  ['glass-date-reel.tsx', `    reel.pos = reel.spring.x
    return moving || !this.rest(reel)`, `    reel.pos = reel.spring.x
    // (As a glide's: told once its entry stands in the band.)
    if (Math.abs(reel.target - reel.pos) < 0.5) this.tell(reel)
    return moving || !this.rest(reel)`],
  ['glass-popup.tsx', "`pointer-events-none absolute -left-6 size-12 [translate:var(--transform-origin)] ${beside ? '-top-12 group-data-[side=top]/glass:top-0' : '-top-6'}`", "`pointer-events-none absolute size-12 [translate:var(--transform-origin)] ${beside ? '-top-12 -left-6 group-data-[side=top]/glass:top-0 group-data-[side=left]/glass:-top-6 group-data-[side=left]/glass:left-2 group-data-[side=right]/glass:-top-6 group-data-[side=right]/glass:-left-14' : '-top-6 -left-6'}`"],
]
