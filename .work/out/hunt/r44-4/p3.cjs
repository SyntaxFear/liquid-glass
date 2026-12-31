module.exports = [['glass-pdf-viewer.tsx', `  const scrolled = () => {
    clearTimeout(settle.current)
    // (On its way to a sheet it says nothing of those that go by.)
    settle.current = window.setTimeout(() => {`, `  const scrolled = (waits = 4) => {
    clearTimeout(settle.current)
    // (On its way to a sheet it says nothing of those that go by.)
    settle.current = window.setTimeout(() => {
      // (Between two slow frames it is quiet as well, and not there yet.)
      if (going.current && waits > 0 && Math.abs((box.current?.scrollTop ?? 0) - sent.current) > 2) return scrolled(waits - 1)`], ['glass-pdf-viewer.tsx', 'onScroll={scrolled}', 'onScroll={() => scrolled()}']]
