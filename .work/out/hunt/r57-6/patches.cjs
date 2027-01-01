module.exports = [
  // A1 lock-screen, `inline`: its z-50 is for the box alone, and not for the page's bars
  ['glass-lock-screen.tsx', "  useCovers(inline && locked ? cover : null)\n", "  useCovers(inline && locked ? cover : null)\n  // (Its layer is over what is in the box, and not over the bars of the page that the box scrolls under.)\n  useLayoutEffect(() => {\n    const box = inline && cover?.parentElement\n    if (!box) return\n    const was = box.style.isolation\n    box.style.isolation = 'isolate'\n    return () => void (box.style.isolation = was)\n  }, [inline, cover])\n"],
]
