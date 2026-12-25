import type { Locale } from '../i18n'
import { LANDING } from './copy'
import { Heading, Later, page } from './parts'
import { section } from './sections'

// The two places where a visitor does something of their own. What they are made of comes as they come near.

const make = () => import('./make').then((m) => m.Make)
const order = () => import('./order').then((m) => m.Order)

export function Making({ locale }: { locale: Locale }) {
  const t = LANDING[locale].make
  return (
    <section id="make" className={section}>
      <Heading title={t.title} text={t.lead} />
      <Later load={make} props={{ locale }} className={`${page} mt-12 min-h-[1080px] sm:mt-16 lg:min-h-[740px]`} />
    </section>
  )
}

export function Ordering({ locale }: { locale: Locale }) {
  const t = LANDING[locale].order
  return (
    <section id="order" className={section}>
      <Heading title={t.title} text={t.lead} />
      <Later load={order} props={{ locale }} className={`${page} mt-12 min-h-[1150px] sm:mt-16 lg:min-h-[520px]`} />
    </section>
  )
}
