module.exports = [
  // A lock-screen: glass under it that looks at the page again while it is locked has the lock screen in it (glass ON it has to go on seeing it: no plain data-glass-skip)
  ['glass-layer.tsx', "el.hasAttribute('data-glass-skip') || !!view.near?.includes(el)", "el.hasAttribute('data-glass-skip') || (el.hasAttribute('data-glass-lock') && !el.contains(host)) || !!view.near?.includes(el)"],
  ['glass-layer.tsx', "el === host || el.hasAttribute('data-glass-skip') || (!!except", "el === host || el.hasAttribute('data-glass-skip') || (el.hasAttribute('data-glass-lock') && !el.contains(host)) || (!!except"],
  // B sheet (seen on share-sheet): a sheet at the left or the right, open as the page turns to right to left
  ['glass-sheet.tsx', "left: 'ml-2'", "left: 'ml-2 mr-auto'"],
  ['glass-sheet.tsx', "right: 'mr-2'", "right: 'mr-2 ml-auto'"],
  // B lyrics: the next song has no times: it stands where the last one had got to
  ['glass-lyrics.tsx', "if (!song.startsWith(before.current)) free.current = 0\n", "if (!song.startsWith(before.current)) {\n      free.current = 0\n      const box = list.current && !timed && scrollerOf(list.current)\n      if (box) box.scrollTop = 0\n    }\n"],
  ['glass-lyrics.tsx', "before.current = song\n  }, [song])", "before.current = song\n  }, [song, timed])"],
  // B radar-chart: another `height` where the width holds the shape as large as it was
  ['glass-radar-chart.tsx', "useMoves(goal, born, '', place", 'useMoves(goal, born, String(height), place'],
  // B sankey-chart: a thing takes another colour while it is read: the lens and the pane keep the old one
  ['glass-sankey-chart.tsx', "useMoves(goal, born, '', place", 'useMoves(goal, born, JSON.stringify([tone, color, nodes, data.map(({ tone, color }) => [tone, color])]), place'],
  // A engine: the gradient or picture behind the glass changes
  ['engine.ts', "const groundOf = (el: Element | null): { by: Element | null; color: string } => {\n", "const groundOf = (el: Element | null): { by: Element | null; color: string; images: string } => {\n  let images = ''\n"],
  ['engine.ts', "    const color = getComputedStyle(a).backgroundColor\n    // (5%", "    const { backgroundColor: color, backgroundImage } = getComputedStyle(a)\n    if (backgroundImage !== 'none') images += backgroundImage\n    // (5%"],
  ['engine.ts', "return { by: a, color }", "return { by: a, color, images }"],
  ['engine.ts', "matches) ? 'black' : 'white' }", "matches) ? 'black' : 'white', images }"],
  ['engine.ts', "  const { color } = groundOf(el)\n  if (host) grounds.set(host, color)", "  const { color, images } = groundOf(el)\n  if (host) grounds.set(host, `${color} ${images}`)"],
  ['engine.ts', "const { by, color } = ground\n", "const { by, color, images } = ground\n"],
  ['engine.ts', "if (color === was || (", "if (`${color} ${images}` === was || (was.endsWith(` ${images}`) && "],
  ['engine.ts', "&& !by?.hasAttribute('data-glass-host'))) continue", "&& !by?.hasAttribute('data-glass-host'))) continue"],
]
