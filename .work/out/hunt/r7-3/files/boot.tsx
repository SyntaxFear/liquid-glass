import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
const demos = import.meta.glob<{ default: React.ComponentType }>('./demos/*.tsx')
const q = new URLSearchParams(location.search), ids = (q.get('d') ?? '').split(',')
Promise.all(ids.map((d) => demos[`./demos/${d}.tsx`]())).then((m) => createRoot(document.getElementById('root')!, { onUncaughtError: (e) => console.error('UNCAUGHT', e) }).render(<StrictMode>
  <main style={{ display: 'grid', gridTemplateColumns: q.get('cols') === '1' ? '1fr' : '1fr 1fr', gap: 12, padding: 12, textAlign: 'start' }}>{m.map(({ default: D }, i) => <section key={i} data-stage={ids[i]} style={{ position: 'relative', minWidth: 0, minHeight: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 16px' }}><D /></section>)}</main></StrictMode>))
