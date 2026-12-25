# GlassBanner

> Sayfanın başında ya da dibinde, boydan boya, herkes için tek satır: sayfanın altından geçtiği buzlu camdan bir şerit. Kendi yerini alır, kapanınca geri verir.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const trains = [
  { to: 'Batumi', at: '23:55', colour: '#0a5fd6' },
  { to: 'Zugdidi', at: '21:40', colour: '#0f766e' },
  { to: 'Poti', at: '22:10', colour: '#b45309' },
  { to: 'Ozurgeti', at: '20:15', colour: '#15803d' },
  { to: 'Kutaisi', at: '19:30', colour: '#be123c' },
  { to: 'Gori', at: '18:05', colour: '#7e22ce' },
]

// A page in a window: scroll it, and it goes by under the banner, which is glass from side to side.
// Close the banner and it slides out over the edge while the page moves up into its place.
export default function Demo() {
  const [open, setOpen] = useState(true)
  return (
    // A page
    <div className="w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-96 overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The page">
        <GlassBanner open={open} onOpenChange={setOpen} dismissible action={<GlassBannerAction>Timetable</GlassBannerAction>}>
          Night trains are back
        </GlassBanner>
        <div className="px-5 pt-5 pb-8">
          <h3 className="text-[22px] leading-7 font-semibold">Tonight from Tbilisi</h3>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Six trains, all with places to lie down.</p>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {trains.map(({ to, at, colour }) => (
              <li key={to} className="flex h-32 flex-col justify-between rounded-2xl p-4 text-white" style={{ background: colour }}>
                <span className="text-[17px] leading-6 font-semibold">{to}</span>
                <span className="text-[28px] leading-8 font-semibold tabular-nums">{at}</span>
              </li>
            ))}
          </ul>
          {!open && (
            <GlassButton size="sm" className="mt-5" onClick={() => setOpen(true)}>
              Show the banner again
            </GlassButton>
          )}
        </div>
      </div>
      <GlassScrollBar />
    </div>
  )
}
```

**Şunun için**

- Burada olan herkes için bir haber: bir yenilik, bir kesinti, değişen saatler.
- Bütün hesabın durumu: biten bir deneme süresi, zamanı gelen bir ödeme.

**Şunun için değil**

- Sayfanın tek bir bölümüyle ilgili bir şey: orada Alert kullan.
- Kendiliğinden gidebilecek bir haber: Toast kullan.
- Aynı anda birden fazla banner: tek birine `messages` ver.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/banner.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button ve Dropdown Menu.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json https://liquidglasskit.vercel.app/r/dropdown-menu.json
```

## Kullanım

```tsx
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

// First in the page, before the header:
<GlassBanner
  action={<GlassBannerAction asChild><a href="/routes">See the timetable</a></GlassBannerAction>}
  dismissible
  storageKey="night-trains"
>
  Night trains to Batumi are back.
</GlassBanner>

// One flat colour, for what has to be seen at once:
<GlassBanner tone="red">Tickets cannot be bought right now.</GlassBanner>
```

Onu sayfanın başına koy (`side="bottom"` ile sonuna): sayfada kendi 44 px'lik yerini kaplar, bu yüzden arkasında hiçbir şey gizlenmez ve sayfa kayarken pencerenin kenarında kalır. `storageKey` ile bir kez kapatıldı mı o tarayıcıda kapalı kalır; sunucudan gelen sayfa onu ilk çizimden önce gizler, böylece hiçbir şey zıplamaz. Yeni habere yeni bir anahtar ver.

## Örnekler

### Sırayla gelen mesajlar

```tsx
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

const messages = [
  { text: 'Free changes until May', action: <GlassBannerAction>How it works</GlassBannerAction> },
  { text: 'Bicycles travel on every train', action: <GlassBannerAction>Book a place</GlassBannerAction> },
  { text: 'The office in Kutaisi is closed on Sunday' },
]

// Three messages that take turns every six seconds. Rest the pointer on them and they wait; the
// button at the start stops them for good. With Tab every button can be reached, and the message it
// belongs to comes forward.
export default function Demo() {
  return (
    // A page
    <div className="flex h-72 w-full max-w-xl flex-col overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
      <GlassBanner messages={messages} dismissible />
      <div aria-hidden className="grid flex-1 grid-cols-3 gap-3 p-5">
        {['#0a84ff', '#ff9f0a', '#30d158'].map((colour) => (
          <span key={colour} className="rounded-2xl" style={{ background: colour }} />
        ))}
      </div>
    </div>
  )
}
```

