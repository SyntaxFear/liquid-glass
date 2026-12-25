# GlassTableOfContents

> Uzun bir sayfanın başlıkları metnin yanında; mavi bir çubuk görünen başlıkların hepsini kaplar. Telefonda ise nerede olduğunu söyleyen ve listeye açılan, yüzen bir cam haptır.

```tsx
'use client'

import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const PARTS = [
  { title: 'Getting there', text: ['The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.', 'By car it is five hours, six with the stop for bread in Surami, which nobody has ever managed to skip.'] },
  { title: 'Where to sleep', text: ['Two parts of town, and they have little to do with each other. Choose by the hour you get up.'] },
  { title: 'In the old town', level: 3, text: ['Wooden balconies, cats, a bakery under every second window. It is quiet by eleven and awake by six.', 'Ask for a room at the back. The front ones look at the square, and the square looks back.'] },
  { title: 'By the sea', level: 3, text: ['New towers with lifts and a view to Turkey. The beach is stones, so bring shoes you can swim in.'] },
  { title: 'What to eat', text: ['A boat of bread with an egg in it, once. After that, fish: the market behind the port fries what you buy for a few coins.', 'The sour plum sauce goes with everything, coffee aside.'] },
  { title: 'When it rains', text: ['It will. The botanical garden is better in the rain, the cable car is not, and the museum of stones is warm.'] },
]

// Scroll the text: the blue bar slides along the list and stretches over every heading in view. Press a
// heading to go there; the focus goes with you, so Tab carries on from that part of the text.
// The headings are found: `from` says where the text is. On a phone the same list is a pill that floats
// over the text, says which part you are in, and opens into the list.
export default function Demo() {
  // A page, with the pill over its text
  return (
    <>
      <div className={`h-96 w-full max-w-2xl overflow-y-auto rounded-[20px] border border-black/10 bg-white px-7 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`}>
        <div className="flex gap-8">
          <div className="min-w-0 flex-1">
            <GlassTableOfContents from="#batumi" variant="pill" hash={false} className="sm:hidden" />
            <article id="batumi" className="pt-2 pb-10 sm:pt-6 text-[15px] leading-6 text-pretty text-neutral-700 dark:text-neutral-300">
              {PARTS.map(({ title, level = 2, text }) => {
                const Heading = level === 2 ? 'h2' : 'h3'
                return (
                  <section key={title} className="mb-6">
                    <Heading className={`scroll-mt-16 font-semibold text-neutral-900 sm:scroll-mt-6 dark:text-white ${level === 2 ? 'text-xl leading-7' : 'text-[17px] leading-6'}`}>
                      {title}
                    </Heading>
                    {text.map((line) => (
                      <p key={line} className="mt-2">
                        {line}
                      </p>
                    ))}
                  </section>
                )
              })}
            </article>
          </div>
          <GlassTableOfContents from="#batumi" hash={false} className="w-44 max-sm:hidden" />
        </div>
      </div>
      <GlassScrollBar />
    </>
  )
}
```

**Şunun için**

- İnsanların içinde bir şey aradığı uzun bir metin: belgeler, bir rehber, şartlar, bir tarif.
- Bir ekrandan daha aralıklı, üç ya da daha çok başlık.

**Şunun için değil**

- Sayfalar arasında gezmek: Breadcrumb, Sidebar ya da Navigation Menu kullan.
- Aynı anda yalnızca biri gösterilen bölümler: Tabs ya da Accordion kullan.
- Sırayla yapılan adımlar: Stepper kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/table-of-contents.json
```

> Liste, okumanın izlenmesi ve başlığa gidiş kitin kendisinindir. Hap ise Popover'dır; bu yüzden Table of Contents `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'

<div className="flex gap-12">
  <div className="min-w-0 flex-1">
    {/* On a phone: a pill that floats over the text. */}
    <GlassTableOfContents variant="pill" className="lg:hidden" />
    <article>
      {/* The jump stops this far under the top: clear of a header, or of the pill. */}
      <h2 className="scroll-mt-20">Getting there</h2>
      …
    </article>
  </div>
  {/* On a wide screen: the list beside it. */}
  <GlassTableOfContents className="top-24 w-56 max-lg:hidden" />
