'use client'

// What a control draws on its canvas in the colour of the words around it. On the page the kit's tokens go by its theme;
// on glass they cannot: that is light or dark by what is behind it, finds out only once it draws, and may change its mind.
// COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useEffect, type RefObject } from 'react'

/** Gives the function that says the ink of the glass `box` lies on, or nothing on the page itself. `again` draws anew when that glass turns light or dark. */
export function useGlassInk(box: RefObject<HTMLElement | null>, again: () => void) {
  useEffect(() => {
    const host = box.current?.closest('[data-glass-host]')
    if (!host) return
    const watch = new MutationObserver(again)
    watch.observe(host, { attributeFilter: ['data-glass-tone'] })
    return () => watch.disconnect()
  }, [box, again])
  return useCallback(() => glassInk(box.current), [box])
}

/** The same, asked once. */
export const glassInk = (el: HTMLElement | null) => (el?.closest('[data-glass-tone]') ? getComputedStyle(el).color : undefined)
