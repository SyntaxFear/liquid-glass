import { Suspense } from 'react'
import { read } from './actions'
import { Profile } from '@/components/profile'
import { connection } from 'next/server'
async function Mine() { await connection(); return <Profile user={await read()} /> }
import { setRequestLocale } from 'next-intl/server'
export default async function Page({ params }: any) { setRequestLocale((await params).locale); return <main id="main" className="p-6"><h1>form</h1><Suspense fallback="…"><Mine /></Suspense></main> }
