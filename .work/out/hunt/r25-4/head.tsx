import { useEffect, useRef, useState } from 'react'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { Spots, InDialog, InSheet, PHOTO } from './kit'
const T: any = { de: ['Datenschutzgrundverordnung', 'Donaudampfschifffahrtsgesellschaft und alles Weitere über die Rechtsschutzversicherung.', 'Übersicht', 'Veröffentlichen'], ka: ['პერსონალურ მონაცემთა დაცვა', 'ყველაფერი, რაც უნდა იცოდეთ ჩვენი პირობების შესახებ.', 'მიმოხილვა', 'გამოქვეყნება'], ar: ['حماية البيانات الشخصية', 'كل ما تحتاج إلى معرفته عن شروطنا.', 'نظرة عامة', 'نشر'] }
const H = ({ cls, sticky = false }: { cls: string; sticky?: boolean }) => { const t = T[document.documentElement.lang] ?? T.de; return <GlassPageHeader sticky={sticky} level={2} className={cls} title={t[0]} description={t[1]} back={sticky ? <GlassPageHeaderBack href="#a">{t[2]}</GlassPageHeaderBack> : undefined} actions={<><GlassSoftButton size="lg" iconOnly aria-label="x"><Glyph name="search" /></GlassSoftButton><GlassSoftButton size="lg" variant="solid">{t[3]}</GlassSoftButton></>}><GlassChipGroup aria-label="c">{t.map((x: string) => <GlassChip key={x}>{x}</GlassChip>).slice(0, 4)}</GlassChipGroup></GlassPageHeader> }
const mk = (cls: string, id: string) => <H key={id} cls={cls} />
export const Sp = () => <Spots make={mk} />
export const Dl = () => <InDialog make={mk} />
export const Sh = () => <InSheet make={mk} />
// A page over a photo, with the bar; a document that is fetched, renamed, archived (gone back), its title changes in the bar; tabs of chips under it.
export const Page = () => <main className="mx-auto max-w-3xl px-4" style={{ backgroundImage: PHOTO, backgroundSize: '100% 700px' }}><H cls="" sticky />{Array.from({ length: 20 }, (_, i) => <p key={i} className="h-24">Paragraph {i}</p>)}</main>
export const Prog = () => {
  const [doc, setDoc] = useState<{ t: string; saved: string } | null>(null)
  const [edit, setEdit] = useState(false)
  useEffect(() => { const id = setTimeout(() => setDoc({ t: 'Quarterly plan', saved: 'yesterday' }), 600); return () => clearTimeout(id) }, [])
  return <main className="mx-auto max-w-xl px-4"><GlassPageHeader title={!doc ? 'Loading' : edit ? <input aria-label="Name" className="w-full bg-transparent" value={doc.t} onChange={(e) => setDoc({ ...doc, t: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && setEdit(false)} autoFocus /> : doc.t} description={doc && `Saved ${doc.saved}`} back={<GlassPageHeaderBack href="#x">Files</GlassPageHeaderBack>} actions={<GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg" iconOnly aria-label="More"><Glyph name="more" /></GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => setEdit(true)}>Rename</GlassMenuItem><GlassMenuItem onSelect={() => setDoc({ ...doc!, saved: 'just now' })}>Save</GlassMenuItem></GlassMenuContent></GlassMenu>} />{Array.from({ length: 30 }, (_, i) => <p key={i} className="h-20">Line {i} <a href="#q">link {i}</a></p>)}</main>
}
