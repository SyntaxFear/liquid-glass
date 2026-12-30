import { useState } from 'react'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const log = (...a: any[]) => ((window as any).log ??= []).push(a)
export const Font = () => {
  const [v, setV] = useState<string | null>('Lora'), [here, setHere] = useState(true), [fonts, setFonts] = useState<any[]>([{ family: 'Inter', category: 'Sans' }, { family: 'Lora', category: 'Serif' }])
  ;(window as any).S = { setV, setHere, setFonts }
  return <main className="p-6"><p id="v">{String(v)}</p>{here && <form onSubmit={(e) => { e.preventDefault(); log('form', ...new FormData(e.currentTarget).entries()) }}>
    <GlassFontPicker name="a" aria-label="Head" className="w-60" fonts={fonts} loadFont={(f) => { log('load', f) }} value={v} onValueChange={(x) => { log('a', x); setV(x) }} />
    <GlassFontPicker name="b" aria-label="Body" className="mt-3 w-60" fonts={fonts} defaultValue="Inter" onValueChange={(x) => log('b', x)} /><button>send</button></form>}</main>
}
export const Work = () => {
  const [v, setV] = useState('a'), [here, setHere] = useState(true), [ws, setWs] = useState<any[]>([{ value: 'a', name: 'Acme' }, { value: 'b', name: 'Beta' }, { value: 'c', name: 'Cova' }])
  ;(window as any).S = { setV, setHere, setWs }
  return <main className="p-6">{here && <><GlassWorkspaceSwitcher workspaces={ws} label="Held" value={v} onValueChange={(x) => { log('held', x); return new Promise<void>((r) => setTimeout(() => { setV(x); r() }, x === 'b' ? 900 : 200)) }} />
    <GlassWorkspaceSwitcher workspaces={ws} label="Free" onValueChange={(x) => { log('free', x); return new Promise<void>((r, j) => setTimeout(x === 'c' ? j : r, x === 'b' ? 900 : 200)).catch((e) => { throw e }) }} onAdd={() => log('add')} /></>}
    <GlassSheet><GlassSheetTrigger asChild><GlassButton>Sheet</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><GlassWorkspaceSwitcher workspaces={ws} label="Sheet" /><GlassFontPicker aria-label="SheetFont" className="w-60" /></GlassSheetContent></GlassSheet></main>
}
