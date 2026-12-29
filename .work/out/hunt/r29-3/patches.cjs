module.exports = [
  // B: the arrow beside the typed code goes off as it is pressed, and the focus with it.
  ['glass-barcode-scanner.tsx', "within.current = !!stage.current?.contains(document.activeElement)", "within.current = !!root.current?.contains(document.activeElement) && document.activeElement?.tagName !== 'INPUT'"],
  ['glass-barcode-scanner.tsx', "if (within.current && !stage.current?.contains(document.activeElement)) stage.current?.querySelector<HTMLElement>('[data-scanner-main]')?.focus({ preventScroll: true })\n  }, [view])", "if (within.current && !(root.current?.contains(document.activeElement) && document.activeElement?.matches(':enabled'))) stage.current?.querySelector<HTMLElement>('[data-scanner-main]')?.focus({ preventScroll: true })\n  }, [view, found])"],
]
