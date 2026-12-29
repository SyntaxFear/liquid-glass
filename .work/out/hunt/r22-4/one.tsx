import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Clock01Icon, Mail01Icon, MusicNote03Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const mail = <HugeiconsIcon icon={Mail01Icon} />, days = <HugeiconsIcon icon={Calendar03Icon} />, note = <HugeiconsIcon icon={Note01Icon} />, music = <HugeiconsIcon icon={MusicNote03Icon} />, clock = <HugeiconsIcon icon={Clock01Icon} />
const w = globalThis as any
const say = (x: string) => (w.said = [...(w.said ?? []), x])

export function Dock() {
  const [open, setOpen] = useState(false)
  return (
    <div className="h-[1500px]">
      <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
        <GlassDockItem label="Mail" icon={mail} badge={3} running onSelect={() => setOpen(true)} />
        <GlassDockItem label="Notes" icon={note} />
        <GlassMenu>
          <GlassMenuTrigger asChild><GlassDockItem label="More" icon={music} /></GlassMenuTrigger>
          <GlassMenuContent><GlassMenuItem>Rename</GlassMenuItem></GlassMenuContent>
        </GlassMenu>
        <GlassDockSeparator />
        <GlassDockItem label="Help" icon={days} asChild><a href="#help" /></GlassDockItem>
        <GlassDialog>
          <GlassDialogTrigger asChild><GlassDockItem label="Ask" icon={clock} /></GlassDialogTrigger>
          <GlassDialogContent><GlassDialogTitle>Asked</GlassDialogTitle></GlassDialogContent>
        </GlassDialog>
      </GlassDock>
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Mail window</GlassDialogTitle></GlassDialogContent></GlassDialog>
    </div>
  )
}
function Timer({ stop }: { stop: () => void }) {
  return <div className="flex flex-col gap-2"><p>Pasta</p><GlassInput aria-label="Name" /><GlassButton onClick={stop}>Stop</GlassButton></div>
}
export function Island() {
  const [left, setLeft] = useState(300)
  const [on, setOn] = useState(['timer', 'song'])
  useEffect(() => { const t = setInterval(() => setLeft((n) => n - 1), 200); return () => clearInterval(t) }, [])
  const all: GlassActivity[] = [
    { id: 'timer', label: 'Pasta timer', leading: clock, trailing: `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`, content: <Timer stop={() => setOn((o) => o.filter((x) => x !== 'timer'))} /> },
    { id: 'song', label: 'Now playing', leading: music, content: <div><GlassButton onClick={() => setOn([])}>End all</GlassButton></div> },
  ]
  w.on = setOn
  return (
    <div className="h-[2000px]">
      <GlassDynamicIsland className="fixed inset-x-0 top-4 z-40" activities={all.filter((a) => on.includes(a.id))} />
      <p className="pt-40">Page</p><button onClick={() => say('under')} className="fixed top-6 left-4">under</button>
    </div>
  )
}
export function Controls() {
  const [b, setB] = useState(60)
  const [wifi, setWifi] = useState(true)
  return (
    <form onSubmit={(e) => { e.preventDefault(); say(JSON.stringify([...new FormData(e.currentTarget)])) }}>
      <GlassControlCenter aria-label="Controls">
        <GlassControlGroup label="Connections">
          <GlassControlToggle label="Wi-Fi" icon={mail} pressed={wifi} onPressedChange={setWifi} />
          <GlassControlToggle label="Bluetooth" icon={days} />
          <GlassDialog><GlassDialogTrigger asChild><GlassControlButton label="Timer" icon={clock} /></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Set timer</GlassDialogTitle></GlassDialogContent></GlassDialog>
        </GlassControlGroup>
        <GlassControlSlider label="Brightness" name="bright" icon={music} defaultValue={60} />
        <GlassControlSlider label="Sound" name="sound" icon={music} value={b} onValueChange={setB} onValueCommit={(v) => say('c' + v)} />
        <GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={note} />
        <GlassControlButton label="Torch" icon={clock} onClick={() => say('torch')} />
        <GlassMenu><GlassMenuTrigger asChild><GlassControlButton label="More" icon={note} /></GlassMenuTrigger><GlassMenuContent><GlassMenuItem>more words</GlassMenuItem></GlassMenuContent></GlassMenu>
        <GlassControlSlider orientation="horizontal" label="Warmth" name="warm" icon={music} defaultValue={2} max={5} step={1} />
        <GlassControlTile label="Playing">Song</GlassControlTile>
      </GlassControlCenter>
      <button type="submit">Send</button><button type="reset">Reset</button><output>{b}</output>
    </form>
  )
}
const seed = (n: number): GlassNotification[] => Array.from({ length: n }, (_, i) => ({ id: 'n' + i, title: `News ${i}`, description: 'More of it', group: i % 2 ? 'Mail' : 'Builds', time: Date.now() - i * 3_000_000 }))
export function Bell() {
  const [news, setNews] = useToastNotifications({ defaultItems: seed(3) })
  const [open, setOpen] = useState(false)
  w.toast = toast; w.news = news; w.setNews = setNews
  return (
    <header className="flex justify-end">
      <GlassNotificationBell items={news.map((n) => (n.id === 'n0' ? { ...n, onSelect: () => setOpen(true) } : n))} onItemsChange={setNews} />
      <GlassToaster />
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Build 0</GlassDialogTitle><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>
    </header>
  )
}
export function Center() {
  const [items, setItems] = useState<GlassNotification[]>([])
  useEffect(() => { const t = setTimeout(() => setItems(seed(9)), 300); return () => clearTimeout(t) }, [])
  w.setItems = setItems; w.items = items
  return <GlassNotificationCenter items={items} onItemsChange={(i) => setItems([...i])} />
}
export function InSheet() {
  return <GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>News</GlassSheetTitle><GlassNotificationCenter variant="bare" defaultItems={seed(9)} /><GlassControlCenter variant="bare"><GlassControlSlider label="B" icon={music} defaultValue={40} onValueCommit={(v) => say('c' + v)} /></GlassControlCenter></GlassSheetContent></GlassSheet>
}
