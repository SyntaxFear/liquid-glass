import { useState } from 'react'
import { PARTS } from './parts'
export function Edge() { const [s, use] = useState('equalizer'); (window as any).use = use; return <main className="p-10"><div key={s} id="x" className="max-w-3xl">{PARTS[s]}</div></main> }
