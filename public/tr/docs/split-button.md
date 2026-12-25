# GlassSplitButton

> Alışılmış eylem ve bir okun ardında onun çeşitleri. İçinden ince bir çizgi geçen tek bir cam gövde; liste onun tamamından şişerek çıkar.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { AlarmClockIcon, BellOffIcon, EyeIcon, SentIcon } from '@hugeicons/core-free-icons'

import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'

const actions = [
  { value: 'now', label: 'Send', icon: <HugeiconsIcon icon={SentIcon} /> },
  { value: 'morning', label: 'Send tomorrow at 9:00', icon: <HugeiconsIcon icon={AlarmClockIcon} /> },
  { value: 'quiet', label: 'Send without a sound', icon: <HugeiconsIcon icon={BellOffIcon} /> },
  { value: 'receipt', label: 'Send and ask for a receipt', icon: <HugeiconsIcon icon={EyeIcon} /> },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** Stands in for your request. */
const send = () => new Promise((done) => setTimeout(done, 1600))

// Press Send: it is busy until the message has gone. Press the chevron, and the other ways of sending
// it come out of the whole button; a press on one of them does that one.
// Behind it, the Press demo's fine grid on the page's own colour, centred on the glass: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[21rem] w-full max-w-xl justify-center pt-16">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassSplitButton size="lg" aria-label="Send" className="self-start" actions={actions} onAction={send} pendingLabel="Sending" menuLabel="Other ways to send" />
    </div>
  )
}
```

**Şunun için**

- İnsanların neredeyse hep istediği bir eylem ve aynısının birkaç çeşidi: gönder, sonra gönder, sessizce gönder.
- Bir kez seçilip sonra tekrar tekrar kullanılan bir yapma biçimi: squash and merge.

**Şunun için değil**

- Birbiriyle ilgisi olmayan eylemler: Button Group kullan.
- Alışılmış bir eylemi olmayan, yalnızca liste açan bir buton: Dropdown Menu kullan.
- Bir kez yapılan ve başarısı butonda görünmesi gereken bir eylem: Action Button kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/split-button.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (menü, tuşları, odak, ARIA) UI SDK'nın Menu ve Toolbar'ından gelir; bu yüzden Split Button `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'

<GlassSplitButton
  aria-label="Send"
  actions={[
    { value: 'now', label: 'Send', icon: <SendIcon /> },
    { value: 'morning', label: 'Send tomorrow at 9:00', icon: <ClockIcon /> },
    { value: 'quiet', label: 'Send without a sound', icon: <BellOffIcon /> },
  ]}
  onAction={(value) => send(message, value)}
  pendingLabel="Sending"
  menuLabel="Other ways to send"
/>
```

`actions` içindeki ilki alışılmış olandır ve butonda durur; ötekiler listededir ve birine basmak onu hemen yapar. `onAction`'dan bir promise döndür, buton sonuçlanana kadar meşgul kalır: ikonun yerini dönen çizgiler, etiketin yerini `pendingLabel` alır ve iki kısım da basış kabul etmez.

## Örnekler

### Hatırlayan bir buton

```tsx
'use client'

import { useState } from 'react'

import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'

const ways = [
  { value: 'merge', label: 'Merge', description: 'Keep all six commits, and add one that joins them.' },
  { value: 'squash', label: 'Squash and merge', description: 'Put the six commits into one.' },
  { value: 'rebase', label: 'Rebase and merge', description: 'Put the six commits on top of main, one by one.' },
]

const wait = () => new Promise((done) => setTimeout(done, 1400))

// With `remember` the list only says what the button does: choose Squash and merge, and the button
// takes its name; nothing is merged until you press it. The glass is tinted here, and so is its list:
// a blue on which the small words of the list still read.
export default function Demo() {
  const [merged, setMerged] = useState('')
  return (
    <div className="flex h-[21rem] w-full max-w-md flex-col items-center gap-4 pt-10">
      <GlassSplitButton
        remember
        aria-label="Merge"
        material="tinted"
        className="bg-[#1763e0] text-white"
        actions={ways}
        pendingLabel="Merging"
        menuLabel="How to merge"
        onAction={async (value) => {
          await wait()
          setMerged(ways.find((way) => way.value === value)?.label ?? '')
        }}
      />
      <p className="text-sm text-neutral-600 dark:text-neutral-400">{merged ? `Done: ${merged}` : 'Amina approved these changes'}</p>
    </div>
  )
}
```

`remember` ile liste, butonun hangi eylemi yapacağını söyler: orada seçmek butonu harf harf değiştirir ve henüz bir şey yapmaz; böylece bir merge yanlış bir basış kadar yakın olmaz. `value` ve `onValueChange` seçimi istediğin yerde tutar, örneğin kişinin ayarlarında. `description` satırları birbirinden ayırır. Bir `bg-*` sınıfıyla birlikte `material="tinted"` butonu, onunla da listeyi boyar.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `actions` | `{ value; label; icon?; description?; destructive?; disabled? }[]` | — | Önce alışılmış eylem, sonra çeşitleri. `destructive` satırı kırmızı yapar. |
| `onAction` | `(value) => unknown` | — | Bu değerdeki eylemi yapar. Promise döndürürsen buton sonuçlanana kadar meşgul kalır. |
| `remember` | `boolean` | `false` | Liste butonun hangi eylemi yapacağını söyler, kendisi bir şey yapmaz. |
| `value` | `V` | — | `remember` ile: sen tutuyorsan butonun yaptığı eylem. |
| `defaultValue` | `V` | `actions[0].value` | `remember` ile: başta yaptığı eylem. |
| `onValueChange` | `(value) => void` | — | `remember` ile: yeni seçimle çalışır. |
| `pendingLabel` | `string` | — | Butonun meşgulken söylediği ve ekran okuyucunun duyduğu. Varsayılan: etiketi. |
| `menuLabel` | `string` | `'More options'` | Ekran okuyucunun ok için söylediği. Sayfanın dilinde yaz. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button Group gibi 32, 40 ya da 48 px yükseklik. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | `tinted`, `className` içindeki `bg-*` sınıfının rengini alır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam olduğu. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `tint` | `number` | — | Berrak cam: arkasındakini ne kadar ton örter (0–1). |
| `disabled` | `boolean` | `false` | İki kısma da basılamaz. |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Listenin açıldığı yan. Yer yoksa karşıya geçer. |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | Listenin butonla nasıl hizalandığı. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: liste 250 ms'de açılır, 200 ms'de kapanır. Verilmezse sayfanın hızı. |
| `className` | `string` | — | Gövdenin üzerinde: yeri, genişliği, `tinted` ile rengi. |

## Erişilebilirlik

- Tek sekme durağı olan, iki butonlu bir araç çubuğu: ← ve → aralarında gezdirir. Ona bir `aria-label` ver.
- Ok, kendi adı olan (`menuLabel`) bir menü butonudur: ↓, Enter ve Space listeyi açar, Escape kapatır ve odak oka döner. `remember` ile satırlar radyo öğesidir; kullanılan işaretlidir.
- Meşgulken buton odağı korur, `aria-busy` taşır ve bir durum mesajı `pendingLabel`'ı söyler.
- WebGL2 yoksa sade, buzlu bir hap ve listedir.

Source: https://liquidglasskit.vercel.app/tr/docs/split-button
