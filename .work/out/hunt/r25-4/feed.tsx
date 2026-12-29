import { useEffect, useState } from 'react'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { Spots, InDialog, InSheet, Corner } from './kit'
const T: any = {
  de: { n: ['Maximiliane Oberhofer-Schwarzenberg', 'Björn Übelacker', 'Annegret Lüdenscheidt', 'Fritz Groß'], a: 'die Datenschutzgrundverordnung kommentiert', b: 'Können wir die Veröffentlichungsfreigabe bis Donnerstag verschieben? Die Rechtsschutzversicherung hat sich noch nicht gemeldet.', l: { fresh: (n: number) => `${n} neue Benachrichtigungen`, others: (n: number) => `${n} weitere`, unread: 'Neu', loadMore: 'Weitere Einträge laden' } },
  ka: { n: ['მარიამ ჯავახიშვილი', 'გიორგი წერეთელი', 'ანასტასია ერისთავი', 'ლუკა ბერიძე'], a: 'კომენტარი დაურთო ხელშეკრულების პროექტს', b: 'შეგვიძლია გამოქვეყნება ხუთშაბათამდე გადავწიოთ? იურისტს ჯერ არ უპასუხია.', l: { fresh: (n: number) => `${n} ახალი`, others: (n: number) => `${n} სხვა`, unread: 'ახალი', loadMore: 'მეტის ჩატვირთვა' } },
  ar: { n: ['ليلى الأنصاري', 'عمر حداد', 'سارة منصور', 'يوسف'], a: 'علّق على خطة الميناء', b: 'هل يمكننا تأجيل النشر؟', l: { fresh: (n: number) => `${n} جديد`, others: (n: number) => `${n} آخرين`, unread: 'جديد', loadMore: 'المزيد' } },
}
const now = Date.now(), H = 36e5
const F = ({ cls }: { cls: string }) => { const t = T[document.documentElement.lang] ?? T.de; return <GlassActivityFeed aria-label="f" className={cls} labels={t.l} onLoadMore={() => new Promise((r) => setTimeout(r, 300))} items={[{ id: 'a', people: [{ name: t.n[0] }], action: t.a, body: t.b, unread: true, time: now - H }, ...t.n.map((name: string, i: number) => ({ id: 'l' + i, people: [{ name }], action: t.a, group: 'x', time: now - (30 + i) * H }))]} /> }
const mk = (cls: string, id: string) => <F key={id} cls={cls} />
export const Sp = () => <Spots make={mk} />
export const Dl = () => <InDialog make={mk} />
export const Sh = () => <InSheet make={mk} />
export const Co = () => <Corner make={(c, i) => <div className="w-72">{mk('w-full', i)}</div>} />
// A project's log: things come in while one scrolls, are marked read when seen, one is taken back, comments are written; the same person's edits are one group.
export const Prog = () => {
  const [items, set] = useState<GlassActivityEntry[]>(() => Array.from({ length: 12 }, (_, i) => ({ id: `s${i}`, people: [{ name: i % 3 ? 'Ana' : 'Ben' }], action: i % 3 ? 'edited the plan' : 'joined', group: i % 3 ? 'edit' + (i / 3 | 0) : undefined, time: now - i * 7 * H, unread: i < 2 })))
  const [n, setN] = useState(0)
  const come = (x: Partial<GlassActivityEntry>) => { setN(n + 1); set((a) => [{ id: `n${n}`, people: [{ name: 'Cy' }], action: `did ${n}`, time: Date.now(), unread: true, ...x }, ...a]) }
  return <main className="max-w-md p-4 pb-96"><div className="fixed end-2 bottom-2 z-50 flex gap-2 bg-white"><button onClick={() => come({})}>come</button><button onClick={() => set((a) => a.slice(1))}>back</button><button onClick={() => set((a) => a.map((x) => ({ ...x, unread: false })))}>read</button><button onClick={() => come({ people: [{ name: 'Me' }], action: 'wrote', body: 'Hello' })}>mine</button></div><GlassActivityFeed aria-label="Log" hold items={items} onLoadMore={async () => { await new Promise((r) => setTimeout(r, 300)); throw new Error('off') }} /></main>
}
