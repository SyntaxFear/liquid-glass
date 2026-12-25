# GlassCopyButton

> Bir metni kopyalar ve bunu kendi üstünde söyler: iki yaprağı, kendini çizen bir onay işaretine yer verir ve iki saniye sonra geri gelir.

```tsx
'use client'

import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press one: its two sheets give way to a check that draws itself in, the word follows letter by
// letter, and two seconds later both are back. The button keeps its width all the while.
// Behind them, the Press demo's fine grid on the page's own colour, centred on the row: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center gap-3">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassCopyButton size="lg" value="https://tide.app/i/7QK2" label="Copy link" copiedLabel="Copied" />
      <GlassCopyButton size="lg" iconOnly value="https://tide.app/i/7QK2" label="Copy link" />
    </div>
  )
}
```

**Şunun için**

- Bir bağlantı, bir kod, bir adres: yoksa elle seçilecek her şey.
- Bir cümlenin içinde, durduğu yerde basılan bir rezervasyon numarası.

**Şunun için değil**

- Birine bir şey göndermek: sistemin paylaşım sayfasıyla Button kullan.
- Başarısı butonda görünmesi gereken başka bir eylem: Action Button kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/copy-button.json
```

> Cam olanı bir GlassButton'dır; bu yüzden Copy Button `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'

<GlassCopyButton value={url} label="Copy link" />

<GlassCopyButton variant="soft" size="sm" value={code} />

<p>
  Your booking is <GlassCopyButton variant="text" value="NX-4821" />.
</p>

<GlassCopyButton value={() => fetchInvite()} label="Copy invite" />
```

Butonun baştan iki sözcüğe de yeri vardır, böylece yanındaki hiçbir şey kıpırdamaz. `value`, basınca çağrılan bir fonksiyon olabilir ve promise döndürebilir: bir andan uzun sürerse dönen çizgiler görünür. Tarayıcının sana pano vermediği, https'siz bir sayfada eski yolla kopyalar.

## Örnekler

### Bir panelde, bir cümlede ve reddedilince

```tsx
'use client'

import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const steps = 'ssh deck@harbour.local\ncd ~/tides && git pull\npnpm start --port 4100'

/** Stands in for a request that is turned down. */
const invite = () => new Promise<string>((_, refuse) => setTimeout(() => refuse(new Error('403')), 900))

// Top: `soft` in the head of a panel. Middle: `text`, where the code itself is what you press.
// Bottom: a value that is fetched when you press, and refused, so the button says that it has not
// copied anything.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 text-neutral-900 dark:text-white">
      <GlassPanel>
        <div className="flex items-center justify-between py-2 ps-4 pe-2">
          <span className="text-[13px] font-medium opacity-70">start.sh</span>
          <GlassCopyButton variant="soft" size="sm" value={steps} />
        </div>
        <pre dir="ltr" className={`overflow-x-auto px-4 pb-4 font-mono text-[13px] leading-6 ${NO_BARS}`}>{steps}</pre>
        <GlassScrollBar axis="x" />
      </GlassPanel>
      <p className="text-[15px] leading-6 text-pretty">
        Your booking is <GlassCopyButton variant="text" value="NX-4821" className="font-mono" />. Show it to Eleni at the blue door, or give her your phone number, <GlassCopyButton variant="text" value="+306900000000">690 000 0000</GlassCopyButton>.
      </p>
      <div className="flex items-center justify-between gap-4">
        <span className="text-[15px]">Invite for a guest</span>
        <GlassCopyButton value={invite} label="Copy invite" errorLabel="Not allowed" />
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Card ve Dropdown Menu.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/dropdown-menu.json
```

Zaten cam ya da panel olan bir şeyin içinde `soft` kullan: bir GlassSoftButton, cam üstüne cam asla. `text`, metnin kendisini buton yapar; `children` onu kopyalanandan başka türlü gösterir, buradaki telefon numarası gibi. Değer alınamazsa ya da tarayıcı izin vermezse buton `errorLabel`'ı söyler ve `onCopyError` nedenini alır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `string \| (() => string \| Promise<string>)` | — | Kopyalanacak metin ya da butona basılınca onu veren bir fonksiyon. |
| `variant` | `'glass' \| 'soft' \| 'text'` | `'glass'` | Sayfada, başka bir yüzeyin içinde ya da metnin kendisi. |
| `label` | `string` | `'Copy'` | Söylediği ve adı. |
| `copiedLabel` | `string` | `'Copied'` | Metin kopyalanınca söylediği. |
| `errorLabel` | `string` | `'Not copied'` | Kopyalanamayınca söylediği. |
| `iconOnly` | `boolean` | `false` | Kare içinde yalnızca ikon; etiketler o zaman ekran okuyucu içindir. |
| `children` | `ReactNode` | — | `text` ile: değerin kendisi değilse gösterilecek sözcükler. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px yükseklik; `soft` 28, 32 ya da 40. `text` çevresindeki yazı kadardır. |
| `resetAfter` | `number` | `2000` | Bunu ne kadar süre söylediği (ms). `0` kalıcıdır. |
| `onCopied` | `(text: string) => void` | — | Metin kopyalanınca onunla çalışır. |
| `onCopyError` | `(error: unknown) => void` | — | Kopyalanamayınca nedeniyle çalışır. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | `glass` ile: `tinted` kendi `bg-*` sınıfının rengini alır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | `glass` ile: hangi cam olduğu. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `tint` | `number` | — | `glass` ile: arkasındakini ne kadar ton örter (0–1). |
| `pull` | `boolean` | `true` | `glass` ile: basılı tutulup çekilince imleci biraz izler. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: sözcükler 250 ms'de değişir. Verilmezse sayfanın hızı. |
| `className` | `string` | — | Butonun üzerinde. |
| `…` | `button props` | — | Diğer her yerel prop butona gider. `onClick` içinde engellediğin bir basış hiçbir şey kopyalamaz. |

## Erişilebilirlik

- Adı hep `label` kalan yerel bir buton. Olan biten, yanındaki bir durum mesajıyla bir kez, sözü kesmeden söylenir.
- `text` ile, uzun bir metin cümleyle birlikte satır atlasın diye buton rolü ve tuşları olan bir `span`dır; adı etiket ve metindir: "Copy NX-4821".
- Bir sayfada birkaç tane varsa her birine kendi etiketini ver: "Bağlantıyı kopyala", "Kodu kopyala".
- Hareketi azalt açıksa onay işareti hemen oradadır; WebGL2 yoksa sade, buzlu bir butondur.

Source: https://liquidglasskit.vercel.app/tr/docs/copy-button
