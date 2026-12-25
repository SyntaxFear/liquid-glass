# GlassFloatingActionButton

> Ekranın tek ana eylemi, onun üstünde bir köşede yüzer. Birkaç tane varsa butondan damla damla, birbiri ardına ayrılır ve sözcüklerine açılırlar.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Camera01Icon, Location01Icon, Note01Icon, Wallet01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const plan = [
  { time: '07:40', what: 'Ferry to Naxos', where: 'Pier 7, seats 14 and 15' },
  { time: '11:15', what: 'Keys from Eleni', where: 'Blue door, behind the bakery' },
  { time: '13:00', what: 'Lunch at the harbour', where: 'Table for five, outside' },
  { time: '16:30', what: 'Walk to Portara', where: 'Forty minutes, take water' },
]

// Press the button: the actions bud off it as droplets, one after another, and each opens into its
// word where it comes to rest. The list behind can be used meanwhile; a press on it, or Escape, takes
// them back in. From the keyboard ↑ opens them too, and moves through them.
export default function Demo() {
  const [added, setAdded] = useState('')
  const add = (what: string) => () => setAdded(what)
  return (
    <GlassPanel className="h-[27rem] w-full max-w-sm overflow-clip">
      <div className="px-5 pt-5 pb-3">
        <h3 className="text-[17px] leading-6 font-semibold">Saturday</h3>
        <p className="text-sm opacity-70">{added ? `${added} added` : 'Four things planned'}</p>
      </div>
      <ul>
        {plan.map((item) => (
          <li key={item.time} className="flex gap-4 px-5 py-3">
            <span className="w-11 shrink-0 text-sm leading-6 tabular-nums opacity-70">{item.time}</span>
            <span>
              <span className="block leading-6 font-medium">{item.what}</span>
              <span className="block text-sm opacity-70">{item.where}</span>
            </span>
          </li>
        ))}
      </ul>
      <GlassFloatingActionButton
        label="Add"
        className="absolute"
        material="tinted"
        buttonClassName="bg-[#0088ff] text-white dark:bg-[#0091ff]"
        actions={[
          { label: 'Photo', icon: <HugeiconsIcon icon={Camera01Icon} />, onSelect: add('Photo') },
          { label: 'Note', icon: <HugeiconsIcon icon={Note01Icon} />, onSelect: add('Note') },
          { label: 'Place', icon: <HugeiconsIcon icon={Location01Icon} />, onSelect: add('Place') },
          { label: 'Expense', icon: <HugeiconsIcon icon={Wallet01Icon} />, onSelect: add('Expense') },
        ]}
      />
    </GlassPanel>
  )
}
```

**Şunun için**

- İnsanların, nereye kaydırmış olursa olsun, ekrana yapmaya geldiği şey: yaz, ekle, tara.
- Aynı işin iki ila beş yolu: fotoğraf, not, yer ekle.

**Şunun için değil**

- Uygulamanın bir bölümünden ötekine gitmek: Tab Bar kullan.
- Sayfanın tek bir kısmına ait bir eylem: oraya bir Button koy.
- Bir ekranda birden fazlası.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/floating-action-button.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Card ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

> Buton ve damlalar birer GlassButton'dır; bu yüzden Floating Action Button `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'

<GlassFloatingActionButton label="New trip" onClick={create} />

<GlassFloatingActionButton
  label="Add"
  material="tinted"
  buttonClassName="bg-blue-600 text-white"
  actions={[
    { label: 'Photo', icon: <CameraIcon />, onSelect: takePhoto },
    { label: 'Note', icon: <NoteIcon />, onSelect: writeNote },
    { label: 'Place', icon: <PinIcon />, onSelect: addPlace },
  ]}
