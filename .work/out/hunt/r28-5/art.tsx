import { useMemo, useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const log = (x: unknown) => ((window as any).log ??= []).push(x)
const now = Date.now(), H = 36e5
const BEGIN: any[] = [
  { id: 'a', author: 'Ana Beridze', time: now - 5 * H, body: 'The bridge is closed until May. The harbour bus goes round by the lake.', likes: 12, liked: true },
  { id: 'b', parentId: 'a', author: 'Kwame Mensah', time: now - 4 * H, body: 'How much longer is the bus?', likes: 1 },
  { id: 'd', parentId: 'b', author: 'Mina Sato', time: now - 2 * H, body: 'Forty minutes, but the lake is worth it.', mine: true },
  { id: 'e', author: 'Tomás Oliveira', time: now - 26 * H, body: 'Is there a place for bicycles on that bus?' },
]
const SMALL = new Set('the is of a in on to and but how much there that it for by'.split(' '))
const count = (list: any[]) => { const n = new Map<string, number>(); for (const { body, removed } of list) if (!removed) for (const w of body.toLowerCase().match(/\p{L}+/gu) ?? []) if (!SMALL.has(w)) n.set(w, (n.get(w) ?? 0) + 1); return [...n].map(([label, value]) => ({ label, value })) }
export const Article = () => {
  const [list, setList] = useState(BEGIN), [user, setUser] = useState(true), [ask, setAsk] = useState(false), [more, setMore] = useState(true), [word, setWord] = useState<number | null>(null)
  const words = useMemo(() => count(list), [list])
  const change = (id: string, part: object) => setList((all) => all.map((x) => (x.id === id ? { ...x, ...part } : x)))
  return (
    <div className="px-4"><GlassToaster />
      <main className="mx-auto max-w-2xl">
        <GlassPageHeader title="Round the lake by bus" description="Forty minutes more, and worth it." back={<GlassPageHeaderBack href="#trips">Trips</GlassPageHeaderBack>} actions={
          <GlassShareSheet><GlassShareSheetTrigger asChild><GlassSoftButton size="lg">Share</GlassSoftButton></GlassShareSheetTrigger>
            <GlassShareSheetContent title="Round the lake by bus" url="/walks/lake">
              <GlassShareSheetRow label="People">{['Ana Beridze', 'Kwame Mensah', 'Mei Tanaka', 'Mateo Silva', 'Ingrid Dahl', 'Omar Haddad'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={async () => { log('send ' + n); await wait(700); if (n.startsWith('Kwame')) throw new Error(); toast('Sent to ' + n) }} />)}</GlassShareSheetRow>
              <GlassShareSheetRow label="Apps"><GlassShareSheetTarget label="Mail" icon={<b>@</b>} color="#1e6ef4" href="mailto:a@example.com" /><GlassShareSheetMore /></GlassShareSheetRow>
              <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => log('copied ' + t)} /><GlassShareSheetAction label="Go to the comments" onSelect={() => { document.querySelector('#talk')!.scrollIntoView({ behavior: 'instant' }) }} /></GlassShareSheetActions>
            </GlassShareSheetContent></GlassShareSheet>} />
        {Array.from({ length: 9 }, (_, i) => <p key={i} className="py-3 text-[17px] leading-7">The road leaves the harbour before the gulls are up, and the water lies flat for an hour. We ate bread with one hand and held on with the other, and nobody said much until the second lighthouse came round the hill.</p>)}
        <GlassPanel className="my-6 p-5"><h2 className="mb-3 text-[17px] font-semibold">What people talk about</h2><GlassWordCloud aria-label="Words" data={words} height={200} active={word} onActiveChange={(i) => { setWord(i); log('word ' + (i === null ? null : words[i]?.label)) }} /></GlassPanel>
        <section id="talk" className="scroll-mt-20 pb-24"><h2 className="mb-4 text-xl font-semibold">{list.filter((x) => !x.removed).length} comments {!user && <GlassSoftButton onClick={() => setAsk(true)}>Sign in to write</GlassSoftButton>}</h2>
          <GlassCommentThread aria-label="Comments" avatar={<GlassAvatar name="Mina Sato" aria-hidden />} comments={toCommentTree(list)}
            onSend={user ? async (body, to) => { await wait(500); if ((window as any).fail) throw new Error('x'); setList((all) => { const mine = { id: 'n' + all.length, parentId: to?.id, author: 'Mina Sato', time: Date.now(), body, mine: true }; return to ? [...all, mine] : [mine, ...all] }) } : undefined}
            onLike={({ id, likes = 0 }, liked) => change(id, { liked, likes: likes + (liked ? 1 : -1) })}
            onEdit={async ({ id }, body) => { await wait(400); change(id, { body, edited: true }) }}
            onRemove={({ id }) => { const before = list; list.some((x) => x.parentId === id) ? change(id, { removed: true }) : setList((all) => all.filter((x) => x.id !== id)); toast('Deleted', { action: { label: 'Undo', onAction: () => setList(before) } }) }}
            menu={(c) => <GlassMenuItem onSelect={() => log('report ' + c.id)}>Report</GlassMenuItem>}
            onLoadMore={more ? async () => { await wait(500); setList((all) => [...all, ...[1, 2, 3].map((i) => ({ id: 'o' + i, author: 'Old ' + i, time: now - (40 + i) * 24 * H, body: 'The lake was dry in August, and the bus was late.' }))]); setMore(false) } : undefined} />
          <GlassSoftButton onClick={() => setUser((u) => !u)}>{user ? 'Sign out' : 'Signed out'}</GlassSoftButton></section>
      </main>
      <GlassSheet open={ask} onOpenChange={setAsk}><GlassSheetContent><GlassSheetTitle>Sign in</GlassSheetTitle><GlassSignInButtons onSignIn={async () => { await wait(500); setUser(true); setAsk(false) }}><GlassSignInButton value="email">Email</GlassSignInButton><GlassSignInButton value="work">Work</GlassSignInButton></GlassSignInButtons></GlassSheetContent></GlassSheet>
      <GlassBackToTop showProgress />
      <GlassCookieConsent align="end" categories={[{ id: 'n', label: 'Necessary', required: true }, { id: 's', label: 'Statistics' }]} />
    </div>)
}
