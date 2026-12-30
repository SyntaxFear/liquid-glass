// [file, from, to]
module.exports = [
  // B1 pricing-table: back from the checkout's own page
  ['glass-pricing-table.tsx', 'import { Fragment, useId,', 'import { Fragment, useEffect, useId,'],
  ['glass-pricing-table.tsx', "  const turn = useRef(0)\n", "  const turn = useRef(0)\n  useEffect(() => {\n    // (A page the browser had kept, left for the checkout's own with the answer still on its way: nothing is asked for any more.)\n    const back = (event: PageTransitionEvent) => {\n      if (!event.persisted) return\n      turn.current++\n      setAsking(null)\n    }\n    window.addEventListener('pageshow', back)\n    return () => window.removeEventListener('pageshow', back)\n  }, [])\n"],
  // B2 glass-ask-button (Product Card, Pricing Table, Coupon, Shopping Cart): in a route that is kept while it is hidden
  ['glass-ask-button.tsx', "    alive.current = true\n", "    alive.current = true\n    // (Hidden meanwhile with an answer on its way, or with one just said, as an <Activity> hides a route: nobody will take that back any more.)\n    setSaid('idle')\n"],
  // B3 workspace-switcher: back from the other workspace's own page
  ['glass-workspace-switcher.tsx', "{ useRef,", "{ useEffect, useRef,"],
  ['glass-workspace-switcher.tsx', "\n  const s = SIZES[size]\n", "\n  // (A page the browser had kept, left for the other one's own with the promise still running: here it is the one before.)\n  useEffect(() => {\n    if (going === null) return\n    const back = (event: PageTransitionEvent) => {\n      if (!event.persisted) return\n      turn.current++\n      setGoing(null)\n      if (given !== undefined) return\n      quietly.current = true\n      change(settled.current)\n      quietly.current = false\n    }\n    window.addEventListener('pageshow', back)\n    return () => window.removeEventListener('pageshow', back)\n  })\n\n  const s = SIZES[size]\n"],
]
