import { useState } from 'react'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const log = (x: string) => ((window as any).log ??= []).push(x)
export function Font() {
  const [v, set] = useState<string | null>('Georgia')
  return <main className="p-8 flex flex-col gap-10" style={{ minHeight: 900 }}>
    <GlassField id="f1"><GlassFieldLabel>Headings</GlassFieldLabel><GlassFontPicker value={v} onValueChange={(x) => { log('v:' + x); set(x) }} suggested={['Arial']} loadFont={(f) => { log('load:' + f) }} /><GlassFieldHint>Any</GlassFieldHint></GlassField>
    <div id="f2"><GlassFontPicker aria-label="Two" start={null} empty={<GlassSoftButton onClick={() => log('upload')}>Upload a font</GlassSoftButton>} /></div>
    <div id="f3"><GlassFontPicker aria-label="Three" fonts={['Donaudampfschifffahrtsgesellschaftskapitänsmütze Grotesk Condensed', 'Arial']} defaultValue="Donaudampfschifffahrtsgesellschaftskapitänsmütze Grotesk Condensed" className="w-48" /></div>
    <div id="f4"><GlassFontPicker aria-label="Four" fonts={[]} empty={null} /></div>
  </main>
}
export function Short() {
  const [v, set] = useState('mod+shift+k')
  return <main className="p-8 flex flex-col gap-6" style={{ minHeight: 900 }}>
    <GlassField id="s1"><GlassFieldLabel>New note</GlassFieldLabel><GlassShortcutRecorder value={v} onValueChange={(x) => { log('k:' + x); set(x) }} onRecordingChange={(r) => log('rec:' + r)} /><GlassFieldHint>Hint</GlassFieldHint></GlassField>
    <div id="s2" className="flex gap-1"><GlassShortcutRecorder aria-label="A" className="w-48" onRecordingChange={(r) => log('A:' + r)} /><GlassShortcutRecorder aria-label="B" defaultValue="alt+n" className="w-48" onRecordingChange={(r) => log('B:' + r)} onValueChange={(x) => log('B=' + x)} /></div>
    <table><tbody><tr><td id="s3" className="w-60"><GlassShortcutRecorder aria-label="C" placeholder="Tastenkombinationsaufzeichnung starten" className="w-full" /></td></tr></tbody></table>
  </main>
}
export function User() {
  const [a, setA] = useState('a')
  return <main className="p-8 flex flex-col items-start gap-6" style={{ minHeight: 900 }}>
    <div id="u1" className="ml-60 flex gap-1"><GlassUserMenu user={{ name: 'Ana Beridze', status: 'online' }} onOpenChange={(o) => log('1:' + o)}><GlassMenuItem onSelect={() => log('one')}>Settings</GlassMenuItem><GlassMenuItem onSelect={() => log('two')}>Billing</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem asChild><a href="#out">Sign out</a></GlassMenuItem></GlassUserMenu><GlassUserMenu user={null} onOpenChange={(o) => log('2:' + o)} /></div>
    <div id="u2"><GlassUserMenu details user={{ name: '', email: '' }}>{null}{0 as any}</GlassUserMenu></div>
    <div id="u3" className="w-full"><GlassUserMenu details variant="plain" className="w-full" user={{ name: 'Donaudampfschifffahrtsgesellschaftskapitänsmütze', email: 'donaudampfschifffahrtsgesellschaft@example.com' }}><GlassUserMenuAccounts label={<a href="#all">All accounts</a>} value={a} onValueChange={(v) => { log('acc:' + v); setA(v) }} accounts={[{ value: 'a', name: 'Ana' }, { value: 'b' }]} /></GlassUserMenu></div>
  </main>
}
export function Follow() {
  return <main className="p-8" style={{ minHeight: 900 }}>
    <GlassPanel className="p-3"><ul>{['Nino', 'Tom'].map((n) => <li key={n} className="flex items-center gap-3 p-1"><a href="#p" className="flex-1">{n}</a><GlassFollowButton id={n} variant="soft" aria-label={`Follow ${n}`} onPressedChange={(p) => log(n + p)} /></li>)}</ul></GlassPanel>
    <div className="mt-6 flex gap-1"><GlassFollowButton id="G1" aria-label="Follow G1" onPressedChange={(p) => log('G1' + p)} /><GlassFollowButton id="G2" iconOnly aria-label="Follow G2" onPressedChange={(p) => log('G2' + p)} /><GlassFollowButton id="G3" icon={undefined} label="Donaudampfschifffahrt abonnieren" pressedLabel="" undoLabel="Weg" /></div>
  </main>
}
