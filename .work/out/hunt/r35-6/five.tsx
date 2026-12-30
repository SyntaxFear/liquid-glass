import { useState } from 'react'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
const q = new URLSearchParams(typeof location === 'undefined' ? '' : location.search)
const DATA = { items: [{ sku: 'LAMP', deep: { a: 1, b: { c: 2 } } }, { sku: 'RUG', deep: { a: 1 } }], lamp: { x: { y: 1 }, z: [1, 2] }, other: 5 }
export const Json = () => <main className="p-4"><GlassJsonViewer title="o" search="Find" data={DATA} className="w-96" /></main>
export const JsonOwn = () => { const [e, set] = useState<string[]>(['/items']); return <main className="p-4"><GlassJsonViewer title="o" search="Find" data={DATA} expanded={e} onExpandedChange={set} className="w-96" /><output>{e.join()}</output></main> }
export const Cookie = () => <GlassCookieConsent align={(q.get('al') as any) ?? 'start'} className={q.get('c')?.replaceAll('+', ' ') ?? ''} categories={[{ id: 'n', label: 'Necessary', required: true }, { id: 's', label: 'Statistics' }]} />
export const Classes = () => <i className="w-80 w-full sm:w-96 w-[30rem] max-w-sm w-fit max-w-none sm:max-w-lg" />
