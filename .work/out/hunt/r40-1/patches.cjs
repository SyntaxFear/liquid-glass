module.exports = [
  // A1 Dock with a most of yours alone (`max-w-md`): no wider than its place either.
  ['glass-dock.tsx', "noWider, onlyChild,", "noWider, onlyChild, onlyMost,"],
  ['glass-dock.tsx', "${hugs(className)} ${noWider(className)} ${className}", "${hugs(className)} ${noWider(className)} ${onlyMost(className) ? 'grid grid-cols-[minmax(0,1fr)]' : ''} ${className}"],
  ['glass-bento-grid.tsx', "tile instanceof HTMLElement && !tile.hidden)", "tile instanceof HTMLElement && getComputedStyle(tile).display !== 'none')"],
  ['glass-bento-grid.tsx', "return () => watch.disconnect()\n  }, [columns])", "// (A tile may be `hidden lg:flex`.)\n    addEventListener('resize', measure)\n    return () => {\n      watch.disconnect()\n      removeEventListener('resize', measure)\n    }\n  }, [columns])"],
]
