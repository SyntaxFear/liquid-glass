import { GlassFooter } from '@/components/liquid-glass/glass-footer'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const L = (p: any) => <GlassLanguageSwitcher languages={['id', 'en', 'pt-BR', 'pt-PT']} defaultValue={p.v ?? 'pt-BR'} {...p} />
const Row = (p: any) => <>
  <div data-w="block"><L {...p} /></div>
  <div data-w="flex" className="flex"><L {...p} /><span>x</span></div>
  <div data-w="fit" className="w-fit"><L {...p} /></div>
  <div data-w="inline" className="inline-block"><L {...p} /></div>
  <table data-w="table"><tbody><tr><td><L {...p} /></td><td>Word</td></tr></tbody></table>
  <div data-w="grid" className="grid grid-cols-[auto_1fr]"><L {...p} /><span>x</span></div>
  <div data-w="end" className="flex justify-end"><div><L {...p} /></div></div>
  <div data-w="abs" className="relative h-14"><div className="absolute end-0"><L {...p} /></div></div>
  <GlassPanel data-w="panel" className="w-fit p-3"><L {...p} /></GlassPanel>
  <div data-w="own"><L {...p} className="w-72" /></div>
  <div data-w="full"><L {...p} className="w-full" /></div>
  <div data-w="narrow" className="w-24"><L {...p} /></div>
  <div data-w="nar-flex" className="flex w-40 gap-2"><span className="shrink-0">Word</span><L {...p} /></div>
</>
export const Glass = () => <Row />
export const Plain = () => <Row variant="plain" />
export const Icon = () => <Row display="icon" />
export const IconPlain = () => <Row display="icon" variant="plain" size="lg" />
export const Bar = () => <><GlassNavbar><span className="flex-1">Shop</span><div data-w="bar"><L variant="plain" /></div></GlassNavbar></>
