import { useEffect, useState } from 'react'
import { GlassWorldClock, type GlassWorldClockCity } from '@/components/liquid-glass/glass-world-clock'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Spots, InDialog, InSheet, Corner } from './kit'
const NAMES: Record<string, string[]> = { de: ['Hauptverwaltung Frankfurt', 'Sankt Petersburg', 'Vereinigte Arabische Emirate'], ka: ['ლოს-ანჯელესი', 'სანქტ-პეტერბურგი', 'გაერთიანებული საამიროები'], ar: ['نيويورك', 'سانت بطرسبرغ', 'الإمارات العربية المتحدة'] }
const L = () => document.documentElement.lang
const Clock = ({ cls }: { cls: string }) => {
  const n = NAMES[L()]
  const [c, set] = useState<GlassWorldClockCity[]>([{ timeZone: 'America/New_York', name: n[0] }, { timeZone: 'Europe/Moscow', name: n[1] }, { timeZone: 'Asia/Kolkata', name: n[2] }, { timeZone: 'America/Los_Angeles' }])
  return <GlassWorldClock className={cls} cities={c} onRemove={(x) => set((a) => a.filter((y) => y !== x))} removeLabel={L() === 'de' ? 'Aus der Liste entfernen' : 'წაშლა'} sameLabel={L() === 'de' ? 'dieselbe Uhrzeit' : 'იგივე დრო'} />
}
const mk = (cls: string, id: string) => <Clock key={id} cls={cls} />
export const Sp = () => <Spots make={mk} />
export const Dl = () => <InDialog make={mk} />
export const Sh = () => <InSheet make={mk} />
export const Co = () => <Corner make={mk} />
