import { GlassAccordion, GlassAccordionClose, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionNext, GlassAccordionPrevious, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
const Q = { q: ['How long does delivery take?', 'Can I change my order after I have paid?', 'What happens if nobody is at home when it arrives?'], long: ['Kahramanmaraşlılaştıramadıklarımızdanmışsınızcasına', 'Can https://example.com/a/very/long/address/that/never/ends/anywhere/at/all be a word?', 'შეიძლება თუ არა შეკვეთის შეცვლა გადახდის შემდეგ და რამდენ ხანში?'], short: ['Salah', 'Zakat', 'Sawm'] } as any
export default function Faq() {
  const p = new URLSearchParams(location.search), list = Q[p.get('q') ?? 'q'], beside = p.get('beside'), w = p.get('w')
  return <main style={p.get("bg") ? { background: "repeating-linear-gradient(90deg,#e11d48 0 24px,#fde68a 24px 48px,#0ea5e9 48px 72px)" } : undefined} className="min-h-dvh bg-white p-4 text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><h1 className="mb-4 text-2xl font-semibold">Questions</h1><div data-col style={{ width: w ? +w : undefined }}>
    <GlassAccordion tempo={(p.get('t') as any) ?? undefined} defaultValue={p.get('open') ? [list[1]] : []} className={beside ? 'flex items-center gap-4' : ''}>
      {beside && <div className="flex flex-col gap-5"><GlassAccordionPrevious /><GlassAccordionNext /></div>}
      <GlassAccordionList>{list.map((n: string) => <GlassAccordionItem key={n} value={n}><GlassAccordionTrigger>{n}</GlassAccordionTrigger><GlassAccordionContent>Three days in the city, five elsewhere. We write to you when it leaves.</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList>
      {beside && <GlassAccordionClose className="absolute end-0 top-0" />}
    </GlassAccordion></div></main>
}
