module.exports = [
  // 1. Another reel's news does not call back a reel that is still on its way to where the finger sent it.
  ['glass-date-reel.tsx', `      reel.value = s.value
      if (want === current) continue
      if (reel.motion === 'drag') continue`, `      const same = reel.value === s.value
      reel.value = s.value
      if (want === current) continue
      // (On its way to where the finger sent it, it goes on: what another reel has set is no news of this one.)
      if (reel.motion === 'drag' || (reel.commit && same)) continue`],
  // 2. A flick is told once its entry stands in the band, not when the last hundredth of a row has run out (2 s later).
  ['glass-date-reel.tsx', `      reel.spring.v = reel.rate * left
`, `      reel.spring.v = reel.rate * left
      // (Its entry stands in the band: told now, or a Save pressed while the last of the glide runs out would miss it.)
      if (Math.abs(left) < 0.5) this.tell(reel)
`],
  ['glass-date-reel.tsx', `    reel.spring.x = reel.pos
    if (reel.commit) {
      reel.commit = false
      const value = valueAt(spec, reel.target)
      if (value !== reel.value) {
        reel.value = value
        this.commit(spec.type, value)
      }
    }
    return false
  }
`, `    reel.spring.x = reel.pos
    this.tell(reel)
    return false
  }

  /** Hands UI SDK the entry a reel goes to, if the user turned it there. */
  tell(reel: Reel) {
    if (!reel.commit) return
    reel.commit = false
    const value = valueAt(reel.spec, reel.target)
    if (value === reel.value) return
    reel.value = value
    this.commit(reel.spec.type, value)
  }
`],
]
