import * as React from 'react'
import { flushSync } from 'react-dom'
import { BookOpen01Icon, Calendar03Icon, DropletIcon, FavouriteIcon, FireIcon, Home01Icon, Medal01Icon, Moon02Icon, Notification01Icon, PlayIcon, Share01Icon, StarIcon, UserIcon, Delete02Icon } from '@hugeicons/core-free-icons'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuCard, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassBlockquote, GlassHeading, GlassLink, GlassMark, GlassProse, GlassText } from '@/components/liquid-glass/glass-typography'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { clip } from './clip'
import { I, lang, pic, t, wait, wav } from './shared'

const Welcome = ({ onDone }: { onDone: () => void }) => {
  const [step, setStep] = React.useState('goal')
  const [goal, setGoal] = React.useState<string | null>(null)
  const [days, setDays] = React.useState<string[]>(['mo', 'we', 'fr'])
  const [at, setAt] = React.useState('08:00')
  return (
    <main className="mx-auto grid max-w-xl gap-8 px-4 py-10">
      <div className="grid gap-2 text-center"><GlassHeading level={1}>{t('Welcome to Breathe', 'Nefes’e hoş geldiniz')}</GlassHeading><GlassText tone="quiet">{t('Four short steps.', 'Dört kısa adım.')}</GlassText></div>
      <GlassStepper aria-label={t('Setup', 'Kurulum')} value={step} onValueChange={setStep} steps={[{ value: 'goal', label: t('Goal', 'Hedef') }, { value: 'about', label: t('About you', 'Hakkınızda') }, { value: 'when', label: t('Reminders', 'Hatırlatma') }, { value: 'pledge', label: t('Promise', 'Söz') }]}>
        <GlassStepperPanel value="goal">
          <GlassChoiceCardGroup aria-label={t('Goal', 'Hedef')} value={goal} onValueChange={setGoal}>
            <GlassChoiceCard value="sleep" title={t('Sleep better', 'Daha iyi uyu')} media={<img src={pic(230)} alt="" className="aspect-video w-full object-cover" />} description={t('Ten minutes before bed', 'Yatmadan önce on dakika')} />
            <GlassChoiceCard value="calm" title={t('Less stress', 'Daha az stres')} media={<img src={pic(150)} alt="" className="aspect-video w-full object-cover" />} description={t('Short breaks in the day', 'Gün içinde kısa molalar')} trailing={<GlassBadge>{t('New', 'Yeni')}</GlassBadge>} />
          </GlassChoiceCardGroup>
        </GlassStepperPanel>
        <GlassStepperPanel value="about">
          <GlassQuestionnaire className="mx-auto" aria-label={t('About you', 'Hakkınızda')} labels={lang === 'tr' ? { next: 'İleri', back: 'Geri', skip: 'Geç', done: 'Gönder', other: 'Başka' } : undefined} questions={[{ id: 'have', title: t('Have you done this before?', 'Daha önce denediniz mi?'), required: true, other: true, options: [{ value: 'no', label: t('Never', 'Hiç') }, { value: 'some', label: t('A few times', 'Birkaç kez') }] }, { id: 'like', type: 'multiple', title: t('What helps you?', 'Size ne iyi gelir?'), options: [{ value: 'sound', label: t('Sounds', 'Sesler') }, { value: 'voice', label: t('A voice', 'Bir ses rehberi') }] }, { id: 'tired', type: 'scale', title: t('How tired are you?', 'Ne kadar yorgunsunuz?'), minLabel: t('Not at all', 'Hiç'), maxLabel: t('Very', 'Çok') }]} onComplete={async () => { await wait(700); setStep('when') }} />
        </GlassStepperPanel>
        <GlassStepperPanel value="when">
          <div className="grid justify-items-center gap-6">
            <GlassToggleGroup multiple aria-label={t('Days', 'Günler')} value={days} onValueChange={setDays}>{(['mo', 'tu', 'we', 'th', 'fr', 'sa', 'su'] as const).map((d, i) => <GlassToggleGroupItem key={d} value={d}>{(lang === 'tr' ? ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'] : ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'])[i]}</GlassToggleGroupItem>)}</GlassToggleGroup>
            <GlassDateReel mode="time" aria-label={t('Remind me at', 'Hatırlatma saati')} value={at} onValueChange={(v) => v && setAt(v)} minuteStep={5} />
            <GlassText tone="quiet">{t(`Three times a week at ${at}`, `Haftada ${days.length} kez, saat ${at}`)}</GlassText>
          </div>
        </GlassStepperPanel>
        <GlassStepperPanel value="pledge"><GlassField><GlassFieldLabel>{t('Sign your promise', 'Sözünüzü imzalayın')}</GlassFieldLabel><GlassSignaturePad className="w-full" /><GlassFieldHint>{t('Only you see it.', 'Yalnızca siz görürsünüz.')}</GlassFieldHint></GlassField></GlassStepperPanel>
        <div className="mt-8 flex justify-between"><GlassStepperPrevious>{t('Back', 'Geri')}</GlassStepperPrevious>{step === 'pledge' ? <GlassButton material="tinted" className="bg-[#1e6ef4] text-white" onClick={(e) => { const change = () => flushSync(onDone); if (!sweepPage({ ...sweepFrom(e.currentTarget), work: Promise.resolve(), change })) change() }}>{t('Begin', 'Başla')}</GlassButton> : <GlassStepperNext disabled={step === 'goal' && !goal}>{t('Next', 'İleri')}</GlassStepperNext>}</div>
      </GlassStepper>
    </main>
  )
}

