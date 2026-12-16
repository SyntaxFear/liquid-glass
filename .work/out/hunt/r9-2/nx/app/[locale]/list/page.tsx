import { Suspense } from 'react'
import { List } from '@/components/list'
import { setRequestLocale } from 'next-intl/server'
export default async function Page({ params }: any) { setRequestLocale((await params).locale); return <main id="main" className="p-6"><h1>list</h1><Suspense><List /></Suspense></main> }
