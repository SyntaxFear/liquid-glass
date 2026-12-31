import { useState } from 'react'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const W: any = window
W.said ??= []
export function Lang() {
  const [language, setLanguage] = useState('en')
  return <GlassLanguageSwitcher languages={['en', 'de', 'ka', 'pt-BR']} value={language} onValueChange={(v) => { W.said.push(v); setLanguage(v) }} />
}
export const LangOwn = () => <div className="flex gap-3"><GlassLanguageSwitcher languages={['pt-PT', 'pt-BR', 'zh-Hans', 'zh-Hant', 'de', { value: 'en', label: 'Plain English' }]} display="code" size="sm" /><GlassLanguageSwitcher languages={['de', 'en']} defaultValue="de-AT" display="icon" size="lg" aria-label="Sprache" /></div>
export const LangFoot = () => <GlassPanel className="fixed inset-x-4 bottom-4 p-4"><GlassLanguageSwitcher variant="plain" languages={[{ value: 'en', href: '#en' }, { value: 'de', href: '#de' }, { value: 'fr', href: '#fr' }]} onValueChange={(v) => W.said.push(v)} /></GlassPanel>
export const LangLong = () => <GlassLanguageSwitcher value="vi" languages={'af am ar az be bg bn bs ca cs cy da de el en es et eu fa fi fr ga gl he hi hr hu hy id is it ja ka kk ko lt lv mk ms nl pl pt ro ru sk sl sq sr sv ta th tr uk uz vi zh'.split(' ')} />
export const Eq = () => <form onSubmit={(e) => { e.preventDefault(); W.said.push('s' + new FormData(e.currentTarget).getAll('g').join()) }}><GlassEqualizer aria-label="Equalizer" name="g"
  onValueChange={(g) => W.said.push(g.join())} onValueCommit={(g) => W.said.push('c' + g.join())}
/><button>Send</button><button type="reset">Reset</button></form>
export function EqMix() {
  const [v, set] = useState([10, 50]); W.set = set
  return <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Mix</GlassSheetTitle><GlassEqualizer aria-label="Mixer" className="h-60 w-full" bands={[{ label: 'Bass', detail: 'low' }, 'Mid', 'High']} min={0} max={100} step={5} format={(n) => `${n} %`} curve={false} color="#30d158" value={v} onValueChange={(g) => { W.said.push(g.join()); set(g) }} /></GlassSheetContent></GlassSheet>
}
export const EqMany = () => <GlassEqualizer aria-label="31" className="w-72" bands={Array.from({ length: 24 }, (_, i) => `${i * 100}`)} defaultValue={Array.from({ length: 24 }, (_, i) => (i % 9) - 4)} readOnly />
