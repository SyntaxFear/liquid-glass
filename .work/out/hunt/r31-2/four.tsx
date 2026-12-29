import { useEffect, useState } from 'react'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
export const Eq = () => { const [v, s] = useState([0, 0, 0, 0, 0, 0]); return <GlassSheet><GlassSheetTrigger>Sound</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sound</GlassSheetTitle><GlassEqualizer aria-label="Eq" className="w-full" value={v} onValueChange={s} /><output data-out="">{v.join()}</output></GlassSheetContent></GlassSheet> }
const res = { status: 200, headers: { 'content-type': 'application/json' }, body: { users: Array.from({ length: 40 }, (_, i) => ({ id: i, name: 'User ' + i, site: 'https://example.com/a/very/long/way/to/somebody/' + i })) } }
export const Json = () => <GlassDialog><GlassDialogTrigger>Response</GlassDialogTrigger><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>Response</GlassDialogTitle><GlassJsonViewer variant="bare" aria-label="Response" data={res} search="Search" defaultExpanded={3} className="h-80" /></GlassDialogContent></GlassDialog>
const long = Array.from({ length: 60 }, (_, i) => `const value${i} = compute(${i}) // step ${i}`).join('\n')
export const Code = () => { const [v, s] = useState(''); useEffect(() => { const t = setTimeout(() => s(long), 400); return () => clearTimeout(t) }, []); return <GlassDialog><GlassDialogTrigger>Script</GlassDialogTrigger><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>Script</GlassDialogTitle><GlassCodeEditor title="job.ts" lang="ts" value={v} onValueChange={s} maxRows={10} /><output data-out="" className="hidden">{v}</output></GlassDialogContent></GlassDialog> }
const L = ['en', 'de', 'fr', 'es', 'it', 'pt', 'nl', 'pl', 'cs', 'sk', 'hu', 'ro', 'bg', 'el', 'tr', 'ka', 'hy', 'uk', 'ru', 'ar', 'he', 'hi', 'th', 'vi', 'ko', 'ja', 'zh-Hans', 'zh-Hant']
export const Lang = () => <div className="rounded-3xl p-10" style={{ background: 'linear-gradient(90deg,#0a84ff,#ff9f0a)' }}><GlassLanguageSwitcher languages={L.map((value) => ({ value, href: '#/' + value }))} /><p style={{ height: 300 }} /></div>
export const Say = () => <div className="flex max-w-3xl flex-col gap-6"><GlassMarquee>{['Ana Beridze', 'Kwame', 'Mei Chen'].map((n) => <GlassTestimonial key={n} variant="plate" name={n} src="/none.jpg" description="Owner" className="w-72" rating={4}>We were open again by noon.</GlassTestimonial>)}</GlassMarquee>
  <div className="rounded-3xl p-8" style={{ background: 'linear-gradient(90deg,#0f766e,#fde68a)' }}><GlassTestimonial variant="glass" size="lg" name="ليلى حداد" description="صاحبة مخبز، بيروت" rating={5} lines={2}>كان الخبز ساخنًا عندما وصلنا، وكان الجميع يبتسم. لم أر مثل هذا المكان من قبل في حياتي كلها، وسأعود إليه مع عائلتي في الصيف القادم إن شاء الله، ومع أصدقائي أيضًا، لأنهم سألوني عنه كثيرًا.</GlassTestimonial></div><GlassButton>After</GlassButton></div>
