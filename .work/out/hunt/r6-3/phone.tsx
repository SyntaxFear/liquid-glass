// @ts-nocheck
import * as React from 'react'
import { useRef, useState } from 'react'
import { Camera01Icon, HeartIcon, Home01Icon, Image01Icon, LibraryIcon, MicIcon, MusicNote03Icon, Note01Icon, PencilEdit02Icon, SentIcon, Settings01Icon, Share08Icon, UserIcon, Mail01Icon, Delete02Icon } from '@hugeicons/core-free-icons'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassEmojiPicker, GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassImageCropper } from '@/components/liquid-glass/glass-image-cropper'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'
import { I, lang, pic, t, wait, wav } from './shared'

const people = ['Ana Beridze', 'Kwame Mensah', 'Yuki Tanaka', 'Ayşe Yılmaz']
const START = Array.from({ length: 8 }, (_, i) => ({ id: 'p' + i, who: people[i % 4], hue: i * 50, text: [t('First swim of the year. Cold, and worth it.', 'Yılın ilk denizi. Soğuktu ama değdi.'), t('Somebody left the window open and the whole kitchen smells of rain.', 'Biri pencereyi açık bırakmış, bütün mutfak yağmur kokuyor.'), t('Bread, day three.', 'Ekmek, üçüncü gün.')][i % 3], likes: 3 + i * 4 }))
const songs = [{ title: t('Low tide', 'Cezir'), artist: 'Nino K.', hue: 210, hz: 220 }, { title: t('A very long name for a very short song about the harbour', 'Liman hakkında çok kısa bir şarkı için çok uzun bir ad'), artist: 'Harbour Band', hue: 20, hz: 330 }, { title: t('Ferry', 'Vapur'), artist: 'Deniz', hue: 120, hz: 262 }]

function Post({ p, talk }: any) {
  const [mine, setMine] = useState<string | null>(null)
  return (
    <GlassPanel className="flex flex-col gap-3 p-4" data-post={p.id}>
      <div className="flex items-center gap-3"><GlassAvatar name={p.who} size="lg" aria-hidden /><div className="min-w-0 flex-1"><b className="block truncate">{p.who}</b><span className="text-[13px] opacity-70">{t('2 hours ago', '2 saat önce')}</span></div>
        <GlassDropdownMenu><GlassDropdownMenuTrigger aria-label={t('More', 'Diğer')} size="sm">···</GlassDropdownMenuTrigger><GlassDropdownMenuContent align="end"><GlassDropdownMenuItem onSelect={() => toast(t('Hidden', 'Gizlendi'))}>{t('Hide', 'Gizle')}</GlassDropdownMenuItem><GlassDropdownMenuItem destructive onSelect={() => toast(t('Reported', 'Bildirildi'))}>{t('Report', 'Şikâyet et')}</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
      </div>
      <p className="text-[15px]">{p.text}</p>
      <GlassLightboxImage src={pic(p.hue, 1200, 900)} thumbnail={pic(p.hue)} width={1200} height={900} alt={p.text} className="aspect-[4/3] w-full" />
      <div className="flex items-center gap-2"><GlassToggle size="sm" tone="red" icon={<I i={HeartIcon} />}>{String(p.likes)}</GlassToggle><GlassButton size="sm" icon={<I i={Mail01Icon} />} iconPosition="start" onClick={talk}>{t('Answer', 'Yanıtla')}</GlassButton></div>
      <GlassReactionBar size="sm" value={mine} onValueChange={setMine} />
    </GlassPanel>
  )
}