Her mesaj altı saniye kalır, sonra sıradaki, Button'da değişen bir etiket gibi bulanıklığın içinden belirir. İşaretçi ya da odak üstlerindeyken beklerler; baştaki buton onları durdurur. Şerit en yükseği kadar yüksektir, bu yüzden sıra değişince sayfa hiç oynamaz.

### Tek düz renk

```tsx
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

// With a `tone` it is one flat colour, for what has to be seen at once. At most one of these stands
// on a page; the last one here is at the foot of it.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-3 overflow-hidden rounded-[20px]">
      <GlassBanner tone="red" sticky={false} action={<GlassBannerAction>Status</GlassBannerAction>}>
        Tickets cannot be bought right now
      </GlassBanner>
      <GlassBanner tone="orange" sticky={false} dismissible>
        Trains to Borjomi run an hour late today
      </GlassBanner>
      <GlassBanner tone="green" sticky={false} dismissible>
        Payments work again. Thank you for waiting.
      </GlassBanner>
      <GlassBanner tone="blue" sticky={false} dismissible action={<GlassBannerAction>Choose a plan</GlassBannerAction>}>
        Your trial ends on Friday
      </GlassBanner>
      <GlassBanner tone="neutral" side="bottom" sticky={false} action={<GlassBannerAction>Reload</GlassBannerAction>}>
        A new version is ready
      </GlassBanner>
    </div>
  )
}
```

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Ne söylediği: tek satır. |
| `action` | `ReactNode` | — | Bunun için ne yapılabileceği: tek bir `GlassBannerAction`. |
| `messages` | `{ text, action? }[]` | — | `children` ve `action` yerine, sırayla gelen birkaç mesaj. Liste boşsa banner yoktur. |
| `interval` | `number` | `6000` | Her mesajın ne kadar göründüğü, ms. |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | — | Cam yerine tek düz renk. |
| `side` | `'top' \| 'bottom'` | `'top'` | Durduğu ve dışarı kaydığı kenar. |
| `sticky` | `boolean` | `true` | Sayfa kayarken pencerenin o kenarında kalır. |
| `dismissible` | `boolean` | `false` | Ona kendisini kapatan bir buton ekler. |
| `storageKey` | `string` | — | Kapatıldığını bu tarayıcıda, bu adla hatırlar. Yeni bir ad onu yeniden gösterir; `open` sendeyse, sen kapattığında hatırlanır. |
| `open / defaultOpen` | `boolean` | `true` | Orada olup olmadığı: sen yönetirsin ya da yalnızca başlangıcını verirsin. |
| `onOpenChange` | `(open: boolean) => void` | — | Butonuyla kapatılınca `false` ile çalışır. Altındaki yapışkan bir çubuk (`top-14` alan bir GlassNavbar) `top-14`'ünü burada bırakır. |
| `closeLabel / pauseLabel / playLabel` | `string` | `'Close' / 'Pause' / 'Play'` | Ekran okuyucunun butonları için söyledikleri. Sayfanın dilinde yaz. |
| `surface` | `'frosted' \| 'clear' \| 'liquid' \| 'hybrid'` | `'frosted'` | Hangi cam, Card'daki gibi. Buzlu olan, satırı her sayfanın üstünde okunur tutar. |
| `className` | `string` | — | Kendi başlığının altındaki yeri (`top-14`), katmanı (`z-*`, varsayılan 40). |
| `GlassBannerAction asChild` | `boolean` | `false` | Butonun görünümünü bir `<button>` yerine kendi bağlantına koyar. Diğer her prop butonundur. |

## Erişilebilirlik

- "Announcement" adında bir bölge: sayfanın dilinde bir `aria-label` ver. Sayfa açıkken başlayan bir kesinti için `role="alert"` ekle.
- Sırayla gelen mesajlar bir listedir ve hepsi ekran okuyucu için oradadır; Tab her birinin butonuna ulaşır ve o mesaj öne gelir.
- Yalnızca işaretçiyle değil, bir butonla da durdurulabilirler.
- Hareketi azalt açıksa banner ve mesajları yalnızca solar; WebGL2 yoksa düz, buzlu bir şerittir.

Source: https://liquidglasskit.vercel.app/tr/docs/banner
