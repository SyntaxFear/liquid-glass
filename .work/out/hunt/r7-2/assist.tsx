import * as React from 'react'
import { Add01Icon, Archive02Icon, BubbleChatIcon, CodeIcon, Copy01Icon, Delete02Icon, Folder01Icon, Globe02Icon, LayoutTwoColumnIcon, MoreHorizontalIcon, PencilEdit01Icon, PinIcon, RefreshIcon, Search01Icon, Settings01Icon, Share01Icon, SparklesIcon, Sun03Icon, ThumbsUpIcon, Undo02Icon, Redo02Icon } from '@hugeicons/core-free-icons'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCodeBlock, GlassInlineCode } from '@/components/liquid-glass/glass-code-block'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassLightbox } from '@/components/liquid-glass/glass-lightbox'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassPromptInput, GlassPromptModel, GlassPromptSuggestions, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarHeader, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarMenuSub, GlassSidebarMenuSubButton, GlassSidebarMenuSubItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarSelect, GlassToolbarToggle } from '@/components/liquid-glass/glass-toolbar'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassTrace, GlassCitation, GlassCitations, GlassTraceSources } from '@/components/liquid-glass/glass-trace'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'
import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { I, lang, pic, t, wait } from './shared'

const sources = [{ title: t('Ferry timetable', 'Vapur tarifesi'), url: 'https://example.com/ferry', site: 'example.com', excerpt: t('From Karaköy every 20 minutes.', 'Karaköy’den her 20 dakikada bir.') }, { title: t('Sea state', 'Deniz durumu'), url: 'https://example.org/sea', site: 'example.org' }]
const code = `export function next(now: Date) {\n  const every = 20 * 60_000\n  return new Date(Math.ceil(now.getTime() / every) * every) // the next ferry\n}\n`
type Msg = { id: number; me: boolean; text: string; files?: File[]; rich?: boolean; running?: boolean }
const Answer = React.memo(({ m, onAgain }: { m: Msg; onAgain: () => void }) => (
  <GlassCitations sources={sources}><GlassMessage name={t('Assistant', 'Asistan')} variant="plain" streaming={m.running} reactions={[]} onReact={(e) => toast(e)} actions={m.running ? undefined : <><GlassMessageAction asChild label={t('Copy', 'Kopyala')}><GlassCopyButton variant="soft" size="sm" iconOnly value={m.text} /></GlassMessageAction><GlassMessageAction label={t('Again', 'Yeniden')} onClick={onAgain}><I i={RefreshIcon} /></GlassMessageAction></>}>
    {m.text && <GlassProse><p>{m.text} {!m.running && m.rich && <><GlassCitation n={1} /><GlassCitation n={2} /></>}</p>{!m.running && m.rich && <><p>{t('Call', 'Şunu çağırın:')} <GlassInlineCode>next()</GlassInlineCode></p><GlassCodeBlock title="ferry.ts" lang="ts" code={code} lineNumbers marks="3" /><GlassTable density="compact"><GlassTableHeader><GlassTableRow><GlassTableHead>{t('Line', 'Hat')}</GlassTableHead><GlassTableHead numeric>{t('Every', 'Sıklık')}</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody><GlassTableRow><GlassTableCell>Karaköy – Kadıköy</GlassTableCell><GlassTableCell numeric>20 {t('min', 'dk')}</GlassTableCell></GlassTableRow></GlassTableBody></GlassTable><GlassTraceSources /></>}</GlassProse>}
  </GlassMessage></GlassCitations>))

