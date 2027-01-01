import { useMemo, useState } from 'react'

import { GlassCodeEditor, type GlassCodeProblem } from '@/components/liquid-glass/glass-code-editor'

const start = `{
  "name": "Pier 4",
  "color": "#0088ff",
  "radius": 28
}`

type Sign = { name: string; color: string; radius: number }

/** What the text says, or what is wrong with it. */
function read(text: string): { sign?: Sign; problems: GlassCodeProblem[] } {
  const lineOf = (key: string) => text.split('\n').findIndex((line) => line.includes(`"${key}"`)) + 1 || 1
  let all: Partial<Sign>
  try {
    all = JSON.parse(text)
  } catch (error) {
    // (Some browsers say the place, some the line, some only show a piece of the text; and where it ends too soon they say nothing.)
    const said = String(error)
    const near = /"([^]+)"(?:\.\.\.)? is not/.exec(said)?.[1]
    const place = /position (\d+)/.exec(said)?.[1] ?? (near ? text.indexOf(near) + (said.includes(', ...') ? 10 : 0) : text.length)
    const line = Number(/line (\d+)/.exec(said)?.[1] ?? text.slice(0, Number(place)).split('\n').length)
    return { problems: [{ line, message: 'This is not JSON: a comma, a quote or a bracket is missing here or just before.' }] }
  }
  const problems: GlassCodeProblem[] = []
  if (typeof all?.name !== 'string') problems.push({ line: lineOf('name'), message: 'The sign needs a name.' })
  if (!/^#[\da-f]{6}$/i.test(String(all?.color))) problems.push({ line: lineOf('color'), message: 'A color has six digits: #0088ff.' })
  if (typeof all?.radius !== 'number' || all.radius < 0 || all.radius > 48) problems.push({ line: lineOf('radius'), message: 'The radius goes from 0 to 48.' })
  return problems.length ? { problems } : { sign: all as Sign, problems }
}

// Change the color or the radius: the sign over it follows. Take a comma away, or write 200, and the line is marked
// and says why; the sign stays as it was. Press what it says to go to the line.
export default function Demo() {
  const [text, setText] = useState(start)
  const { sign, problems } = useMemo(() => read(text), [text])
  const [last, setLast] = useState(sign!)
  if (sign && sign.name + sign.color + sign.radius !== last.name + last.color + last.radius) setLast(sign)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <div className="grid h-24 w-48 max-w-full place-items-center overflow-hidden px-4 text-center text-xl font-semibold text-white transition-[border-radius,background-color] duration-150" style={{ background: last.color, borderRadius: last.radius }}>
        <span className="max-w-full truncate rounded-full bg-black/45 px-3 py-0.5">{last.name}</span>
      </div>
      <GlassCodeEditor title="sign.json" lang="json" value={text} onValueChange={setText} problems={problems} />
    </div>
  )
}
