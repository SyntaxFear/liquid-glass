const turned = (what) => `const turned = new MutationObserver(${what})\n    turned.observe(document.documentElement, { subtree: true, attributeFilter: ['dir'] })`
module.exports = [
  // A1: the page goes over to a language that runs the other way while they are there
  ['glass-chart.tsx', `    size.observe(el)
    return () => size.disconnect()
  }, [ref])
  return place`, `    size.observe(el)
    // (The page can go over to a language that runs the other way: as wide as before.)
    ${turned('measure')}
    return () => {
      size.disconnect()
      turned.disconnect()
    }
  }, [ref])
  return place`],
  ['glass-choice-card.tsx', `attributeFilter: ['data-checked', 'data-disabled'] })
    return () => {`, `attributeFilter: ['data-checked', 'data-disabled'] })
    // (A page that runs the other way now: the cards change places and keep their size.)
    ${turned('() => place(false)')}
    return () => {
      turned.disconnect()`],
  ['glass-compare-slider.tsx', `  resized.observe(root)
`, `  resized.observe(root)
  // (A page that runs the other way now: as large as before.)
  ${turned('measure')}
`],
  ['glass-compare-slider.tsx', `      resized.disconnect()
`, `      resized.disconnect()
      turned.disconnect()
`],
  // A2: the count of a bell at the end of the bar stands out past it: no reason to fold
  ['glass-navbar.tsx', `    const wide = el.scrollWidth - 2 > el.clientWidth
`, `    // (Its parts are asked and not scrollWidth, which counts what stands out of them too: the number on a bell.)
    const { left, right } = el.getBoundingClientRect()
    const wide = [...el.children].some((part) => {
      const box = part.getBoundingClientRect()
      return box.width > 0 && (box.left < left - 2 || box.right > right + 2)
    })
`],
  // A1, with glass: every glass host stands elsewhere now, and the drop of a popup's field is on the other side
  ['engine.ts', `attributeFilter: ['class', 'data-theme', 'data-mode', 'style'],`, `attributeFilter: ['class', 'data-theme', 'data-mode', 'style', 'dir'],`],
  ['engine.ts', `{ attributes: true, attributeFilter: ['data-theme'], subtree: true })`, `{ attributes: true, attributeFilter: ['data-theme', 'dir'], subtree: true })`],
  // B1: the button of a bare card lies on a picture
  ['glass-flip-card.tsx', 'iconOnly className="absolute! end-3 top-3 z-1">', `iconOnly className={\`absolute! end-3 top-3 z-1 \${variant === 'bare' ? 'bg-white/75! backdrop-blur-md dark:bg-[#2c2d31]/75!' : ''}\`}>`],
]