</div>
```

`article` içindeki h2 ve h3'ler tarayıcıda bulunur, `id`'si olmayana verilir ve değiştikçe izlenir. Başlığın içinde `aria-hidden` olan (kendine giden bağlantının `#` işareti) listeye girmez. `from` bakılacak başka bir yer, `levels` başka başlıklardır. Liste sunucunun gönderdiği sayfada olsun istersen başlıkları kendin ver: `items={[{ id: 'sea', label: 'By the sea', level: 3 }]}`.

Basınca oraya yumuşakça gider, başlığın `scroll-margin-top` değerinin söylediği yerde durur, başlığı adrese yazar ve odağı ona taşır. Okunmakta olan başlık mavidir. Sayfanın sonuna doğru, son başlıklar artık tepeye ulaşamazken bile sıraları gelir. Sayfayı olduğu gibi, kendi kutusunda kayan bir metni de izler.

## Örnekler

### Telefonda

```tsx
'use client'

import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const STEPS = [
  { title: 'The dough', text: 'Flour, water, salt and a spoon of yoghurt. Knead it for ten minutes, until it stops arguing, and leave it under a cloth for an hour.', tone: 'bg-amber-200 dark:bg-amber-900' },
  { title: 'The filling', text: 'Beef and pork, an onion chopped finer than you think, caraway, black pepper. Then water, a little at a time: that is where the soup comes from.', tone: 'bg-rose-200 dark:bg-rose-900' },
  { title: 'Folding', text: 'A thin round, a spoon in the middle, and pleats all the way round. Nineteen is the number people quote. Eleven hold just as well.', tone: 'bg-sky-200 dark:bg-sky-900' },
  { title: 'Boiling', text: 'Eight at a time in a wide pot, stirred once so that none settles. They come up, and four minutes later they are ready.', tone: 'bg-teal-200 dark:bg-teal-900' },
  { title: 'Eating', text: 'With your hands, upside down, by the knot. Bite a corner, drink the soup, then the rest. The knot stays on the plate: it is how you count.', tone: 'bg-violet-200 dark:bg-violet-900' },
]

// The pill floats over a recipe on a phone. Scroll: it says which step you are at, and the ring fills as
// you read. Press it and it opens into the list; press a step and the page goes there, stopping
// clear of the pill (`scroll-mt-20` on the headings).
export default function Demo() {
  // A page, with the pill over its text
  return (
    <>
      <div className={`h-[30rem] w-full max-w-sm overflow-y-auto rounded-[20px] border border-black/10 bg-white px-5 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`}>
        <GlassTableOfContents from="#khinkali" variant="pill" label="Steps" hash={false} />
        <article id="khinkali" className="pt-2 pb-16 text-[15px] leading-6 text-pretty text-neutral-700 dark:text-neutral-300">
          {STEPS.map(({ title, text, tone }) => (
            <section key={title} className="mb-8">
              <h2 className="scroll-mt-20 text-xl leading-7 font-semibold text-neutral-900 dark:text-white">{title}</h2>
              <div aria-hidden className={`mt-3 h-28 rounded-2xl ${tone}`} />
              <p className="mt-3">{text}</p>
            </section>
          ))}
        </article>
      </div>
      <GlassScrollBar />
    </>
  )
}
```

Hap, başlık ne olursa olsun genişliğini korur; sayfa kayarken sakindir. Halka metin okundukça dolar (`progress`).

### Yerinden uzun

