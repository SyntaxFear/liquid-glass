import { useState } from 'react'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { Spots, InDialog, InSheet, Corner } from './kit'
const T: any = { de: [{ name: 'Maximiliane Oberhofer-Schwarzenberg', email: 'maximiliane.oberhofer-schwarzenberg@rechtsschutzversicherung.example', status: 'away', statusLabel: 'Abwesend' }, 'Benachrichtigungseinstellungen', 'Abmelden'], ka: [{ name: 'ანასტასია ერისთავი-ჯავახიშვილი', email: 'anastasia@example.ge', status: 'online', statusLabel: 'ხაზზეა' }, 'შეტყობინებების პარამეტრები', 'გასვლა'], ar: [{ name: 'ليلى الأنصاري', email: 'layla@example.com', status: 'busy', statusLabel: 'مشغولة' }, 'إعدادات الإشعارات', 'تسجيل الخروج'] }
const F = ({ cls, id }: { cls: string; id: string }) => { const t = T[document.documentElement.lang] ?? T.de; return <GlassUserMenu details={id !== 'head'} user={t[0]} className={cls} label={`Konto ${id}`}><GlassMenuItem shortcut="Mod+,">{t[1]}<GlassMenuShortcut /></GlassMenuItem><GlassMenuSeparator /><GlassUserMenuAccounts accounts={[{ value: 'a', ...t[0] }, { value: 'b', name: 'Studio' }]} value="a" onValueChange={() => {}} /><GlassMenuSeparator /><GlassMenuItem>{t[2]}</GlassMenuItem></GlassUserMenu> }
const mk = (cls: string, id: string) => <F key={id} cls={cls} id={id} />
export const Sp = () => <Spots make={mk} />
export const Dl = () => <InDialog make={mk} />
export const Sh = () => <InSheet make={mk} />
export const Co = () => <Corner make={mk} />
// Signed in and out, by a server that takes its time; an account that has run out asks for a new sign-in; the picture comes later.
export const Prog = () => {
  const ALL = [{ value: 'a', name: 'Ana', email: 'ana@x.example' }, { value: 'b', name: 'Ben', email: 'ben@x.example' }]
  const [me, setMe] = useState<string | null>('a')
  const [busy, setBusy] = useState(false)
  const [log, setLog] = useState<string[]>([])
  const u = ALL.find((x) => x.value === me) ?? null
  const say = (s: string) => setLog((l) => [...l, s])
  return <main className="h-[1500px] p-4"><header className="sticky top-2 flex justify-end">{u ? <GlassUserMenu user={u} disabled={busy}><GlassUserMenuAccounts accounts={ALL} value={u.value} onValueChange={(v) => { setBusy(true); say('go ' + v); setTimeout(() => { setMe(v); setBusy(false) }, 300) }} /><GlassMenuSeparator /><GlassMenuItem onSelect={async () => { say('out'); await new Promise((r) => setTimeout(r, 200)); setMe(null) }}>Sign out</GlassMenuItem></GlassUserMenu> : <GlassButton onClick={() => setMe('b')}>Sign in</GlassButton>}</header><output>{log.join()}</output></main>
}
