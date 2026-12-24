import type { ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import './app.css'
const demos = import.meta.glob<{ default: ComponentType }>('@demos/*.tsx', { eager: true })
const q = new URLSearchParams(location.search)
document.documentElement.dataset.theme = q.get('theme') ?? 'dark'
const Demo = Object.entries(demos).find(([path]) => path.endsWith(`/${q.get('d')}.tsx`))![1].default
createRoot(document.getElementById('root')!).render(<div className="flex min-h-dvh items-center justify-center"><Demo /></div>)