function Compose({ open, setOpen, add }: any) {
  const [when, setWhen] = useState<string | null>('09:00'), [later, setLater] = useState(false)
  return (
    <GlassSheet open={open} onOpenChange={setOpen}>
      <GlassSheetContent>
        <GlassSheetTitle>{t('New post', 'Yeni gönderi')}</GlassSheetTitle>
        <GlassForm onSubmit={async (v: any) => { await wait(500); add(v.text); setOpen(false) }} className="flex min-h-0 flex-col gap-4">
          <GlassSheetBody className="flex flex-col gap-4">
            <GlassField name="text"><GlassFieldLabel>{t('What happened?', 'Ne oldu?')}</GlassFieldLabel><GlassTextarea required rows={3} className="w-full" /><GlassFieldError match="valueMissing">{t('Write something first.', 'Önce bir şey yazın.')}</GlassFieldError></GlassField>
            <GlassFileUpload multiple accept="image/*" maxFiles={4} hint={t('Up to four pictures', 'En çok dört fotoğraf')} upload={(f, { onProgress }) => new Promise((r) => { let n = 0; const i = setInterval(() => { onProgress((n += 0.25)); if (n >= 1) { clearInterval(i); r('ok') } }, 150) })} className="w-full" waitingLabel={t('Waiting', 'Bekliyor')} uploadingLabel={t('Uploading', 'Yükleniyor')} uploadedLabel={t('Uploaded', 'Yüklendi')} errorLabel={t('Not uploaded', 'Yüklenemedi')} retryLabel={t('Retry', 'Yeniden dene')} cancelLabel={t('Cancel', 'İptal')} removeLabel={t('Remove', 'Kaldır')} dropLabel={t('Let go to add', 'Eklemek için bırakın')} refuseLabel={t('This cannot go here', 'Bu buraya olmaz')}>{t('Add pictures', 'Fotoğraf ekleyin')}</GlassFileUpload>
            <GlassField orientation="horizontal"><GlassFieldLabel>{t('Post it later', 'Sonra paylaş')}</GlassFieldLabel><Switch label="" checked={later} onChange={setLater} /></GlassField>
            {later && <GlassField name="at"><GlassFieldLabel>{t('Time', 'Saat')}</GlassFieldLabel><GlassTimePicker value={when} onValueChange={setWhen} className="w-full" chooseLabel={t('Choose a time', 'Saat seçin')} clearLabel={t('Clear', 'Temizle')} /></GlassField>}
          </GlassSheetBody>
          <GlassSheetFooter><GlassSheetClose>{t('Cancel', 'Vazgeç')}</GlassSheetClose><GlassSheetClose type="submit" variant="solid">{t('Post', 'Paylaş')}</GlassSheetClose></GlassSheetFooter>
        </GlassForm>
      </GlassSheetContent>
    </GlassSheet>
  )
}

function Chat({ open, setOpen }: any) {
  const [list, setList] = useState([{ id: 1, from: 'them', text: t('Are you at the gate?', 'Kapıda mısın?') }, { id: 2, from: 'them', text: t('I have your ticket.', 'Biletin bende.') }, { id: 3, from: 'me', text: t('Two minutes.', 'İki dakika.') }])
  return (
    <GlassSheet open={open} onOpenChange={setOpen}>
      <GlassSheetContent>
        <GlassSheetTitle>Ana Beridze</GlassSheetTitle>
        <GlassMessageScroller aria-label={t('Conversation with Ana', 'Ana ile konuşma')} className="h-72" newLabel={(n) => t(`${n} new`, `${n} yeni`)} jumpLabel={t('Jump to the end', 'Sona git')}>
          <GlassMarker sticky>{t('Today', 'Bugün')}</GlassMarker>
          {list.map((m) => <GlassMessage key={m.id} from={m.from} name={m.from === 'me' ? undefined : 'Ana Beridze'} time="14:02" status={m.from === 'me' ? 'read' : undefined} labels={lang === 'tr' ? { me: 'Ben', sending: 'Gönderiliyor', sent: 'Gönderildi', read: 'Okundu', failed: 'Gönderilemedi', retry: 'Yeniden dene', typing: 'yazıyor', react: 'Tepki ver' } : undefined}>{m.text}</GlassMessage>)}
        </GlassMessageScroller>
        <GlassPromptInput accept="image/*" placeholder={t('Message', 'Mesaj')} onSend={async ({ text }) => { setList((l) => [...l, { id: Date.now(), from: 'me', text }]); await wait(600); setList((l) => [...l, { id: Date.now() + 1, from: 'them', text: t('Good.', 'Güzel.') }]) }} labels={lang === 'tr' ? { message: 'Mesaj', attach: 'Dosya ekle', send: 'Gönder', stop: 'Durdur' } : undefined} />
      </GlassSheetContent>
    </GlassSheet>
  )
}

