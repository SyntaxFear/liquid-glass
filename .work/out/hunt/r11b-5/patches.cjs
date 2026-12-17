module.exports = [
  ['glass-dropdown-menu.tsx', "if (event.currentTarget.matches(':disabled')) event.preventDefault()", "if (event.currentTarget.matches(':disabled') || (over && event.pointerType === 'pen')) event.preventDefault()"],
  ['glass-carousel.tsx', "    sized.observe(viewport)\n", "    sized.observe(viewport)\n    const turning = (event: Event) => {\n      if (event.target === viewport && sizeOf() !== size) event.stopPropagation()\n    }\n    viewport.parentElement?.addEventListener('scroll', turning, { capture: true, passive: true })\n    const frameOf = viewport.parentElement\n"],
  ['glass-carousel.tsx', "      sized.disconnect()\n", "      sized.disconnect()\n      frameOf?.removeEventListener('scroll', turning, { capture: true })\n"],
  ['glass-tour.tsx', "  addEventListener('resize', stir)\n", "  let across = innerWidth\n  // (Turned round, what it shows may lie out of sight.)\n  const turned = () => {\n    if (el && innerWidth !== across) scrolls = reach(el, scrolls)\n    across = innerWidth\n    stir()\n  }\n  addEventListener('resize', turned)\n"],
  ['glass-tour.tsx', "removeEventListener('resize', stir)", "removeEventListener('resize', turned)"],
  ['glass-compare-slider.tsx', "if (!by && event.pointerType !== 'touch') put(event)", "if (!by && event.pointerType === 'mouse') put(event)"],
  ['glass-compare-slider.tsx', "if (event.pointerType === 'touch' ? along < 6", "if (event.pointerType !== 'mouse' ? along < 6"],
]
