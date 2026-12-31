import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassControlCenter, GlassControlButton, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassThemeSwitcher, type GlassTheme } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetAction, GlassShareSheetContent, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const L = ((window as any).L ??= []) as any[]
const log = (...a: any[]) => void L.push(a.join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const I = ({ c = '●' }) => <svg viewBox="0 0 24 24" width="24" height="24" data-i={c}><circle cx="12" cy="12" r="7" fill="currentColor" /></svg>
function tune(sec: number) { const rate = 8000, size = Math.floor(sec * rate), wav = new DataView(new ArrayBuffer(44 + size)); [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size].forEach((w, i) => wav.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < size; i++) wav.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' })) }
const SONGS = [{ id: 'tram', title: 'Night Tram', artist: 'Loma', sec: 6 }, { id: 'rain', title: 'Rain', artist: 'Loma', sec: 5 }, { id: 'salt', title: 'Salt', artist: 'Clerks', sec: 7 }]
/** Music, its words beside it, and the house's controls out of a button that play it, set how loud, and darken the page. */
export function Room() {
  const audio = useRef<HTMLAudioElement>(null); const [src, setSrc] = useState<string[]>([]); useEffect(() => setSrc(SONGS.map((s) => tune(s.sec))), [])
  const [on, setOn] = useState<string | null>('tram'); const [ids, setIds] = useState(SONGS.map((s) => s.id)); const [plays, setPlays] = useState(false); const [loud, setLoud] = useState(60); const [theme, setTheme] = useState<GlassTheme>('light'); const [words, setWords] = useState(true)
  useEffect(() => { document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light'; log('theme', theme) }, [theme]); useEffect(() => { if (audio.current) audio.current.volume = loud / 100 }, [loud, src])
  useEffect(() => { const el = audio.current; if (!el) return; const a = () => setPlays(!el.paused); for (const e of ['play', 'pause', 'ended']) el.addEventListener(e, a); return () => { for (const e of ['play', 'pause', 'ended']) el.removeEventListener(e, a) } }, [src])
  return <div className="flex flex-col gap-4"><div className="flex gap-3"><GlassPopover><GlassPopoverTrigger>Controls</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassControlCenter variant="bare" aria-label="House">
      <GlassControlToggle label="Music" columns={2} icon={<I />} description={plays ? 'On' : 'Off'} pressed={plays} onPressedChange={(p) => { log('music', p); p ? void audio.current?.play() : audio.current?.pause() }} />
      <GlassControlToggle label="Dark" icon={<I />} pressed={theme === 'dark'} onPressedChange={(p) => setTheme(p ? 'dark' : 'light')} /><GlassControlSlider label="Volume" icon={<I />} value={loud} onValueChange={setLoud} onValueCommit={(v) => log('loud', v)} />
      <GlassControlButton label="Next" icon={<I />} onClick={() => setOn(ids[(ids.indexOf(on!) + 1) % ids.length])} /><GlassControlButton label="Words" icon={<I />} onClick={() => setWords((w) => !w)} /><GlassControlTile label="Theme"><GlassThemeSwitcher size="sm" variant="plain" value={theme} onValueChange={setTheme} options={['light', 'dark']} /></GlassControlTile>
    </GlassControlCenter></GlassPopoverContent></GlassPopover><GlassThemeSwitcher compact value={theme} onValueChange={setTheme} options={['light', 'dark']} /><GlassButton onClick={() => setIds(SONGS.map((s) => s.id))}>All songs</GlassButton></div>
    <div className="flex flex-wrap gap-4"><GlassPlaylist ref={audio} value={on} onValueChange={(id) => { log('song', id); setOn(id) }} tracks={ids.map((id) => { const i = SONGS.findIndex((s) => s.id === id); return { ...SONGS[i], src: src[i] ?? '', duration: SONGS[i].sec } })} trackActions={({ id }) => [{ label: 'Remove', icon: <I />, tone: 'red', onSelect: () => setIds((a) => a.filter((x) => x !== id)) }]} />
      {words && <GlassLyrics media={audio} lines={Array.from({ length: 6 }, (_, i) => ({ time: i, text: `${on} line ${i}` }))} className="h-72 w-72" />}</div></div>
}
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="90" height="160"><rect width="90" height="160" fill="${c}"/></svg>`)}`
const PEOPLE = [{ id: 'nino', name: 'Nino', stories: [{ id: 'bay', alt: 'Bay', src: pic('#a33') }, { id: 'lamp', alt: 'Lamp', src: pic('#383') }] }, { id: 'mateo', name: 'Mateo', stories: [{ id: 'pass', alt: 'Pass', src: pic('#339') }, { id: 'mug', alt: 'Mug', src: pic('#a83') }] }]
/** Who one follows: on their story, in the list; going needs a word; a story is sent on, and sells a mug. */
export function Crew() {
  const [follows, setFollows] = useState<string[]>([]); const [ask] = useState(() => createConfirm()); const [cart, setCart] = useState(0); const [open, setOpen] = useState(false)
  const follow = async (id: string, p: boolean) => { log('follow', id, p); if (!p && !(await ask())) throw new Error('kept'); await wait(100); setFollows((f) => (p ? [...f, id] : f.filter((x) => x !== id))) }
  const B = (id: string, v: 'soft' | 'glass') => <GlassFollowButton variant={v} size={v === 'soft' ? 'sm' : 'md'} label="Follow" pressed={follows.includes(id)} onPressedChange={(p) => follow(id, p)} onPressError={() => log('error')} />
  return <div className="flex max-w-lg flex-col gap-4"><GlassToaster /><GlassStoryViewer people={PEOPLE} duration={2.5} onSeen={(s) => log('seen', s.id)} onPersonChange={(p) => log('person', p)} actions={(p, s) => <>{B(p.id, 'glass')}<GlassShareSheet><GlassShareSheetTrigger>Send</GlassShareSheetTrigger><GlassShareSheetContent title={s.alt} url="https://x.y/s"><GlassShareSheetActions><GlassShareSheetAction label="Keep it" icon={<I />} onSelect={() => log('keep', s.id)} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>{s.id === 'mug' && <GlassButton onClick={() => { setCart((n) => n + 1); toast('In the cart', { action: { label: 'See it', onAction: () => { log('see'); setOpen(true) } } } as any) }}>Buy</GlassButton>}</>} />
    <ul>{PEOPLE.map((p) => <li key={p.id} className="flex items-center justify-between py-2" data-row={p.id}>{p.name}{B(p.id, 'soft')}</li>)}</ul>
    <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>Cart</GlassSheetTitle><GlassSheetBody><GlassShoppingCart variant="bare" title={null} items={cart ? [{ id: 'mug', title: 'Mug', price: 12, quantity: cart }] : []} onRemove={() => setCart(0)} /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Stop following?</GlassDialogTitle><GlassDialogDescription>You can come back.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose value="confirm">Stop</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
const ACC = [{ value: 'ana', name: 'Ana Beridze', email: 'ana@example.com' }, { value: 'shop', name: 'The shop', email: 'shop@example.com' }]
/** A bar with who, in what language and in what light, side by side; the menu's items go on to a story, a sheet and a question. */
export function Bar() {
  const [who, setWho] = useState<string | null>('ana'); const [story, setStory] = useState(false); const [cart, setCart] = useState(false); const [lang, setLang] = useState('en'); const [ask] = useState(() => createConfirm()); const user = ACC.find((a) => a.value === who); const [theme, setTheme] = useState<GlassTheme>('light')
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang]); useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  return <div className="min-h-[600px]"><GlassNavbar><GlassNavbarBrand href="#">Wayfare</GlassNavbarBrand><GlassNavbarActions><GlassLanguageSwitcher variant="plain" display="code" languages={['en', 'de', 'ar']} value={lang} onValueChange={setLang} /><GlassThemeSwitcher compact variant="plain" value={theme} onValueChange={setTheme} options={['light', 'dark']} />
    {user ? <GlassUserMenu variant="plain" user={user}><GlassMenuItem onSelect={() => setStory(true)}>Your story</GlassMenuItem><GlassMenuItem onSelect={() => setCart(true)}>Your cart</GlassMenuItem><GlassUserMenuAccounts accounts={ACC} value={who!} onValueChange={(v) => { log('who', v); setWho(v) }} /><GlassMenuSeparator /><GlassMenuItem onSelect={async () => { if (await ask()) setWho(null) }}>Sign out</GlassMenuItem></GlassUserMenu> : <GlassButton size="sm" onClick={() => setWho('ana')}>Sign in</GlassButton>}</GlassNavbarActions></GlassNavbar>
    <p className="p-4">Hello {who}</p><GlassInput aria-label="Search" />
    <GlassStoryViewer people={PEOPLE} row={false} open={story} onOpenChange={setStory} />
    <GlassSheet open={cart} onOpenChange={setCart}><GlassSheetContent><GlassSheetTitle>Cart</GlassSheetTitle><GlassSheetBody><GlassLanguageSwitcher languages={['en', 'de', 'ar']} value={lang} onValueChange={setLang} /><GlassThemeSwitcher value={theme} onValueChange={setTheme} /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Sign out?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Stay</GlassDialogClose><GlassDialogClose value="confirm">Leave</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