/>
```

Ekranın sonundan ve altından 16 px uzakta durur; telefonun ana ekran çubuğu isterse daha uzakta. Damlalar butonun camındandır: motorun damla yayıyla ayrılır, değdikleri sürece ona ve birbirlerine kaynaşmış kalır ve yerlerine yaklaşınca sözcüklerine açılırlar. En uzağa giden önce çıkar, böylece hiçbiri ötekinin önüne geçmez. Pencere hepsinin tek sütunda durmasına yetmeyecek kadar alçaksa iki sütuna dizilirler. Sayfa kararmaz ve kullanılabilir; sayfaya bir basış hem onları geri alır hem de işini yapar.

## Örnekler

### Sözcüğüyle

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { PencilEdit02Icon } from '@hugeicons/core-free-icons'

import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const mail = [
  ['Ibrahim Sesay', 'The boat is ready', 'New rope, new lamp, and she no longer leaks.'],
  ['Mei Tanaka', 'Photos from Sunday', 'Two hundred of them. Take the ones you like.'],
  ['Library', 'Your book is due', 'Bring it back by Friday, or renew it once more.'],
  ['Oskar Lind', 'Keys', 'They were in the other coat.'],
  ['Farah Haddad', 'Menu for the 14th', 'Lentils first, then the fish. Is anyone allergic?'],
  ['Town hall', 'Water off on Tuesday', 'From nine to noon, the whole street.'],
  ['Joaquín Ruiz', 'Rope', 'Sixty metres will do, the thin one.'],
  ['Amara Obi', 'Tickets', 'I have all five. Meet at the east gate.'],
  ['Lucía Prado', 'Re: Kitchen', 'The green one, then. I will call the painter.'],
]

// Scroll the list down: the word folds away and leaves the button round. Scroll up a little, and it
// is back. It is blue here (`material="tinted"`, and its colour in `buttonClassName`).
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm overflow-clip">
      <ul tabIndex={0} aria-label="Inbox" className={`h-[24rem] overflow-y-auto py-2 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] ${NO_BARS}`}>
        {mail.map(([from, subject, text]) => (
          <li key={from} className="px-5 py-3 text-sm leading-5">
            <span className="block text-base leading-6 font-semibold">{from}</span>
            <span className="block">{subject}</span>
            <span className="block truncate opacity-70">{text}</span>
          </li>
        ))}
      </ul>
      <GlassScrollBar />
      <GlassFloatingActionButton extended label="Write" icon={<HugeiconsIcon icon={PencilEdit02Icon} />} className="absolute" material="tinted" buttonClassName="bg-[#0088ff] text-white dark:bg-[#0091ff]" />
    </GlassPanel>
  )
}
```

Bu örnek ayrıca şunları kullanır: Dropdown Menu.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dropdown-menu.json
```

`extended` etiketi gösterir. Aşağı kaydırınca, kayan ister sayfa ister butonun üstünde yüzdüğü kutu olsun, sözcük katlanır ve geriye yuvarlak bir buton kalır; yukarı kaydırınca ya da en üstte geri gelir. `className` butonun yeridir: `absolute` onu buradaki gibi kendi çerçevende tutar, `bottom-24` bir sekme çubuğunun üstüne kaldırır. Rengi `buttonClassName` içine yazılır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `label` | `string` | — | Ne yaptığı: adı ve `extended` iken gösterdiği. |
| `icon` | `ReactNode` | — | Bir ikon öğesi. Varsayılan: çarpıya dönen bir artı. |
| `onClick` | `(event) => unknown` | — | Tek eylem varsa o eylem. Promise döndürürsen buton onu bekler. |
| `actions` | `{ label; icon; onSelect?; disabled? }[]` | — | Tek eylem yerine birkaçı; ilki butona en yakın olandır. |
| `open` | `boolean` | — | Sen tutuyorsan, eylemlerin dışarıda olup olmadığı. |
| `defaultOpen` | `boolean` | `false` | Başta dışarıda olup olmadıkları. |
| `onOpenChange` | `(open: boolean) => void` | — | Çıkarken ve geri girerken çalışır. |
| `extended` | `boolean` | `false` | Etiketi ikonun yanında gösterir. |
| `foldOnScroll` | `boolean` | `true` | Aşağı kaydırırken o etiketin katlanıp katlanmadığı. |
| `size` | `'sm' \| 'md'` | `'md'` | 48 ya da 56 px. Eylemler 40 ya da 48 px yüksekliktedir. |
| `position` | `'bottom-end' \| 'bottom-center' \| 'bottom-start'` | `'bottom-end'` | Alt kenar boyunca nerede durduğu. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | `tinted`, `buttonClassName` içindeki `bg-*` sınıfının rengini alır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam olduğu. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `tint` | `number` | — | Berrak cam: arkasındakini ne kadar ton örter (0–1). |
| `pull` | `boolean` | `true` | Basılı tutulup çekilince Button gibi imleci biraz izler. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: kendi ikonun 250 ms'de değişir. Verilmezse sayfanın hızı. |
| `disabled` | `boolean` | `false` | Ona basılamaz. |
| `className` | `string` | — | Yerinin üzerinde: `bottom-24`, `absolute`, bir kenar boşluğu. |
| `buttonClassName` | `string` | — | Camın ve eylemlerin camının üzerinde: rengi. |
| `…` | `button props` | — | Diğer her yerel prop butona gider. |

## Erişilebilirlik

- `actions` ile bir menü butonudur: Enter, Space ve ↑ onları çıkarır ve odağı en yakındakine, ↓ en uzaktakine verir. ↑ ve ↓ gezdirir, Home ve End uçlara gider, bir harf onunla başlayan eyleme gider, Escape onları içeri alır ve odağı geri verir.
- İşaretçiyle basılınca odak butonda kalır. Tab çıkar ve onları kapatır.
- Etiket görünse de görünmese de butonun adıdır.
- Hareketi azalt açıksa ve WebGL2 yoksa eylemler durdukları yerde belirir.

Source: https://liquidglasskit.vercel.app/tr/docs/floating-action-button