function Chat({ title, onTitle, onCanvas }: any) {
  const [ms, setMs] = React.useState<Msg[]>([{ id: 1, me: true, text: t('When does the next ferry leave?', 'Bir sonraki vapur kaçta?') }, { id: 2, me: false, rich: true, text: t('Every twenty minutes from Karaköy, so at 14:20.', 'Karaköy’den yirmi dakikada bir, yani 14.20’de.') }])
  const [busy, setBusy] = React.useState(false), stop = React.useRef(false)
  const [web, setWeb] = React.useState(true), [model, setModel] = React.useState('deep')
  const say = async () => {
    const id = Date.now(); stop.current = false; setBusy(true); setMs((m) => [...m, { id, me: false, text: '', running: true }]); await wait(900)
    const words = t('The sea is calm today, and the ferry runs all evening. Take the front deck.', 'Deniz bugün sakin, vapur bütün akşam çalışıyor. Ön güverteye geçin.').split(' ')
    for (const w of words) { if (stop.current) break; await wait(90); setMs((m) => m.map((x) => (x.id === id ? { ...x, text: x.text + (x.text ? ' ' : '') + w } : x))) }
    setMs((m) => m.map((x) => (x.id === id ? { ...x, running: false } : x))); setBusy(false)
  }
  const again = React.useCallback(() => void say(), [])
  return (
    <div className="flex h-dvh min-w-0 flex-col">
      <header className="flex h-16 shrink-0 items-center gap-2 px-3">
        <GlassSidebarTrigger label={t('Sidebar', 'Kenar çubuğu')} />
        <GlassEditableText as="h1" label={t('Name of the chat', 'Sohbet adı')} required value={title} onSave={async (v) => { await wait(400); onTitle(v) }} className="min-w-0 flex-1 text-lg font-semibold" />
        <GlassSplitButton aria-label={t('Share', 'Paylaş')} menuLabel={t('More ways', 'Diğer yollar')} actions={[{ value: 'link', label: t('Share', 'Paylaş'), icon: <I i={Share01Icon} /> }, { value: 'pdf', label: 'PDF' }, { value: 'mail', label: t('By mail', 'E-postayla') }]} onAction={(v) => wait(600).then(() => { toast.success(String(v)) })} className="max-sm:hidden" />
        <GlassTooltip><GlassTooltipTrigger className="w-10 px-0!" aria-label={t('Open the canvas', 'Tuvali aç')} onClick={onCanvas}><I i={LayoutTwoColumnIcon} /></GlassTooltipTrigger><GlassTooltipContent side="bottom">{t('Canvas', 'Tuval')}</GlassTooltipContent></GlassTooltip>
      </header>
      <GlassLightbox>
        <GlassMessageScroller aria-label={t('Chat', 'Sohbet')} className="min-h-0 flex-1" contentClassName="mx-auto w-full max-w-2xl px-4 py-4">
          <GlassMarker>{t('Today', 'Bugün')}</GlassMarker>
          {ms.map((m) => m.me ? <GlassMessage key={m.id} from="me" status="sent" attachments={m.files?.length ? <GlassAttachmentGroup>{m.files.map((f, i) => <GlassAttachment key={i} file={f} />)}</GlassAttachmentGroup> : undefined}>{m.text}</GlassMessage>
            : <React.Fragment key={m.id}>{m.rich && <GlassTrace duration={7000} labels={lang === 'tr' ? { worked: (s: string) => `${s} çalıştı` } as any : undefined} steps={[{ id: 'a', kind: 'think', title: t('Thought about the crossing', 'Geçişi düşündü'), duration: 3000, detail: t('Two lines go there.', 'Oraya iki hat gidiyor.') }, { id: 'b', kind: 'search', title: t('Searched the timetable', 'Tarifeyi aradı'), duration: 4000, sources }]} />}<Answer m={m} onAgain={again} /></React.Fragment>)}
        </GlassMessageScroller>
      </GlassLightbox>
      <div className="mx-auto w-full max-w-2xl shrink-0 px-3 pb-3">
        <GlassPromptInput placeholder={t('Ask anything', 'Bir şey sorun')} accept="*" maxFiles={4} voice={async () => 'x'} running={busy} onStop={() => { stop.current = true }} commands={[{ value: 'sum', label: t('Summarise', 'Özetle'), text: t('Summarise this: ', 'Şunu özetle: ') }, { value: 'tr', label: t('Translate', 'Çevir'), text: t('Translate: ', 'Çevir: ') }]} mentions={[{ value: 'ferry', label: 'ferry.ts' }, { value: 'notes', label: t('Notes', 'Notlar') }]} upload={async (_f, { onProgress }) => { for (let i = 1; i <= 5; i++) { await wait(120); onProgress(i / 5) } return 'ok' }}
          onSend={({ text, files }) => { setMs((m) => [...m, { id: Date.now() - 1, me: true, text, files: files.map((f: any) => f.file) }]); void say() }}>
          <GlassPromptTool icon={<I i={Globe02Icon} />} pressed={web} onPressedChange={setWeb}>{t('Web', 'Web')}</GlassPromptTool>
          <GlassPromptModel label={t('Model', 'Model')} models={[{ value: 'deep', label: 'Deep 2', description: t('Thinks longer', 'Uzun düşünür') }, { value: 'fast', label: 'Fast 2', description: t('Answers at once', 'Hemen yanıtlar') }]} value={model} onValueChange={setModel} />
        </GlassPromptInput>
      </div>
    </div>
  )
}
function Canvas() {
  const [html, setHtml] = React.useState('<h2>Ferry</h2><p>Take the <strong>front deck</strong>.</p>')
  const [view, setView] = React.useState('text')
  return <div className="flex h-full min-w-0 flex-col gap-3 p-3"><GlassToolbar aria-label={t('Canvas', 'Tuval')}><GlassToolbarSelect priority={3} label={t('View', 'Görünüm')} value={view} onValueChange={(v) => v && setView(v)} options={[{ value: 'text', label: t('Text', 'Metin') }, { value: 'code', label: t('Code', 'Kod') }, { value: 'diff', label: t('Changes', 'Değişiklikler') }]} /><GlassToolbarGroup label={t('History', 'Geçmiş')}><GlassToolbarButton label={t('Undo', 'Geri al')} icon={<I i={Undo02Icon} />} onSelect={() => {}} /><GlassToolbarButton label={t('Redo', 'Yinele')} icon={<I i={Redo02Icon} />} onSelect={() => {}} disabled /></GlassToolbarGroup><GlassToolbarToggle label={t('Wrap', 'Kaydır')} defaultPressed /></GlassToolbar>
    <GlassScrollArea aria-label={t('Document', 'Belge')} className="min-h-0 flex-1" contentClassName="p-1">{view === 'text' ? <GlassRichTextEditor variant="plain" aria-label={t('Document', 'Belge')} value={html} onValueChange={setHtml} /> : view === 'code' ? <GlassCodeBlock lang="ts" files={[{ name: 'ferry.ts', code: code.repeat(4) }, { name: 'use.ts', code: 'next(new Date())' }]} maxLines={12} lineNumbers /> : <GlassCodeBlock title="ferry.ts" lang="ts" diff code={'  const every = 15\n- return 1\n+ return 2'} />}</GlassScrollArea></div>
}
function Compare() {
  const [pick, setPick] = React.useState<string | null>(null)
  const [q, setQ] = React.useState(''); const [a, setA] = React.useState<string[]>([])
  const long = t('The ferry leaves every twenty minutes. ', 'Vapur yirmi dakikada bir kalkar. ')
  const Side = (n: string, k: number) => <div className="flex h-full min-w-0 flex-col"><div className="flex items-center justify-between gap-2 px-4 py-3"><span className="font-semibold">{n}</span><GlassButton size="sm" material={pick === n ? 'tinted' : 'clear'} className={pick === n ? 'bg-blue-600 text-white' : ''} onClick={() => setPick(n)}>{pick === n ? t('Chosen', 'Seçildi') : t('Better', 'Bu daha iyi')}</GlassButton></div><GlassScrollArea stickToEnd aria-label={n} className="min-h-0 flex-1" contentClassName="grid content-start gap-4 px-4 pb-4"><GlassMessage name={n} variant="plain" avatar={<GlassAvatar name={n} aria-hidden />}>{long.repeat(k)}</GlassMessage>{a.map((x, i) => <React.Fragment key={i}><GlassMessage from="me">{x}</GlassMessage><GlassMessage name={n} variant="plain">{long}</GlassMessage></React.Fragment>)}</GlassScrollArea></div>
  const narrow = innerWidth < 700
  return <div className="flex h-dvh flex-col"><header className="flex h-16 shrink-0 items-center gap-2 px-3"><GlassSidebarTrigger /><h1 className="font-semibold">{t('Compare', 'Karşılaştır')}</h1></header><GlassResizablePanels orientation={narrow ? 'vertical' : 'horizontal'} className="min-h-0 flex-1"><GlassResizablePanel minSize={25} collapsible>{Side('Deep 2', 14)}</GlassResizablePanel><GlassResizableHandle label={t('Resize', 'Boyutlandır')} /><GlassResizablePanel minSize={25}>{Side('Fast 2', 3)}</GlassResizablePanel></GlassResizablePanels>
    <div className="mx-auto flex w-full max-w-2xl items-end gap-2 p-3"><GlassTextarea aria-label={t('Ask both', 'İkisine de sor')} placeholder={t('Ask both', 'İkisine de sor')} rows={1} maxRows={4} submitShortcut="enter" value={q} onValueChange={setQ} onSubmit={() => { if (q) { setA((x) => [...x, q]); setQ('') } }} className="min-w-0 flex-1" /><GlassVoiceInput onSend={() => {}} labels={lang === 'tr' ? { record: 'Kaydet', cancel: 'Vazgeç', send: 'Gönder' } : undefined} /></div></div>
}
function Settings({ open, onOpenChange }: any) {
  const [at, setAt] = React.useState<string | null>('general'), [mem, setMem] = React.useState(true), [heat, setHeat] = React.useState(7), [voice, setVoice] = React.useState<string | null>('ada'), [face, setFace] = React.useState('🦊')
  return <GlassDialog open={open} onOpenChange={onOpenChange}><GlassDialogContent className="w-[min(44rem,calc(100vw-2rem))] max-w-none"><GlassDialogTitle>{t('Settings', 'Ayarlar')}</GlassDialogTitle>
    <div className="grid min-h-0 gap-4 overflow-y-auto sm:grid-cols-[11rem_minmax(0,1fr)] sm:min-h-80">
      <GlassTabs className="sm:hidden" aria-label={t('Part', 'Bölüm')} value={at} onValueChange={setAt} options={[{ value: 'general', label: t('General', 'Genel') }, { value: 'voice', label: t('Voice', 'Ses') }, { value: 'data', label: t('Data', 'Veri') }]} />
      <GlassListbox className="max-sm:hidden" aria-label={t('Part', 'Bölüm')} value={at} onValueChange={setAt} options={[{ value: 'general', label: t('General', 'Genel'), icon: <I i={Settings01Icon} /> }, { value: 'voice', label: t('Voice', 'Ses'), icon: <I i={BubbleChatIcon} /> }, { value: 'data', label: t('Data', 'Veri'), icon: <I i={Folder01Icon} /> }]} />
      <div className="grid content-start gap-5">{at === 'general' ? <><GlassField orientation="horizontal"><GlassFieldLabel>{t('Your face', 'Yüzünüz')}</GlassFieldLabel><GlassEmojiPicker onEmojiSelect={setFace}>{face}</GlassEmojiPicker></GlassField><GlassField><GlassFieldLabel>{t('What should I call you?', 'Size nasıl sesleneyim?')}</GlassFieldLabel><GlassInput defaultValue="Ayşe" className="w-full" /></GlassField><GlassField orientation="horizontal"><GlassFieldLabel>{t('Remember what I say', 'Söylediklerimi hatırla')}</GlassFieldLabel><Switch label="" checked={mem} onChange={setMem} /><GlassFieldHint>{t('Across chats', 'Sohbetler arasında')}</GlassFieldHint></GlassField><RangeSlider label={t('Imagination', 'Hayal gücü')} min={0} max={10} value={heat} onChange={setHeat} /></>
        : at === 'voice' ? <GlassField><GlassFieldLabel>{t('Voice', 'Ses')}</GlassFieldLabel><GlassNativeSelect variant="soft" value={voice} onValueChange={setVoice} options={[{ value: 'ada', label: 'Ada' }, { value: 'can', label: 'Can' }]} className="w-full" /></GlassField>
        : <GlassPopconfirm tone="red" title={t('Delete all chats?', 'Bütün sohbetler silinsin mi?')} description={t('They cannot come back.', 'Geri gelmezler.')} confirmLabel={t('Delete', 'Sil')} cancelLabel={t('Keep', 'Kalsın')} onConfirm={() => wait(800)}>{t('Delete all chats', 'Bütün sohbetleri sil')}</GlassPopconfirm>}</div>
    </div>
    <GlassDialogFooter><GlassDialogClose variant="solid">{t('Done', 'Bitti')}</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
}
export default function Assist() {
  const [chats, setChats] = React.useState([{ id: 'ferry', name: t('The next ferry', 'Bir sonraki vapur') }, { id: 'soup', name: t('Lentil soup for eight', 'Sekiz kişilik mercimek çorbası') }, { id: 'long', name: t('A very long name of a chat about the harbour and its lights', 'Limanın ışıkları hakkında çok uzun bir sohbet adı') }])
  const [at, setAt] = React.useState(new URLSearchParams(location.search).get('at') ?? 'ferry'), [canvas, setCanvas] = React.useState(false), [set, setSet] = React.useState(false)
  const [file, setFile] = React.useState<string | null>(null)
  const [ask] = React.useState(() => createConfirm()), [gone, setGone] = React.useState('')
  const drop = async (id: string, name: string) => { setGone(name); if (await ask()) { setChats((c) => c.filter((x) => x.id !== id)); toast(t('Chat deleted', 'Sohbet silindi')) } }
  const theme = (v: string) => { document.documentElement.dataset.theme = v }
  const chat = chats.find((c) => c.id === at)
  const wide = innerWidth >= 900
  const room = at === 'compare' ? <Compare /> : chat ? <Chat key={chat.id} title={chat.name} onTitle={(v: string) => setChats((c) => c.map((x) => (x.id === chat.id ? { ...x, name: v } : x)))} onCanvas={() => setCanvas((c) => !c)} /> : <div className="grid h-dvh content-center justify-items-center gap-6 p-4"><div className="absolute top-3 left-3"><GlassSidebarTrigger /></div><GlassEmptyState icon={<I i={SparklesIcon} />} title={t('What shall we do?', 'Ne yapalım?')}>{t('Ask, or begin with one of these.', 'Sorun ya da bunlardan biriyle başlayın.')}</GlassEmptyState><GlassPromptSuggestions suggestions={[t('Plan a day by the sea', 'Deniz kenarında bir gün planla'), t('Explain this code', 'Bu kodu açıkla')]} onSelect={() => { setChats((c) => [{ id: 'n' + c.length, name: t('New chat', 'Yeni sohbet') }, ...c]); setAt('n' + chats.length) }} /></div>
  return (
    <GlassSidebarProvider storageKey={null}>
      <GlassSidebar label={t('Chats', 'Sohbetler')}>
        <GlassSidebarHeader><GlassSidebarMenu><GlassSidebarMenuItem><GlassSidebarMenuButton onClick={() => setAt('new')} current={at === 'new'}><I i={Add01Icon} /> {t('New chat', 'Yeni sohbet')}</GlassSidebarMenuButton></GlassSidebarMenuItem><GlassSidebarMenuItem><GlassSidebarMenuButton onClick={() => setAt('compare')} current={at === 'compare'}><I i={LayoutTwoColumnIcon} /> {t('Compare', 'Karşılaştır')}</GlassSidebarMenuButton></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarHeader>
        <GlassSidebarContent aria-label={t('Chats', 'Sohbetler')}>
          <GlassSidebarGroup collapsible><GlassSidebarGroupLabel>{t('Recent', 'Son sohbetler')}</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>{chats.map((c) => <GlassSidebarMenuItem key={c.id}><GlassContextMenu><GlassContextMenuTrigger asChild><GlassSidebarMenuButton current={at === c.id} onClick={() => setAt(c.id)}><I i={BubbleChatIcon} /> <span className="truncate">{c.name}</span></GlassSidebarMenuButton></GlassContextMenuTrigger><GlassContextMenuContent aria-label={c.name}><GlassMenuItem onSelect={() => toast.success(t('Pinned', 'Sabitlendi'))}>{t('Pin', 'Sabitle')}</GlassMenuItem><GlassMenuItem onSelect={() => toast(t('Archived', 'Arşivlendi'))}>{t('Archive', 'Arşivle')}</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive onSelect={() => drop(c.id, c.name)}>{t('Delete…', 'Sil…')}</GlassMenuItem></GlassContextMenuContent></GlassContextMenu></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup>
          <GlassSidebarGroup><GlassSidebarGroupLabel>{t('Projects', 'Projeler')}</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu><GlassSidebarMenuItem collapsible defaultOpen><GlassSidebarMenuButton><I i={Folder01Icon} /> {t('Harbour', 'Liman')}</GlassSidebarMenuButton><GlassSidebarMenuSub><GlassSidebarMenuSubItem><GlassSidebarMenuSubButton href="#lights">{t('Lights', 'Işıklar')}</GlassSidebarMenuSubButton></GlassSidebarMenuSubItem><GlassSidebarMenuSubItem><GlassSidebarMenuSubButton href="#boats">{t('Boats', 'Tekneler')}</GlassSidebarMenuSubButton></GlassSidebarMenuSubItem></GlassSidebarMenuSub></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter><GlassSidebarMenu><GlassSidebarMenuItem><GlassMenu><GlassMenuTrigger asChild><GlassSidebarMenuButton size="lg"><GlassAvatar name="Ayşe Yıldırım" size="sm" aria-hidden /> Ayşe Yıldırım</GlassSidebarMenuButton></GlassMenuTrigger><GlassMenuContent side="top" align="start"><GlassMenuItem onSelect={() => setSet(true)}>{t('Settings…', 'Ayarlar…')}</GlassMenuItem><GlassMenuItem onSelect={() => theme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')}>{t('Other theme', 'Diğer tema')}</GlassMenuItem></GlassMenuContent></GlassMenu></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <GlassSidebarInset className="min-w-0">
        {canvas && wide ? <GlassResizablePanels className="h-dvh"><GlassResizablePanel minSize="360px">{room}</GlassResizablePanel><GlassResizableHandle label={t('Resize', 'Boyutlandır')} /><GlassResizablePanel defaultSize={45} minSize="280px" collapsible><Canvas /></GlassResizablePanel></GlassResizablePanels> : room}
        {canvas && !wide && <GlassDialog open onOpenChange={() => setCanvas(false)}><GlassDialogContent className="w-[calc(100vw-1rem)] max-w-none"><GlassDialogTitle>{t('Canvas', 'Tuval')}</GlassDialogTitle><div className="h-[60dvh] min-h-0 overflow-hidden"><Canvas /></div><GlassDialogFooter><GlassDialogClose>{t('Close', 'Kapat')}</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>}
      </GlassSidebarInset>
      <Settings open={set} onOpenChange={setSet} />
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>{t(`Delete “${gone}”?`, `“${gone}” silinsin mi?`)}</GlassDialogTitle><GlassDialogDescription>{t('You cannot undo this.', 'Bu geri alınamaz.')}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>{t('Cancel', 'Vazgeç')}</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">{t('Delete', 'Sil')}</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassCommandDialog label={t('Commands', 'Komutlar')} placeholder={t('Type a command', 'Bir komut yazın')} recent={['new']} recentLabel={t('Recent', 'Son')} items={[{ value: 'new', label: t('New chat', 'Yeni sohbet'), icon: <I i={Add01Icon} />, group: t('Chats', 'Sohbetler'), shortcut: 'mod+shift+o', onSelect: () => setAt('new') }, ...chats.map((c) => ({ value: c.id, label: c.name, icon: <I i={BubbleChatIcon} />, group: t('Chats', 'Sohbetler'), onSelect: () => setAt(c.id) })), { value: 'theme', label: t('Change the theme', 'Temayı değiştir'), icon: <I i={Sun03Icon} />, group: t('App', 'Uygulama'), items: [{ value: 'light', label: t('Light', 'Açık'), onSelect: () => theme('light') }, { value: 'dark', label: t('Dark', 'Koyu'), onSelect: () => theme('dark') }] }, { value: 'set', label: t('Settings', 'Ayarlar'), icon: <I i={Settings01Icon} />, group: t('App', 'Uygulama'), onSelect: () => setSet(true) }, { value: 'del', label: t('Delete this chat', 'Bu sohbeti sil'), icon: <I i={Delete02Icon} />, group: t('App', 'Uygulama'), onSelect: () => void drop(at, chat?.name ?? '') }]} />
      <GlassToaster />
    </GlassSidebarProvider>
  )
}
