import { render, cleanup } from '@testing-library/react'
import { afterEach, test, vi } from 'vitest'
const all = import.meta.glob<{ default: any }>('../../../../../src/docs/demos/*.tsx')
afterEach(cleanup)
for (const [f, load] of Object.entries(all)) if (/-basic\.tsx|\/(checkbox|switch|progress|radio-group|range-slider)\.tsx/.test(f)) test(f.split('/').pop()!, async () => {
  const D = (await load()).default, said: string[] = []; const e = vi.spyOn(console, 'error').mockImplementation((...a) => { said.push(a.map(String).join(' ').slice(0, 260)) })
  render(<D />); await new Promise((r) => setTimeout(r, 60)); e.mockRestore(); const mine = said.filter((s) => !/Not implemented|not wrapped in act/.test(s)); if (mine.length) throw new Error('SAID ' + mine[0]); if (said.length) console.log(f.split('/').pop(), said.length, said[0])
})