function Listen() {
  const [at, setAt] = useState(0), [src] = useState(() => songs.map((s) => wav(s.hz))), [vol, setVol] = useState(40)
  return (
    <div className="flex flex-col gap-4">
      <GlassAudioPlayer variant="card" muted src={src[at]} title={songs[at].title} artist={songs[at].artist} cover={<img src={pic(songs[at].hue, 300, 300)} alt="" />} onPrevious={() => setAt((at + 2) % 3)} onNext={() => setAt((at + 1) % 3)} className="w-full" labels={lang === 'tr' ? { play: 'Çal', pause: 'Duraklat', timeline: 'Zaman çizgisi', speed: 'Hız', previous: 'Önceki', next: 'Sonraki', error: 'Çalınamıyor' } : undefined} />
      <GlassItemGroup aria-label={t('Songs', 'Şarkılar')}>{songs.map((s, i) => <GlassItem key={i} media={<GlassImage src={pic(s.hue, 300, 300)} alt="" className="size-10 rounded-lg" />} title={s.title} description={s.artist} meta="0:06" selected={i === at} onClick={() => setAt(i)} />)}</GlassItemGroup>
      <GlassPanel className="flex items-center gap-4 p-4"><div className="flex-1"><RangeSlider label={t('Volume', 'Ses')} value={vol} onChange={setVol} /></div><GlassKnob label={t('Bass', 'Bas')} defaultValue={40} size="sm" /></GlassPanel>
    </div>
  )
}

