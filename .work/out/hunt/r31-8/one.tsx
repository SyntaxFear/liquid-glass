import { useEffect, useRef, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
const cats = [{ id: 'necessary', label: 'Necessary', description: 'Your basket.', required: true }, { id: 'statistics', label: 'Statistics', description: 'Which pages are read.' }]
const Lines = ({ n = 60 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-1.5">Line {i + 1}</p>)}</>
/** A shop's page, its footer with "Cookie settings". */
export const Shop = () => { const { ask, choice } = useCookieConsent(); return <><header className="p-4"><a href="#a">Shop</a></header><main className="p-4"><Lines n={10} /></main><footer className="flex gap-4 p-4"><a href="#b">Terms</a><GlassButton onClick={ask}>Cookie settings</GlassButton><output>{JSON.stringify(choice)}</output></footer><GlassCookieConsent categories={cats} /></> }
/** A reader laid over a long page by hand: the pane itself scrolls. */
export const Reader = () => { const [o, set] = useState(false); return <main className="p-6"><GlassButton onClick={() => set(true)}>Read</GlassButton><Lines n={90} />{o && <div data-pane="" className="fixed inset-0 z-10 overflow-y-auto bg-white p-6 text-black"><button onClick={() => set(false)}>Shut</button><Lines n={90} /><GlassBackToTop /></div>}</main> }
export const Drawer = () => <main className="p-6"><Lines n={90} /><aside data-pane="" className="fixed inset-y-0 end-0 z-10 w-96 overflow-y-auto bg-white p-6 text-black"><Lines n={90} /><GlassBackToTop /></aside></main>
export const Native = () => { const d = useRef<HTMLDialogElement>(null); useEffect(() => { if (!d.current!.open) d.current!.showModal() }, []); return <main className="p-6"><Lines n={90} /><dialog ref={d} data-pane="" className="m-auto h-[600px] w-[500px] overflow-y-auto p-6"><Lines n={90} /><GlassBackToTop /></dialog></main> }
export const Shell = () => <div className="fixed inset-0 flex"><nav className="w-40">Menu</nav><div data-pane="" className="flex-1 overflow-y-auto p-6"><Lines n={90} /><GlassBackToTop /></div></div>
/** A field one comes to by Tab. */
export const Field = () => { const [v, set] = useState<string | null>('pear'); return <div className="flex flex-col gap-6 p-10"><GlassButton>Before</GlassButton><GlassCombobox aria-label="Field" options={['Apple', 'Pear', 'Quince'].map((v) => ({ value: v.toLowerCase(), label: v }))} value={v} onValueChange={set} className="w-64" /><output>{v}</output></div> }
