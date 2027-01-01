'use client'
import { useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
const mk = (how: string) => () => { const [v, set] = useState('ab cd\nef'); const [log, add] = useState(0); return <main className="p-4"><GlassCodeEditor lang="ts" aria-label="Code" {...(how === 'own' ? { defaultValue: 'ab cd\nef' } : { value: v })} onValueChange={(t: string) => { add((n) => n + 1); if (how === 'refuse') return; if (how === 'late') return void setTimeout(() => set(t), 80); if (how === 'upper') return set(t.toUpperCase()); if (how === 'nine') return set(t.slice(0, 12)); set(t) }} /><output>{log}</output></main> }
export const Own = mk('own'), Held = mk('held'), Refuse = mk('refuse'), Upper = mk('upper'), Nine = mk('nine'), Late = mk('late')