function Profile() {
  const [file, setFile] = useState<File | null>(null), [me, setMe] = useState<string | undefined>(), [code, setCode] = useState(false), cropper = useRef<any>(null)
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-center gap-2 text-center"><GlassFileUpload variant="avatar" size="lg" src={me} onValueChange={(f) => f[0] && setFile(f[0])}>{t('Your picture', 'Fotoğrafınız')}</GlassFileUpload><h1 className="text-xl font-semibold">Deniz Kaya</h1><GlassTabs aria-label={t('Profile', 'Profil')} value="posts" onValueChange={() => {}} options={[{ value: 'posts', label: t('Posts', 'Gönderiler') }, { value: 'liked', label: t('Liked', 'Beğenilenler') }, { value: 'saved', label: t('Saved', 'Kaydedilenler') }]} /></div>
      <GlassScrollArea orientation="horizontal" snap="start" aria-label={t('Albums', 'Albümler')} contentClassName="gap-3">{[0, 60, 120, 180, 240].map((h) => <GlassAspectRatio key={h} ratio={1} className="w-32 shrink-0"><GlassImage src={pic(h)} alt="" /></GlassAspectRatio>)}</GlassScrollArea>
      <GlassItemGroup aria-label={t('Account', 'Hesap')}>
        <GlassItem title={t('Today’s goal', 'Bugünün hedefi')} description={t('6 of 8 glasses of water', '8 bardak sudan 6’sı')} media={<GlassProgressCircle size="sm" value={6} max={8} aria-label={t('Goal', 'Hedef')} />} />
        <GlassItem title={t('Change the password', 'Şifreyi değiştir')} onClick={() => setCode(true)} media={<I i={Settings01Icon} />} />
      </GlassItemGroup>
      <GlassAccordion variant="tiles">{[['a', t('Who sees my posts?', 'Gönderilerimi kim görür?'), t('Only the people you follow back.', 'Yalnızca karşılıklı takip ettikleriniz.')], ['b', t('Can I take my pictures with me when I leave?', 'Ayrılırken fotoğraflarımı yanımda götürebilir miyim?'), t('Yes, all of them, as they were.', 'Evet, hepsini, oldukları gibi.')]].map(([v, q, a]) => <GlassAccordionItem key={v} value={v}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent>{a}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>
      <GlassDialog open={!!file} onOpenChange={(o) => !o && setFile(null)}><GlassDialogContent><GlassDialogTitle>{t('Move and zoom', 'Taşıyın ve yakınlaştırın')}</GlassDialogTitle>{file && <GlassImageCropper ref={cropper} src={file} alt={t('Your picture', 'Fotoğrafınız')} aspect={1} shape="round" className="w-full" cropLabel={t('Crop', 'Kırp')} zoomLabel={t('Zoom', 'Yakınlaştır')} rotateLabel={t('Rotate', 'Döndür')} flipLabel={t('Flip', 'Çevir')} />}<GlassDialogFooter><GlassDialogClose>{t('Cancel', 'Vazgeç')}</GlassDialogClose><GlassDialogClose variant="solid" action={async () => { const f = await cropper.current?.getCropped({ width: 256 }); if (f) setMe(URL.createObjectURL(f)) }}>{t('Save', 'Kaydet')}</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet open={code} onOpenChange={setCode}><GlassSheetContent><GlassSheetTitle>{t('Change the password', 'Şifreyi değiştir')}</GlassSheetTitle><GlassForm className="flex min-h-0 flex-col gap-4" onSubmit={async () => { await wait(400); setCode(false); toast.success(t('Password changed', 'Şifre değişti')) }}><GlassSheetBody className="flex flex-col gap-4">
        <GlassField name="code"><GlassFieldLabel>{t('The code we sent', 'Gönderdiğimiz kod')}</GlassFieldLabel><GlassOtpInput length={6} required /></GlassField>
        <GlassField name="password"><GlassFieldLabel>{t('New password', 'Yeni şifre')}</GlassFieldLabel><GlassPasswordInput required strength autoComplete="new-password" className="w-full" toggleLabel={t('Show the password', 'Şifreyi göster')} strengthLabels={lang === 'tr' ? ['Çok zayıf', 'Zayıf', 'İyi', 'Güçlü'] : undefined} /></GlassField>
      </GlassSheetBody><GlassSheetFooter><GlassSheetClose>{t('Cancel', 'Vazgeç')}</GlassSheetClose><GlassSheetClose type="submit" variant="solid">{t('Save', 'Kaydet')}</GlassSheetClose></GlassSheetFooter></GlassForm></GlassSheetContent></GlassSheet>
    </div>
  )
}

export default function Phone() {
  const [tab, setTab] = useState('home'), [compose, setCompose] = useState(false), [chat, setChat] = useState(false), [posts, setPosts] = useState(START), [talk, setTalk] = useState(false)
  return (
    <div className="min-h-dvh bg-[#eef0f4] text-neutral-950 dark:bg-black dark:text-white">
      <GlassNavbar skipLabel={t('Skip to content', 'İçeriğe geç')}>
        <GlassNavbarBrand href="#">Tide</GlassNavbarBrand>
        <GlassNavbarActions>{talk || <GlassNavbarAction className="px-0" aria-label={t('Messages', 'Mesajlar')} onClick={() => setChat(true)}><I i={Mail01Icon} /></GlassNavbarAction>}<GlassNavbarAction className="px-0" aria-label={t('Dark or light', 'Koyu ya da açık')} onClick={() => { const e = document.documentElement; e.dataset.theme = e.dataset.theme === 'dark' ? 'light' : 'dark' }}>◐</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto max-w-lg px-4 pt-4 pb-32">
        <GlassTabBar aria-label={t('Sections', 'Bölümler')} value={tab} onValueChange={setTab} className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2" items={[{ value: 'home', label: t('Home', 'Akış'), icon: <I i={Home01Icon} /> }, { value: 'listen', label: t('Listen', 'Dinle'), icon: <I i={MusicNote03Icon} /> }, { value: 'me', label: t('Profile', 'Profil'), icon: <I i={UserIcon} /> }]}>
          <GlassTabBarPanel value="home"><GlassLightbox closeLabel={t('Close', 'Kapat')} previousLabel={t('Previous', 'Önceki')} nextLabel={t('Next', 'Sonraki')} label={t('Photos', 'Fotoğraflar')} countLabel={(a, b) => `${a} / ${b}`}><div className="flex flex-col gap-4">{posts.map((p) => <Post key={p.id} p={p} talk={() => setChat(true)} />)}</div></GlassLightbox></GlassTabBarPanel>
          <GlassTabBarPanel value="listen"><Listen /></GlassTabBarPanel>
          <GlassTabBarPanel value="me"><Profile /></GlassTabBarPanel>
        </GlassTabBar>
      </main>
      {tab === 'home' && <GlassFloatingActionButton label={t('Add', 'Ekle')} className="bottom-28" material="tinted" buttonClassName="bg-blue-600 text-white" actions={[{ label: t('Post', 'Gönderi'), icon: <I i={PencilEdit02Icon} />, onSelect: () => setCompose(true) }, { label: t('Photo', 'Fotoğraf'), icon: <I i={Camera01Icon} />, onSelect: () => setCompose(true) }, { label: t('Message', 'Mesaj'), icon: <I i={Mail01Icon} />, onSelect: () => setChat(true) }]} />}
      <Compose open={compose} setOpen={setCompose} add={(text) => { setPosts((p) => [{ id: 'n' + Date.now(), who: 'Deniz Kaya', hue: 300, text, likes: 0 }, ...p]); toast.success(t('Posted', 'Paylaşıldı')) }} />
      <Chat open={chat} setOpen={setChat} />
      <GlassToaster aria-label={t('Notifications', 'Bildirimler')} labels={{ less: t('Show less', 'Daha az'), clear: t('Clear', 'Temizle'), close: t('Close', 'Kapat') }} />
    </div>
  )
}
