const P=[
['glass-message-scroller.tsx',"  let anchor: { el: Element; at: number } | undefined\n  let tall = 0\n","  let anchors: { el: Element; at: number }[] = []\n  let tall = 0\n  let was = 0\n"],
["glass-message-scroller.tsx",`    let el = firstUnder(messages, line)
    for (let depth = 0; el && depth < 8 && el.childElementCount && el.getBoundingClientRect().top < line - 1; depth++) {
      const inner = firstUnder([...el.children].filter((child) => child.getBoundingClientRect().height), line)
      if (!inner) break
      el = inner
    }
    anchor = el && { el, at: placeOf(el) }
    tall = box.scrollHeight
`,`    const half = line + box.clientHeight * 0.6
    const chain: Element[] = []
    let level: Element[] = messages
    for (let depth = 0; depth < 8; depth++) {
      const el = firstUnder(level, line)
      if (!el) break
      const from = level.indexOf(el)
      if (el.getBoundingClientRect().top >= line - 1) {
        chain.push(...level.slice(from, from + 12))
        break
      }
      // (What begins under the line is read, and what goes out over it may fold away: the first that is whole holds the place, where one is near.)
      const after = level.slice(from + 1, from + 13)
      const whole = after[0]?.getBoundingClientRect()
      if (whole && whole.top >= line && whole.top < half) {
        chain.push(...after, el)
        break
      }
      chain.push(...after)
      level = [...el.children].filter((child) => child.getBoundingClientRect().height)
      if (!level.length || !firstUnder(level, line)) {
        chain.push(el)
        break
      }
    }
    // (Those further in come first.)
    anchors = chain.map((el) => ({ el, at: placeOf(el) }))
    anchors.sort((a, b) => Number(a.at < box.scrollTop) - Number(b.at < box.scrollTop) || a.at - b.at)
    tall = box.scrollHeight
    was = box.scrollTop
`],
['glass-message-scroller.tsx',"  const hold = () => {\n    if (box.scrollHeight === tall || control.isSticking() || !anchor?.el.isConnected) return\n    const moved = placeOf(anchor.el) - anchor.at\n    if (Math.abs(moved) > 0.5) box.scrollTop += moved\n  }","  const hold = (changed = false) => {\n    if (box.scrollHeight === tall && !changed) return\n    const anchor = anchors.find(({ el }) => el.isConnected && el.getClientRects().length)\n    if (!anchor) return\n    const moved = placeOf(anchor.el) - anchor.at\n    if (Math.abs(moved) <= 0.5) return\n    // (At the end, only what came above is made up for: what comes under it moves up.)\n    if (control.isSticking()) {\n      if (moved > 0) box.scrollTop += Math.min(moved, gap())\n      return\n    }\n    // (Shorter, the browser may have moved the box already, to its new end.)\n    box.scrollTop = (box.scrollHeight < tall && gap() < 1 ? was : box.scrollTop) + moved\n  }"],
['glass-message-scroller.tsx',"      read()\n      look()\n","      hold(true)\n      note()\n      read()\n      look()\n"],
]

const ALT=P.map(x=>[...x])
ALT[2][2]=`  const hold = (changed = false) => {
    if (box.scrollHeight === tall && !changed) return
    const anchor = anchors.find(({ el }) => el.isConnected && el.getClientRects().length)
    if (!anchor) return
    const moved = placeOf(anchor.el) - anchor.at
    if (Math.abs(moved) <= 0.5) return
    // (What the browser has done already.)
    const gone = box.scrollTop - was
    const cut = box.scrollHeight < tall && gap() < 1
    if (!cut && gone && Math.abs(gone - moved) < Math.abs(gone)) return
    if (control.isSticking()) {
      if (moved > 0) box.scrollTop += Math.min(moved, gap())
      return
    }
    box.scrollTop = (box.scrollHeight < tall && gap() < 1 ? was : box.scrollTop) + moved
  }`
ALT.push(['glass-message-scroller.tsx',"[overflow-anchor:none]","[overflow-anchor:auto]"])
const C=['glass-copy-button.tsx','<span className="sr-only">{label} </span>','<span className="sr-only select-none">{label} </span>']
module.exports=process.env.PATCH==='copy'?[C]:process.env.PATCH==='alt'?ALT:P
