module.exports = [
  // 1 masonry-grid: a search over it while the pointer rests on it leaves empty columns
  ['glass-masonry-grid.tsx', "      lay(isInUse(grid))\n", "      // (Somebody who writes in a search over it, with the pointer left lying on the grid, has nothing in the hand.)\n      const at = document.activeElement\n      lay(isInUse(grid) && (!at || at === document.body || grid.contains(at)))\n"],
  // 2 masonry-grid: on paper the columns are narrower than the heights that were measured
  ['glass-masonry-grid.tsx', "[&>:is(.h-full,.size-full)]:h-auto ", "[&>:is(.h-full,.size-full)]:h-auto print:[&>*]:mt-0! print:[&>*]:row-auto! print:[&>*]:col-auto! "],
  // 3-7 page-header: printed from half way down a page, the bar covers a line and the large name is missing
  ['glass-page-header.tsx', "${sticky ? `pointer-events-none sticky *:", "print:static! ${sticky ? `pointer-events-none sticky *:"],
  ['glass-page-header.tsx', "className={`z-10 h-14 ${sticky", "className={`z-10 h-14 print:static! ${sticky"],
  ['glass-page-header.tsx', "className={`absolute inset-0 transition-opacity duration-150 starting:opacity-0 ${shown", "className={`absolute inset-0 transition-opacity duration-150 starting:opacity-0 print:hidden ${shown"],
  ['glass-page-header.tsx', "<div inert className={`@container/name", "<div inert className={`print:invisible @container/name"],
  ['glass-page-header.tsx', "transition-opacity duration-150 group-data-small/page-header:opacity-0\"", "transition-opacity duration-150 group-data-small/page-header:opacity-0 print:opacity-100!\""],
  ['glass-page-header.tsx', "transition-opacity duration-150 data-gone:opacity-0 mt-1", "transition-opacity duration-150 data-gone:opacity-0 print:opacity-100! mt-1"],
  ['glass-page-header.tsx', "mt-4 transition-opacity duration-150 data-gone:opacity-0", "mt-4 transition-opacity duration-150 data-gone:opacity-0 print:opacity-100!"],
  // 10 map: a value told many times a second is followed
  ['glass-map.tsx', "    if (!same(to, at)) map.flyTo(to, false)\n  }, [lat, lng, zoom])", "    // (A step of a few px is one of many, as of a car that is followed: a flight would leave out the next ones.)\n    const [a, b] = [toWorld(to.lat, to.lng), toWorld(at.lat, at.lng)]\n    if (!same(to, at)) map.flyTo(to, false, Math.abs(to.zoom - at.zoom) < 0.01 && Math.hypot(a.x - b.x, a.y - b.y) * WORLD * 2 ** at.zoom < 12)\n  }, [lat, lng, zoom])"],
]
// docs only (B4 download-button), src/docs/content.ts: from -> to
module.exports.docs = ["A file of another site that does not let your page read it is handed to the browser.'", "A file of another site that does not let your page read it is handed to the browser. A download ends with its button: in a dialog that is shut, or a list that turns its page, it is stopped. Keep the button in the page while one runs, or give a plain link with `download`.'"]
