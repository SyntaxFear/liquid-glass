'use client'

// A text while something is typed, as the lists of Select, Combobox and Command show it: the letters
// that match stand out, the rest step back.
//
//   <span className="truncate">{matched('Tbilisi', 'bili')}</span>
//
// Where the letters are is UI SDK's own filter's answer (`matchRanges`), so what stands out is what the
// row was found by. Needs @ui-sdk/core and @ui-sdk/react.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { matchRanges, matchSegments } from '@ui-sdk/react/text-match'

/** `fuzzy`: letters with others between them match too, as in GlassCommand. */
export function matched(text: string, query: string, how: 'contains' | 'fuzzy' = 'contains') {
  const ranges = query.trim() ? matchRanges(text, query, how) : []
  return ranges.length ? matchSegments(text, ranges).map((part, i) => (part.match ? part.text : <span key={i} className="opacity-60">{part.text}</span>)) : text
}
