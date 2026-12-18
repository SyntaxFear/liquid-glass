import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

const HOUR = 36e5
const now = Date.now()
const By = ({ name, did }: { name: string; did: string }) => (
  <>
    {name} <span className="font-normal opacity-70">{did}</span>
  </>
)
const event = (id: string, name: string, did: string, hours: number, body?: string) => ({ id, title: <By name={name} did={did} />, time: now - hours * HOUR, icon: <GlassAvatar name={name} aria-hidden />, body })

const pages = [
  [event('1', 'Lena', 'moved the ferry to Friday', 0.4), event('2', 'Tariq', 'added a note', 3, 'The hut has no stove. Bring the small one.')],
  [event('3', 'Mei', 'put in six photos', 25), event('4', 'Lena', 'made the plan', 29)],
  [event('5', 'Tariq', 'asked who is coming', 98)],
]
const wait = () => new Promise((done) => setTimeout(done, 900))

// The newest on top, under the names of their days, each with the hour. Load more: the button waits for
// the answer, the older ones come in under the line, and after the last page the button is gone and the
// first of what it brought has the focus.
export default function Demo() {
  const [shown, setShown] = useState(1)
  const more = async () => {
    await wait()
    setShown((count) => count + 1)
  }
  return (
    <div className="flex min-h-[26rem] w-full max-w-md">
      <GlassTimeline reversed groupByDay aria-label="What changed" items={pages.slice(0, shown).flat()} onLoadMore={shown < pages.length ? more : undefined} className="text-neutral-900 dark:text-white" />
    </div>
  )
}
