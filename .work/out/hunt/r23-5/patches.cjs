module.exports = [
  // A1: an id that comes twice is two rows
  ['glass-virtual-list.tsx', "  const keys = useMemo(() => items.map((item, i) => nameOf.current?.(item, i) ?? i), [items])",
   "  // (One that comes a second time, as when two pages of a server overlap, is a row of its own.)\n  const keys = useMemo(() => {\n    const seen = new Map<RowKey, number>()\n    return items.map((item, i): RowKey => {\n      const key = nameOf.current?.(item, i) ?? i\n      const nth = (seen.get(key) ?? 0) + 1\n      seen.set(key, nth)\n      return nth > 1 ? `${key} (${nth})` : key\n    })\n  }, [items])"],
]
module.exports.push(
  // A2: several answers of a poll, pressed before the page has answered the first
  ['glass-poll.tsx', "import { EASE, fills, FILLED, Glyph, QUIET, TRACED, useInputShake } from './glass-parts'", "import { EASE, fills, FILLED, Glyph, QUIET, TRACED, useHeld, useInputShake } from './glass-parts'"],
  ['glass-poll.tsx', "  const choose = (next: string[]) => {\n    if (!given) setOwn(next)", "  // (Of several the next one goes on from what was asked for: a `value` of yours may come late.)\n  const [, hold, asked] = useHeld(given ? JSON.stringify(chosen) : undefined, '[]')\n  const choose = (picked: string[]) => {\n    const was: string[] = given && multiple ? JSON.parse(asked.current) : picked\n    const next = [...was.filter((one) => picked.includes(one) || !chosen.includes(one)), ...picked.filter((one) => !was.includes(one) && !chosen.includes(one))]\n    hold(JSON.stringify(next))\n    if (!given) setOwn(next)"],
  // B1: no row 0 kept in the page (and first for Tab) while no row has the focus
  ['glass-virtual-list.tsx', "  for (let i = place - 1; i < Math.min(start, place + 2); i++) if (i >= 0) drawn.push(i)", "  for (let i = place - 1; i < Math.min(start, place + 2) && place >= 0; i++) if (i >= 0) drawn.push(i)"],
  // B2: a scanner in a tab that is shut reads nothing
  ['glass-barcode-scanner.tsx', "if (document.hidden || el.readyState < 2 || !el.videoWidth) return", "if (document.hidden || !el.clientWidth || el.readyState < 2 || !el.videoWidth) return"],
)
module.exports.push(
  // A3: the hours do not make the card's place as wide as they are together (the empty grid asks for 20rem, and gives way)
  ['glass-weather-card.tsx', `<GlassScrollArea orientation="horizontal" aria-label={hoursLabel}>`, `<span aria-hidden className="grid h-0 grid-cols-[minmax(0,20rem)]" />\n          <GlassScrollArea orientation="horizontal" aria-label={hoursLabel} className="w-0 min-w-full">`],
)
module.exports.push(
  // B3: lists that are `as const` (types alone)
  ['glass-language-switcher.tsx', '  languages: (string | GlassLanguage)[]', '  languages: readonly (string | GlassLanguage)[]'],
  ['glass-treemap.tsx', '  children?: GlassTreemapNode[]', '  children?: readonly GlassTreemapNode[]'],
  ['glass-treemap.tsx', '  data: GlassTreemapNode[]', '  data: readonly GlassTreemapNode[]'],
  ['glass-lyrics.tsx', '  lines: GlassLyricsLine[]\n', '  lines: readonly GlassLyricsLine[]\n'],
  ['glass-lyrics.tsx', 'useSung(lines: GlassLyricsLine[]', 'useSung(lines: readonly GlassLyricsLine[]'],
)
