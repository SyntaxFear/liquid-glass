module.exports = [
  ['glass-sortable.ts', "    back ||= off(h.home, h.row) || !!h.list.how().disabled\n", "    back ||= off(h.home, h.row) || !!h.list.how().disabled\n    // (Put in elsewhere by React its face is out of the top layer for a moment, and there the focus is lost.)\n    had = h.face.contains(document.activeElement) ? (document.activeElement as HTMLElement) : null\n"],
  ['glass-sortable.ts', "        raise(h.face, h.size, h.k)\n      }\n    }\n    lists.forEach(arrange)", "        raise(h.face, h.size, h.k)\n        if (!h.by && had && h.face.contains(had) && document.activeElement === document.body) had.focus({ preventScroll: true, focusVisible: false } as FocusOptions)\n      }\n    }\n    lists.forEach(arrange)"],
  ['glass-sortable.ts', "  /** Lets it go where it is, or puts it back. */\n", "  /** What had the focus in the face as it was let go. */\n  let had: HTMLElement | null = null\n  /** Lets it go where it is, or puts it back. */\n"],
]
