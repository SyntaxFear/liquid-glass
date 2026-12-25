import { setRequestLocale } from 'next-intl/server'
export const generateStaticParams = () => [{ id: '1' }, { id: '2' }]
export default async function Page({ params }: any) { setRequestLocale((await params).locale); return <main id="main"><h1>photo {(await params).id}</h1></main> }
