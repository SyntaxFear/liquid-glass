import { useEffect, useState } from 'react'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
/** A mail's attachments: the names come first, each file's address when it is asked for. One is refused. */
export const Mail = () => {
  const [files, set] = useState<GlassQuickLookFile[]>([{ name: 'plan.txt', size: 20 }, { name: 'photo.svg', size: 2000 }, { name: 'letter.txt', size: 9 }]), [at, sa] = useState(0)
  const ask = (i: number) => { sa(i); setTimeout(() => set((all) => all.map((f, k) => (k === i ? { ...f, src: i === 1 ? '/nothing-here.svg' : `data:text/plain,Hello ${i}` } : f))), 700) }
  return <main className="p-4"><GlassQuickLook files={files} index={at} onIndexChange={ask}><div className="flex gap-2">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} onClick={() => i === 0 && ask(0)} />)}</div></GlassQuickLook></main>
}
/** Visits by day from a server, by region; the choice changes what is asked. */
export const Visits = () => {
  const [d, set] = useState<{ from: string; to: string; value: number }[]>([]), [n, sn] = useState(0), [act, sa] = useState<string | number | null>(null)
  useEffect(() => { const t = setTimeout(() => set(n % 3 === 2 ? [] : n % 3 === 1 ? [{ from: 'Ads', to: 'Shop', value: 80 }, { from: 'Shop', to: 'Paid', value: 20 }, { from: 'Shop', to: 'Gone', value: 60 }] : [{ from: 'Ads', to: 'Shop', value: 40 }, { from: 'Mail', to: 'Shop', value: 25.5 }, { from: 'Shop', to: 'Paid', value: 30 }, { from: 'Shop', to: 'Gone', value: 35.5 }]), 400); return () => clearTimeout(t) }, [n])
  return <main className="p-4"><GlassButton onClick={() => sn(n + 1)}>Next day</GlassButton><p data-a="">{String(act)}</p><GlassSankeyChart aria-label="Visits" data={d} active={act} onActiveChange={sa} empty="Nobody came" /></main>
}
