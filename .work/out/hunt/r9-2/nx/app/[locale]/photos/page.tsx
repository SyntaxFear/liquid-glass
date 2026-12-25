import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { Link } from '@/i18n/navigation'
import { setRequestLocale } from 'next-intl/server'
export default async function Page({ params }: any) { setRequestLocale((await params).locale); return <main id="main" className="p-6"><h1>photos</h1><GlassItemGroup>{[1, 2].map((n) => <GlassItem key={n} asChild title={`Photo ${n}`}><Link href={`/photos/${n}`} /></GlassItem>)}</GlassItemGroup></main> }
