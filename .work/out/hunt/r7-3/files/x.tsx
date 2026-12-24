import { createRoot } from 'react-dom/client'
import css from './css/ref.css?inline'
import './css/ref.css'
import A from './demos/glass-button-tinted'
import B from './demos/glass-select-basic'
import C from './demos/checkbox'
import D from './demos/glass-dialog-basic'
import E from './demos/glass-alert-basic'
import F from './demos/glass-chip-basic'
const Page = ({ of }: { of: string }) => <section data-of={of} style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, padding: 16, alignItems: 'center' }}><A /><B /><C /><D /><E /><F /></section>
if (location.search.includes('shadow')) {
  const root = document.getElementById('s')!.attachShadow({ mode: 'open' }), sheet = new CSSStyleSheet()
  sheet.replaceSync(css.replace(/:root/g, ':host')); root.adoptedStyleSheets = [sheet]
  const box = root.appendChild(document.createElement('div')); createRoot(box).render(<Page of="shadow" />)
} else { createRoot(document.getElementById('a')!).render(<Page of="a" />); createRoot(document.getElementById('b')!).render(<Page of="b" />) }
