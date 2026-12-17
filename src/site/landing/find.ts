// Finds a component by what somebody needs it for, in their own words: the MCP
// server's own finder; this adds what a person at a keyboard needs: a word that is only half
// written, and a slip of a letter.
import type { Need } from '@/docs/site-data'

import { finder } from '../../../mcp/find.ts'

const words = (text: string) => text.toLowerCase().replace(/[`*]/g, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean)
const LITTLE = new Set('a an and the to of in on for with my me i is are it that this want need some how can you do component'.split(' '))

const near = (a: string, b: string) => {
  let same = 0
  while (same < a.length && a[same] === b[same]) same++
  return same
}
/** How well a word that was asked for is met by one that stands there: whole, begun (the last one is still being written), or grown at its end. */
function meets(asked: string, there: string, last: boolean) {
  if (asked === there) return 1
  if (asked.length < 2) return 0
  if (there.startsWith(asked) && (last || asked.length > 3)) return asked.length < 3 ? 0.4 : 0.8
  const same = near(asked, there)
  if (same >= 4 && same >= Math.min(asked.length, there.length) - 1) return 0.7
  // One letter too many, too few or another, in a word long enough to know it by the rest.
  if (asked.length > 4 && Math.abs(asked.length - there.length) < 2) {
    let end = 0
    while (end < Math.min(asked.length, there.length) - same && asked.at(-1 - end) === there.at(-1 - end)) end++
    if (same + end >= Math.max(asked.length, there.length) - 1) return 0.5
  }
  return 0
}

export function finderOf(needs: Need[]) {
  const byAgent = finder(needs.map((need) => ({ ...need, name: need.title, kind: '', avoid: [], file: '', item: need.slug })))
  const docs = needs.map(({ slug, title, verb, signature, description, use }) => {
    const weights = new Map<string, number>()
    const says: [text: string, weight: number][] = [[title, 8], [verb, 3], [use.join(' '), 2], [signature, 1.5], [description, 1.5]]
    for (const [text, weight] of says) for (const word of words(text)) if (!LITTLE.has(word)) weights.set(word, Math.max(weights.get(word) ?? 0, weight))
    return { slug, weights: [...weights] }
  })
  const known = new Set(docs.flatMap(({ weights }) => weights.map(([w]) => w)))
  /** The slugs that fit, the best first. */
  return (text: string, limit = 8): string[] => {
    // ("drop down" is "dropdown".)
    const need = text.slice(0, 200).replace(/(\p{L}+)[ -](?=(\p{L}+))/gu, (pair, one: string, two: string) => (known.has((one + two).toLowerCase()) ? one : pair))
    const all = words(need)
    const asked = all.filter((w) => !LITTLE.has(w))
    if (!asked.length) return []
    const met = asked.map((word, i) => docs.map(({ weights }) => weights.reduce((best, [w, weight]) => Math.max(best, meets(word, w, i === asked.length - 1) * weight), 0)))
    // (A word that stands everywhere says little.)
    const rare = met.map((scores) => Math.log(1 + docs.length / Math.max(1, scores.filter((s) => s > 0).length)))
    const agents = new Map(byAgent(need, 12).map((f) => [f.component.slug, Math.min(f.score, 40)]))
    const scores = docs.map(({ slug }, i) => ({ slug, score: met.reduce((sum, m, w) => sum + m[i] * rare[w], 0) + (agents.get(slug) ?? 0) }))
    const best = Math.max(...scores.map((s) => s.score))
    return scores
      .filter((s) => s.score > 3 && s.score > best * 0.3)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((s) => s.slug)
  }
}
