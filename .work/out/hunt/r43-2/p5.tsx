import { useState } from 'react'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const w = globalThis as any; w.heard = []; const say = (k: string) => (...a: any[]) => { w.heard.push([k, a[0]]) }
const useProps = (first: any) => { const [p, set] = useState<any>(first); w.use = (n: any) => set((o: any) => ({ ...o, ...n })); return p }
export const RO = () => <GlassGradientPanel readOnly onValueChange={say('ch')} />
export function Lang() { const p = useProps({}); return <div className="flex justify-center p-40"><GlassLanguageSwitcher id="l" languages={['en', 'de', 'ka', 'pt-BR', 'pt-PT', { value: 'zh-Hant', label: 'Chinesisch' }, 'klingon!', 'ar']} onValueChange={say('ch')} onOpenChange={say('open')} {...p} /></div> }
w.links = [{ value: 'en', href: '#en' }, { value: 'de', href: '#de', label: 'Deitsch' }]
export const Looks = () => <div className="relative p-5"><div className="absolute left-0 top-10 size-72 rounded-full bg-[#ff9f0a]" /><div className="relative grid grid-cols-1 gap-4">
 {(['hybrid','liquid','frosted'] as const).map((s, i) => <div key={s} className="flex flex-wrap items-center gap-2">{(['name','code','icon'] as const).map((d) => <GlassLanguageSwitcher key={d} display={d} surface={s} size={(['sm','md','lg'] as const)[i]} languages={['pt-BR','pt-PT','de']} />)}<GlassLanguageSwitcher disabled value="de" languages={['de']} icon={<b>*</b>} /></div>)}
 <GlassPanel className="flex flex-wrap items-center gap-2 p-3">{(['name','code','icon'] as const).map((d) => <GlassLanguageSwitcher key={d} variant="plain" display={d} value="ka" languages={['ka','en']} />)}</GlassPanel><GlassLanguageSwitcher defaultOpen languages={['pt-BR','pt-PT','de','ka','ar','ja']} defaultValue="ja" className="w-60 rounded-xl" /></div><div className="h-96" /></div>
