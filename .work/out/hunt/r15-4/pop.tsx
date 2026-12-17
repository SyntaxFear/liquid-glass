// @ts-nocheck
import * as React from 'react'
import { R } from './all'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
const X = (k, p = {}) => { const Y = R[k]; return <Y {...p} /> }
export function Pop() { const k = new URLSearchParams(location.search).get('at'); return <main className="min-h-screen bg-white p-6 text-neutral-900 dark:bg-neutral-950 dark:text-white"><div className="mx-auto flex w-[30rem] flex-col"><GlassMessage from="me"><div className="flex flex-col gap-3 pb-1">{X(k)}</div></GlassMessage></div></main> }
