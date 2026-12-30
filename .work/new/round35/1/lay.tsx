import { type ReactNode, useState } from 'react'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassShareSheet, GlassShareSheetTrigger, GlassShareSheetContent, GlassShareSheetActions, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget } from '@/components/liquid-glass/glass-share-sheet'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'

const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="#24304f" d="M0 0h90v160H0z"/></svg>')}`
const T = 1766000000000
const orders = Array.from({ length: 500 }, (_, i) => ({ id: i, name: `Order ${i + 1}` }))
const P: Record<string, () => ReactNode> = {
  font: () => <GlassFontPicker aria-label="Font" defaultValue="Georgia" />,
  short: () => <GlassShortcutRecorder aria-label="Open search" defaultValue="mod+shift+k" />,
  user: () => <GlassUserMenu details user={{ name: 'Ana Beridze', email: 'ana@example.com' }}><GlassMenuItem>Settings</GlassMenuItem></GlassUserMenu>,
  quick: () => <GlassQuickLook files={[{ name: 'Harbour.txt', size: 100, src: 'data:text/plain,hi' }, { name: 'Costs of June.csv', size: 1240, src: 'data:text/plain,a' }]}><GlassQuickLookItem index={0} /><GlassQuickLookItem index={1} /></GlassQuickLook>,
  vlist: () => <GlassVirtualList aria-label="Orders" items={orders} itemKey={(o) => o.id} className="h-64">{(o) => <GlassItem title={o.name} meta="#1" />}</GlassVirtualList>,
  follow: () => <GlassFollowButton aria-label="Follow Ana" />,
  followsoft: () => <GlassFollowButton variant="soft" defaultPressed aria-label="Follow Ana" />,
  thread: () => <GlassCommentThread aria-label="Comments" onSend={() => {}} onLike={() => {}} onRemove={() => {}} onEdit={() => {}} comments={[{ id: 'a', author: 'Ana Beridze', time: T, body: 'The bridge at Zemo is closed until May. The bus goes round by the lake.', likes: 12, liked: true, replies: [{ id: 'b', author: 'Kwame Mensah', time: T, body: 'How much longer is that?', mine: true }] }]} />,
  story: () => <GlassStoryViewer people={['Nino', 'Mateo', 'Inès', 'Ana', 'Kwame', 'Yuki', 'Leila'].map((name) => ({ id: name, name, stories: [{ id: '1', src: pic, alt: 'Night' }] }))} />,
  header: () => <GlassPageHeader level={2} title="Svaneti" description="Six days on foot, from Mestia to Ushguli." back={<GlassPageHeaderBack href="#x">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg">Share</GlassSoftButton>} />,
  stick: () => <GlassJoystick label="Camera" />,
  share: () => <GlassShareSheet><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Harbour walk" url="/walks/harbour"><GlassShareSheetRow label="People"><GlassShareSheetTarget label="Ana Beridze" shape="circle" /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>,
  result: () => <GlassResultPage title="You are going to Svaneti" details={<GlassDescriptionList><GlassDescriptionItem label="Booking" copy>SV-2041</GlassDescriptionItem></GlassDescriptionList>} actions={<GlassResultPageAction>To my trips</GlassResultPageAction>}>The tickets are on their way.</GlassResultPage>,
  stack: () => <GlassCardStack aria-label="Tips" className="max-w-72">{['Pack the tent last', 'Eat before you are hungry', 'Turn back at two'].map((t) => <article key={t}><h3>{t}</h3><p>It is the first thing you want when it rains, so it goes on top.</p></article>)}</GlassCardStack>,
  sankey: () => <GlassSankeyChart aria-label="Money" data={[{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Budget', to: 'Rent', value: 1400 }, { from: 'Budget', to: 'Food', value: 620 }]} />,
}
const LONG = 'A long text beside it that has many words and takes all of the room it can get, and then goes on for a second and a third line.'
const L: Record<string, (c: ReactNode) => ReactNode> = {
  plain: (c) => c,
  colscroll: (c) => <div className="flex h-80 flex-col gap-4 overflow-y-auto">{c}{c}{c}<p>{LONG}</p></div>,
  row: (c) => <div className="flex items-start gap-4">{c}<p data-text="">{LONG}</p></div>,
  rowrev: (c) => <div className="flex items-start gap-4"><p data-text="" className="min-w-0 flex-1">{LONG}</p>{c}</div>,
  between: (c) => <div className="flex justify-between"><span data-text="">Label</span>{c}</div>,
  grid2: (c) => <div className="grid grid-cols-2 gap-3">{c}<p data-text="">{LONG}</p></div>,
  gridauto: (c) => <div className="grid grid-cols-[1fr_auto] gap-3"><p data-text="">{LONG}</p>{c}</div>,
  cell: (c) => <table><tbody><tr><td data-text="">Name</td><td>{c}</td></tr></tbody></table>,
  columns: (c) => <div className="columns-2">{c}<p>{LONG}</p>{c}</div>,
  sticky: (c) => <div className="sticky top-0">{c}</div>,
  textc: (c) => <div className="text-center text-xs leading-none font-bold whitespace-nowrap uppercase">{c}</div>,
  hidden: (c) => <Hid>{c}</Hid>,
}
function Hid({ children }: { children: ReactNode }) { const [on, set] = useState(false); return <div><button data-show="" onClick={() => set(true)}>s</button><div style={{ display: on ? undefined : 'none' }}>{children}</div></div> }
const make = (k: string) => () => <main className="p-4">{Object.keys(L).map((l) => <section key={l} data-lay={l} className="mb-6">{L[l](P[k]())}</section>)}</main>
const solo = (k: string) => () => <main className="p-4">{P[k]()}</main>
export const L_font = make('font'), L_short = make('short'), L_user = make('user'), L_quick = make('quick'), L_vlist = make('vlist'), L_follow = make('follow'), L_followsoft = make('followsoft'), L_thread = make('thread'), L_story = make('story'), L_header = make('header'), L_stick = make('stick'), L_share = make('share'), L_result = make('result'), L_stack = make('stack'), L_sankey = make('sankey')
export const S_font = solo('font'), S_short = solo('short'), S_user = solo('user'), S_quick = solo('quick'), S_vlist = solo('vlist'), S_follow = solo('follow'), S_followsoft = solo('followsoft'), S_thread = solo('thread'), S_story = solo('story'), S_header = solo('header'), S_stick = solo('stick'), S_share = solo('share'), S_result = solo('result'), S_stack = solo('stack'), S_sankey = solo('sankey')