const badges = [[t('First week', 'İlk hafta'), FireIcon], [t('Night owl', 'Gece kuşu'), Moon02Icon], [t('100 minutes', '100 dakika'), Medal01Icon], [t('Heart', 'Kalp'), FavouriteIcon]] as const
function Today({ song }: { song: string }) {
  const [water, setWater] = React.useState(3)
  const [mood, setMood] = React.useState<number | null>(null)
  const [came, setCame] = React.useState(false)
  React.useEffect(() => { const id = setTimeout(() => setCame(true), 1800); return () => clearTimeout(id) }, [])
  return (
    <div className="grid gap-6">
      <section className="relative isolate overflow-clip rounded-[32px] p-5"><img src={pic(200)} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
        <GlassCard id="streak" className="flex items-center gap-5 rounded-3xl p-5"><GlassProgressCircle size="lg" rings={[{ label: t('Breath', 'Nefes'), value: 8, max: 10 }, { label: t('Water', 'Su'), value: water, max: 8 }, { label: t('Walk', 'Yürüyüş'), value: 3200, max: 6000 }]} aria-label={t('Today', 'Bugün')} /><div><GlassNumberTicker value={23} className="text-5xl font-semibold" /><p>{t('days in a row', 'gün üst üste')}</p></div></GlassCard>
      </section>
      <div className="flex flex-wrap items-center gap-3" id="water"><GlassButtonGroup aria-label={t('Water', 'Su')}><GlassButtonGroupItem aria-label={t('Less', 'Azalt')} onClick={() => setWater((w) => Math.max(0, w - 1))}>−</GlassButtonGroupItem><GlassButtonGroupItem aria-label={t('More', 'Artır')} onClick={() => setWater((w) => Math.min(8, w + 1))}>+</GlassButtonGroupItem></GlassButtonGroup><GlassProgressCircle size="sm" value={water} max={8} segments={8} label={t(`${water} of 8 glasses`, `8 bardağın ${water} tanesi`)} /><GlassSpinner size="sm" label={t('Syncing', 'Eşitleniyor')} showLabel /></div>
      <GlassSkeleton loading={!came} shape="block" className="h-24 rounded-3xl"><GlassAlert tone="blue" variant="plain" title={t('Your watch is connected', 'Saatiniz bağlandı')} dismissible closeLabel={t('Close', 'Kapat')}>{t('Steps arrive by themselves.', 'Adımlar kendiliğinden gelir.')}</GlassAlert></GlassSkeleton>
      <section id="session" className="grid gap-3"><GlassHeading level={2} size="sm">{t('Session of the day', 'Günün seansı')}</GlassHeading>
        <GlassVideoPlayer src={clip} label={t('The sea at dawn', 'Şafakta deniz')} muted loop labels={lang === 'tr' ? { play: 'Oynat', pause: 'Duraklat', speed: 'Hız', options: 'Seçenekler' } : undefined}><track kind="captions" srcLang="en" label="English" src={'data:text/vtt,WEBVTT%0A%0A00:00.000 --> 00:10.000%0ABreathe in'} default /></GlassVideoPlayer>
        <GlassAudioPlayer variant="card" src={song} title={t('Rain on the roof', 'Çatıda yağmur')} artist="Mina Okafor" cover={<img src={pic(260)} alt="" />} onNext={() => toast(t('Next', 'Sonraki'))} onPrevious={() => {}} className="w-full" />
        <GlassAudioPlayer src={song} label={t('Note of your guide', 'Rehberinizin notu')} className="w-full" />
      </section>
      <div className="flex flex-wrap items-center justify-between gap-3"><span>{t('How was it?', 'Nasıldı?')}</span><GlassRating aria-label={t('How was it?', 'Nasıldı?')} allowHalf value={mood} onValueChange={setMood} size="lg" /></div>
      <section className="grid gap-3"><GlassHeading level={2} size="sm">{t('Badges', 'Rozetler')}</GlassHeading><div className="flex flex-wrap gap-3">{badges.map(([name, icon], i) => <GlassPopover key={name}><GlassPopoverTrigger aria-label={name} className="size-14 px-0"><I i={icon} /></GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>{name}</GlassPopoverTitle><GlassPopoverDescription>{i < 2 ? t('Yours since Monday.', 'Pazartesiden beri sizin.') : t('Twelve minutes to go.', 'On iki dakika kaldı.')}</GlassPopoverDescription>{i >= 2 && <Progress ariaLabel={name} value={88} />}<GlassPopoverClose>{t('Close', 'Kapat')}</GlassPopoverClose></GlassPopoverContent></GlassPopover>)}</div></section>
      <GlassSlideToConfirm pendingLabel={t('Saving', 'Kaydediliyor')} successLabel={t('Day closed', 'Gün kapandı')} resetAfter={2500} onConfirm={() => wait(900)}>{t('Slide to close the day', 'Günü kapatmak için kaydır')}</GlassSlideToConfirm>
    </div>
  )
}
function Plan() {
  const [day, setDay] = React.useState<string | null>('2026-12-25')
  const [view, setView] = React.useState('month')
  const [rem, setRem] = React.useState([{ id: 'a', at: '08:00', on: true }, { id: 'b', at: '21:30', on: false }])
  const [edit, setEdit] = React.useState<string | null>(null)
  const [events, setEvents] = React.useState([{ value: 'b', label: t('Breathing', 'Nefes'), start: '2026-12-25T08:00', end: '2026-12-25T08:30' }, { value: 'w', label: t('Walk with Ayşe', 'Ayşe ile yürüyüş'), start: '2026-12-25T18:00', end: '2026-12-25T19:00', tone: 'green' as const }])
  const cur = rem.find((r) => r.id === edit)
  return (
    <div className="grid gap-6">
      <GlassTabs aria-label={t('View', 'Görünüm')} value={view} onValueChange={setView} options={[{ value: 'month', label: t('Month', 'Ay') }, { value: 'day', label: t('Day', 'Gün') }, { value: 'trend', label: t('Trend', 'Gidişat') }]} />
      {view === 'month' ? <GlassCalendar aria-label={t('Streak', 'Seri')} value={day} onValueChange={setDay} today="2026-12-25" marks={Array.from({ length: 23 }, (_, i) => ({ date: `2026-12-${String(i + 2).padStart(2, '0')}`, tone: 'green' as const, label: t('Done', 'Yapıldı') }))} /> : view === 'day' ? <GlassEventCalendar views={['day', 'agenda']} defaultView="day" defaultDate="2026-12-25" from="07:00" to="22:00" events={events} onEventsChange={setEvents as any} onCreate={(s) => ({ value: String(Math.random()), label: t('New session', 'Yeni seans'), ...s })} className="h-[30rem]" /> : <GlassLineChart aria-label={t('Minutes a day', 'Günlük dakika')} data={Array.from({ length: 14 }, (_, i) => ({ d: `2026-12-${String(12 + i)}`, m: 5 + ((i * 7) % 11) }))} x="d" series={[{ key: 'm', label: t('Minutes', 'Dakika') }]} />}
      <GlassItemGroup aria-label={t('Reminders', 'Hatırlatmalar')}>{rem.map((r) => <GlassItem key={r.id} media={<I i={Notification01Icon} />} title={r.at} description={t('Mon, Wed, Fri', 'Pzt, Çar, Cum')} onClick={() => setEdit(r.id)} actions={<Switch label="" checked={r.on} onChange={(on) => setRem((x) => x.map((y) => (y.id === r.id ? { ...y, on } : y)))} />} swipeActions={[{ label: t('Delete', 'Sil'), icon: <I i={Delete02Icon} />, tone: 'red', onSelect: () => setRem((x) => x.filter((y) => y.id !== r.id)) }]} />)}</GlassItemGroup>
      <GlassSheet open={!!edit} onOpenChange={(o) => !o && setEdit(null)}><GlassSheetContent><GlassSheetTitle>{t('Reminder', 'Hatırlatma')}</GlassSheetTitle><GlassSheetBody><div className="grid justify-items-center gap-4">{cur && <GlassDateReel mode="time" aria-label={t('Time', 'Saat')} value={cur.at} onValueChange={(v) => v && setRem((x) => x.map((y) => (y.id === cur.id ? { ...y, at: v } : y)))} />}</div></GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid">{t('Done', 'Bitti')}</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassTimeline orientation="horizontal" aria-label={t('Your way', 'Yolunuz')} items={[{ id: '1', title: t('Started', 'Başladınız'), time: '2026-12-02', tone: 'green' }, { id: '2', title: t('First week', 'İlk hafta'), time: '2026-12-09', icon: <I i={FireIcon} />, tone: 'orange' }, { id: '3', title: t('Day 23', '23. gün'), time: '2026-12-25', active: true }, { id: '4', title: t('One month', 'Bir ay'), time: '2027-01-02' }]} />
      <GlassFloatingActionButton label={t('Add', 'Ekle')} actions={[{ label: t('Reminder', 'Hatırlatma'), icon: <I i={Notification01Icon} />, onSelect: () => setRem((x) => [...x, { id: String(Math.random()), at: '12:00', on: true }]) }, { label: t('Session', 'Seans'), icon: <I i={PlayIcon} />, onSelect: () => toast(t('Session', 'Seans')) }]} className="bottom-28" />
    </div>
  )
}
function Learn() {
  const [fav, setFav] = React.useState(false)
  return (
    <div className="grid gap-6">
      <GlassAspectRatio ratio={16 / 9} caption={t('The bay in winter', 'Kışın körfez')} className="rounded-3xl"><GlassImage src={pic(20)} alt={t('A bay', 'Bir körfez')} /></GlassAspectRatio>
      <div className="flex items-center justify-between gap-3"><div className="flex items-center gap-2"><GlassAvatar name="Mina Okafor" size="sm" /><span className="text-sm">Mina Okafor</span></div><div className="flex gap-2"><GlassToggle aria-label={t('Favourite', 'Favori')} icon={<I i={FavouriteIcon} />} tone="red" pressed={fav} onPressedChange={setFav} /><GlassButton className="w-10 px-0!" aria-label={t('Share', 'Paylaş')} onClick={() => toast.success(t('Link copied', 'Bağlantı kopyalandı'))}><I i={Share01Icon} /></GlassButton></div></div>
      <GlassProse asChild><article><h2>{t('Why slow breath helps', 'Yavaş nefes neden iyi gelir')}</h2><p>{t('Six breaths a minute calm the ', 'Dakikada altı nefes ')}<GlassMark>{t('vagus nerve', 'vagus sinirini')}</GlassMark>{t('. Read ', ' yatıştırır. Şunu okuyun: ')}<GlassLink href="#study">{t('the study', 'araştırma')}</GlassLink>.</p><GlassBlockquote by="Mina Okafor">{t('Out is longer than in.', 'Veriş, alıştan uzundur.')}</GlassBlockquote></article></GlassProse>
      <GlassCompareSlider className="aspect-video" before={<img src={pic(0)} alt={t('Before', 'Önce')} className="size-full object-cover" />} after={<img src={pic(160)} alt={t('After', 'Sonra')} className="size-full object-cover" />} beforeLabel={t('Day 1', '1. gün')} afterLabel={t('Day 30', '30. gün')} />
      <GlassAccordion variant="tiles">{[[t('How often should I practise?', 'Ne sıklıkla çalışmalıyım?'), t('Three times a week is enough to begin.', 'Başlangıç için haftada üç kez yeter.')], [t('What if I miss a day?', 'Bir gün kaçırırsam?'), t('One free day a week keeps the streak.', 'Haftada bir gün seriyi bozmaz.')], [t('Is it safe with asthma?', 'Astımda güvenli mi?'), t('Ask your doctor first.', 'Önce doktorunuza sorun.')]].map(([q, a]) => <GlassAccordionItem key={q} value={q}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent>{a}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>
      <GlassMarquee aria-label={t('What people say', 'Ne diyorlar')} contentClassName="gap-4 items-stretch">{[t('I sleep again.', 'Yine uyuyabiliyorum.'), t('Ten calm minutes.', 'On sakin dakika.'), t('My favourite app.', 'En sevdiğim uygulama.')].map((x) => <div key={x} className="rounded-2xl bg-black/5 px-5 py-4 dark:bg-white/10">{x}</div>)}</GlassMarquee>
    </div>
  )
}
function Me({ onTour }: { onTour: () => void }) {
  const [v, setV] = React.useState(60)
  const [sounds, setSounds] = React.useState({ rain: 40, wind: 20, sea: 70 })
  return (
    <div className="grid gap-6">
      <div className="grid justify-items-center gap-2"><GlassAvatar name="Ayşe Yıldırım" size="2xl" variant="glass" badge={<I i={StarIcon} />} badgeLabel={t('Member', 'Üye')} /><GlassHeading level={2}>Ayşe Yıldırım</GlassHeading></div>
      <GlassPanel className="grid gap-5 rounded-3xl p-5"><RangeSlider label={t('Volume of the guide', 'Rehber sesi')} value={v} onChange={setV} /><GlassSeparator>{t('Sounds', 'Sesler')}</GlassSeparator><div className="flex justify-around">{Object.entries(sounds).map(([k, n]) => <GlassKnob key={k} label={{ rain: t('Rain', 'Yağmur'), wind: t('Wind', 'Rüzgâr'), sea: t('Sea', 'Deniz') }[k]} value={n} onValueChange={(x) => setSounds((s) => ({ ...s, [k]: x }))} />)}</div></GlassPanel>
      <GlassCollapsible><GlassCollapsibleTrigger>{t('More settings', 'Diğer ayarlar')}</GlassCollapsibleTrigger><GlassCollapsibleContent><div className="grid gap-4"><GlassField orientation="horizontal"><GlassFieldLabel>{t('Weekly letter', 'Haftalık mektup')}</GlassFieldLabel><Switch label="" checked onChange={() => {}} /></GlassField></div></GlassCollapsibleContent></GlassCollapsible>
      <GlassButton onClick={onTour}>{t('Show me around', 'Uygulamayı gezdir')}</GlassButton>
    </div>
  )
}
export default function Breathe() {
  const q = new URLSearchParams(location.search)
  const [inside, setIn] = React.useState(q.has('at'))
  const [tab, setTab] = React.useState(q.get('at') || 'today')
  const [tour, setTour] = React.useState(false)
  const [song] = React.useState(() => wav(180))
  if (!inside) return <div className="min-h-dvh bg-background text-foreground"><Welcome onDone={() => { setIn(true); setTour(true) }} /><GlassToaster side="top" align="center" /></div>
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <GlassNavbar skipLabel={t('Skip to content', 'İçeriğe geç')}><GlassNavbarBrand href="#">{t('Breathe', 'Nefes')}</GlassNavbarBrand>
        <GlassNavigationMenu aria-label={t('Main', 'Ana menü')} menuLabel={t('Menu', 'Menü')} closeLabel={t('Close', 'Kapat')}><GlassNavigationMenuItem><GlassNavigationMenuTrigger>{t('Courses', 'Kurslar')}</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-80 sm:w-[30rem] sm:grid-cols-2"><GlassNavigationMenuLink href="#sleep" icon={<I i={Moon02Icon} />} description={t('Seven evenings', 'Yedi akşam')}>{t('Sleep', 'Uyku')}</GlassNavigationMenuLink><GlassNavigationMenuCard href="#sea" media={<img src={pic(190)} alt="" className="size-full object-cover" />} description={t('With the sea', 'Deniz sesiyle')}>{t('Calm', 'Sakinlik')}</GlassNavigationMenuCard></GlassNavigationMenuContent></GlassNavigationMenuItem><GlassNavigationMenuItem><GlassNavigationMenuLink href="#prices">{t('Prices', 'Fiyatlar')}</GlassNavigationMenuLink></GlassNavigationMenuItem></GlassNavigationMenu>
        <GlassNavbarActions><GlassNavbarAction variant="solid" onClick={() => toast.success(t('Seven days for free', 'Yedi gün ücretsiz'))}>{t('Go plus', 'Plus’a geç')}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      <GlassTabBar aria-label={t('Sections', 'Bölümler')} value={tab} onValueChange={setTab} className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2" items={[{ value: 'today', label: t('Today', 'Bugün'), icon: <I i={Home01Icon} /> }, { value: 'plan', label: t('Plan', 'Plan'), icon: <I i={Calendar03Icon} /> }, { value: 'learn', label: t('Learn', 'Öğren'), icon: <I i={BookOpen01Icon} /> }, { value: 'me', label: t('Me', 'Ben'), icon: <I i={UserIcon} /> }]}>
        {[['today', <Today song={song} />], ['plan', <Plan />], ['learn', <Learn />], ['me', <Me onTour={() => { setTab('today'); setTour(true) }} />]].map(([v, x]: any) => <GlassTabBarPanel key={v} value={v}><main className="mx-auto max-w-xl px-4 pt-8 pb-36">{x}</main></GlassTabBarPanel>)}
      </GlassTabBar>
      <GlassTour open={tour} onOpenChange={setTour} nextLabel={t('Next', 'İleri')} previousLabel={t('Back', 'Geri')} skipLabel={t('Skip', 'Geç')} doneLabel={t('Done', 'Bitti')} onFinish={() => toast.success(t('Enjoy', 'Keyfini çıkarın'))} steps={[{ title: t('Here you are', 'İşte buradasınız'), content: t('A short look around.', 'Kısa bir tur.') }, { target: '#streak', title: t('Your streak', 'Seriniz'), content: t('Rings fill as you go.', 'Halkalar ilerledikçe dolar.') }, { target: '#water', title: t('Water', 'Su'), content: t('Press plus.', 'Artıya basın.'), interactive: true }, { target: '#session', title: t('One session a day', 'Günde bir seans'), content: t('Watch or listen.', 'İzleyin ya da dinleyin.') }]} />
      <GlassToaster side="top" align="center" />
    </div>
  )
}