```tsx
'use client'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const DAYS = ['Tbilisi', 'Mtskheta', 'Gori', 'Kutaisi', 'Mestia', 'Ushguli', 'Zugdidi', 'Batumi', 'Akhaltsikhe', 'Vardzia', 'Borjomi', 'Telavi']
const HOURS = ['Morning', 'Evening']
const chapters = DAYS.flatMap((town, day) => [
  { id: `day-${day + 1}`, label: `Day ${day + 1}, ${town}`, level: 2 },
  ...HOURS.map((hour) => ({ id: `day-${day + 1}-${hour.toLowerCase()}`, label: hour, level: 3 })),
])

// A list longer than its place (`max-h-*`) scrolls by itself and keeps the part you are reading in
// sight. Here the headings are given (`items`), so they are in the page a server sends, and the ring
// beside the name says how much of the page is behind you (`progress`).
export default function Demo() {
  return (
    <GlassPanel className="h-96 w-full max-w-2xl overflow-clip">
      <div className={`flex h-full gap-6 overflow-y-auto px-5 sm:gap-8 sm:px-7 ${NO_BARS}`}>
        <article id="itinerary" className="min-w-0 flex-1 pt-6 pb-10">
          {chapters.map(({ id, label, level }, i) => {
            const Heading = level === 2 ? 'h2' : 'h3'
            return (
              <section key={id} className="mb-6">
                <Heading id={id} className={`scroll-mt-6 text-pretty ${level === 2 ? 'text-lg leading-6 font-semibold' : 'text-[15px] leading-5 font-medium'}`}>
                  {label}
                </Heading>
                {/* (Lines in place of the words.) */}
                <div aria-hidden className="mt-3 space-y-2.5">
                  {[100, 92, 97, 60].slice(0, 2 + (i % 3)).map((width, line) => (
                    <span key={line} className="block h-2 rounded-full bg-current/10" style={{ width: `${width}%` }} />
                  ))}
                </div>
              </section>
            )
          })}
        </article>
        <GlassTableOfContents items={chapters} from="#itinerary" label="The trip" progress size="sm" hash={false} className="max-h-[21rem] w-36 sm:w-44" />
      </div>
      <GlassScrollBar />
    </GlassPanel>
  )
}
```

Bu örnek ayrıca şunları kullanır: Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

`max-h-*` verilince uzun bir liste kendi içinde kayar ve okunmakta olan başlık hep görünür.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `from` | `string \| RefObject<HTMLElement>` | `'article'` | Metnin yeri: bir CSS seçicisi ya da ref. Başlıklar orada bulunur, `progress` ona göre gider. |
| `levels` | `number[]` | `[2, 3]` | Hangi başlıkların bulunduğu. Dizi render'lar arasında aynı kalsın. |
| `items` | `{ id: string; label: string; level?: number }[]` | — | Bulunmaları yerine, sırayla başlıklar. `level` bir h2 için 2'dir; daha derin olan, öncekinin altında durur. |
| `variant` | `'rail' \| 'pill'` | `'rail'` | Metnin yanında bir liste ya da listeye açılan, yüzen tek bir cam hap. |
| `label` | `string` | `'On this page'` | Adı: listenin üstünde ve ekran okuyucu için. |
| `progress` | `boolean` | — | Metin okundukça dolan bir halka. Varsayılan: hapta var. |
| `hash` | `boolean` | `true` | Gittiğin başlığı, bir bağlantı gibi adrese yazar. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Listenin yazısı (13, 14 ya da 15 px) ve hapın yüksekliği: 32, 40 ya da 48 px. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hapın hangi cam olduğu; listesi hep buzludur. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `className` | `string` | — | Yerinin üzerinde: `sticky` durur, yani `top-24` tepeden ne kadar uzakta kaldığıdır; genişliği (hapınki `w-64`); ya da `fixed`, `static`. `max-h-*` ile uzun bir liste kayar. |

## Erişilebilirlik

- Başlıklar kadar derin, iç içe listeli bir `nav`; her biri gerçek bir bağlantıdır, yeni sekmede açılabilir ya da kopyalanabilir. Okunmakta olan `aria-current="location"` taşır.
- Gidişten sonra odak başlıktadır: ekran okuyucu oradan okumaya, Tab oradan ilerlemeye devam eder.
- Hap adını ve başlığı söyler; odak okunmakta olan başlıkta olacak şekilde listeyi bir iletişim kutusunda açar. Escape onu kapatır ve odağı geri koyar.
- Hareketi azalt açıksa sayfa ve çubuk anında oradadır; WebGL2 yoksa hap düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/table-of-contents
