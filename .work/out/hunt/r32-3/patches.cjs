module.exports = [
  // theme-switcher: a `target` that goes and comes back (or comes later) has its theme as soon as the page around the switch renders
  ['glass-theme-switcher.tsx', "    if (!yours) store().write()\n  }, [yours, store])", "    if (!yours) store().write()\n  }, target ? undefined : [yours, store])"],
  // confetti: the paper lies over the page, so no glass has it in its picture
  ['glass-confetti.tsx', "    canvas.dataset.glassConfetti = ''\n", "    canvas.dataset.glassConfetti = ''\n    canvas.dataset.glassSkip = ''\n"],
]
