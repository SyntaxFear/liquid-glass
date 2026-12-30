import { useEffect, useState, type ReactNode } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassWordCloud, type GlassWord } from '@/components/liquid-glass/glass-word-cloud'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { later, seed } from './kit'
const S = (d: ReactNode) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>{d}</svg>
const ICONS: GlassIcon[] = ['Places', 'Nature', 'Food', 'Work'].flatMap((group, g) => Array.from({ length: 14 }, (_, i) => ({ name: `${group.toLowerCase()}-${i}`, group, keywords: [i % 2 ? 'odd' : 'even'], icon: S(g === 0 ? <rect x={4} y={4 + i / 4} width={16} height={16 - i / 2} /> : g === 1 ? <circle cx={12} cy={12} r={3 + i / 2.4} /> : <path d={`M4 ${20 - g} L12 ${3 + i / 2} L20 20Z`} />) })))
const SAID = 'quiet breakfast garden view friendly jam stairs swallows linen coffee bells fig slow bread rooms bicycles lavender candles dog honey rain books'.split(' ')
const wordsOf = (ws: string, month: string): GlassWord[] => SAID.slice(0, 22 - (ws === 'studio' ? 8 : 0)).map((label, i) => ({ label, value: 4 + ((i * 7 + Number(month.slice(5)) * 5 + ws.length * 3) % 40), tone: i % 4 === 1 ? ('orange' as const) : i % 5 === 2 ? ('green' as const) : undefined }))
const now = Date.now(), H = 36e5
const BEGIN = (ws: string): Parameters<typeof toCommentTree>[0] => [
  { id: ws + 'a', author: 'Ana Beridze', time: now - 5 * H, body: `The numbers of ${ws} are in.`, likes: 12, liked: true },
  { id: ws + 'b', parentId: ws + 'a', author: 'Kwame Mensah', time: now - 4 * H, body: 'Much better than last month.', likes: 1 },
  { id: ws + 'c', author: 'Mina Sato', time: now - 2 * H, body: 'I will write to the guests.', mine: true },
]
const ALL = [{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'studio', name: 'North Studio', detail: '6 members' }]
export function Work() {
  const [all, setAll] = useState(seed.all ?? ALL)
  const [ws, setWs] = useState<string>(seed.ws ?? 'harbour')
  const [month, setMonth] = useState<string | null>(seed.month ?? '2026-09')
  const [icon, setIcon] = useState<string | null>(seed.icon === undefined ? 'nature-3' : seed.icon)
  const [words, setWords] = useState<GlassWord[]>([])
  const [list, setList] = useState<Parameters<typeof toCommentTree>[0]>(seed.list ?? [])
  useEffect(() => { let on = true; void later(0).then(() => { if (on) setWords(month ? wordsOf(ws, month) : []) }); return () => { on = false } }, [ws, month])
  useEffect(() => { let on = true; if (!seed.list) void later(0).then(() => { if (on) setList(BEGIN(ws)) }); return () => { on = false } }, [ws])
  const change = (id: string, part: object) => setList((was) => was.map((one) => (one.id === id ? { ...one, ...part } : one)))
  return (
    <main className="min-h-dvh bg-white pb-12 text-neutral-900 dark:bg-[#111214] dark:text-white">
      <GlassNavbar className="mx-4 mt-3">
        <GlassNavbarBrand href="#">Post</GlassNavbarBrand>
        <GlassNavbarActions>
          <GlassWorkspaceSwitcher variant="plain" align="end" workspaces={all} value={ws} onValueChange={async (v) => { await later(0, 500); setWs(v) }} onAdd={() => setAll((a: typeof ALL) => [...a, { value: `team${a.length}`, name: `Team ${a.length}`, detail: 'Just you' }])} />
          <GlassThemeSwitcher variant="plain" compact storageKey={null} />
        </GlassNavbarActions>
      </GlassNavbar>
      <div className="mx-auto mt-8 grid max-w-5xl items-start gap-6 px-4 md:grid-cols-2">
        <div className="grid gap-6">
          <div className="flex items-center gap-3">
            <GlassIconPicker size="lg" aria-label="Icon of the project" icons={ICONS} value={icon} onValueChange={setIcon} />
            <h1 className="min-w-0 flex-1 truncate text-xl font-semibold">{all.find((a: { value: string }) => a.value === ws)?.name}</h1>
            <GlassDownloadButton iconOnly resetAfter={1500} filename="words.csv" onDownload={async () => { await later(0, 800); return new Blob(['x']) }} />
          </div>
          <GlassMonthPicker className="w-56" aria-label="Month" today="2026-10-16" max="2026-10" value={month} onValueChange={setMonth} />
          <GlassPanel className="p-4"><GlassWordCloud aria-label="What guests wrote" data={words} format={(n) => `${n} times`} /></GlassPanel>
        </div>
        <GlassPanel className="p-4">
          <GlassCommentThread aria-label="Comments" avatar={<GlassAvatar name="Mina Sato" aria-hidden />} comments={toCommentTree(list)}
            onSend={async (body, to) => { await later(0, 500); setList((was) => { const mine = { id: `n${was.length}`, parentId: to?.id, author: 'Mina Sato', time: Date.now(), body, mine: true }; return to ? [...was, mine] : [mine, ...was] }) }}
            onLike={({ id, likes = 0 }, liked) => change(id, { liked, likes: likes + (liked ? 1 : -1) })}
            onEdit={({ id }, body) => change(id, { body, edited: true })}
            onRemove={({ id }) => (list.some((one) => one.parentId === id) ? change(id, { removed: true }) : setList((was) => was.filter((one) => one.id !== id)))} />
        </GlassPanel>
      </div>
      <div className="mt-6 px-4"><GlassButton onClick={() => { ;(window as any).state = JSON.stringify({ all, ws, month, icon, list }) }}>Keep</GlassButton></div>
    </main>
  )
}
