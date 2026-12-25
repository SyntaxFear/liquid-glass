# GlassKbd

> Basılacak tuşlar, üstünde durdukları tuş kapakları olarak ve ziyaretçinin kendi klavyesindeki işaretlerle. Gerçek tuş basılı tutulurken kapak da inebilir.

```tsx
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const shortcuts = [
  { does: 'Search the trip', keys: 'mod+k' },
  { does: 'Add a stop', keys: 'shift+a' },
  { does: 'Undo', keys: 'mod+z' },
  { does: 'Mark as visited', keys: 'enter' },
  { does: 'The day before', keys: 'left' },
]

// Hold one of the keys on your own keyboard: its cap goes down with it. On a Mac these are ⌘ and ⇧,
// elsewhere Ctrl and Shift, right from the first paint. (`listen` only shows the keys; the
// shortcuts themselves are yours to bind.)
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-72 px-4 text-sm">
      <ul>
        {shortcuts.map(({ does, keys }) => (
          <li key={keys} className="flex h-11 items-center justify-between border-b border-current/15 last:border-0">
            {does}
            <GlassKbd keys={keys} listen />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
```

**Şunun için**

- Yaptığı işin yanında bir kısayol: bir kısayol listesinde, menüde, ipucunda.
- Bir satır yazıda adı geçen bir tuş, `size="sm"` ile.

**Şunun için değil**

- Bir ikon butonunun kısayolu: Tooltip kullan, `shortcut`'ı onu gösterir.
- Kod, komut ve yazılan metin: `<code>` kullan.
- Ekranda basılacak bir şey: Button kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/kbd.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

> Tuşların adları ve işaretleri UI SDK'nın kısayollarından gelir; bu yüzden Kbd `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

// One string binds the keys and shows them.
useShortcut('mod+shift+k', openCommands)
<GlassKbd keys="mod+shift+k" />

<GlassKbd keys="esc" size="sm" />
<GlassKbd>fn</GlassKbd>
```

Kbd tuşları yalnızca gösterir; onları `useShortcut` bağlar, ikisi de aynı metni okur. Sunucu kimin klavyesi için yazdığını bilemez; bu yüzden iki biçimi de yazar ve yanlarındaki tek satırlık betik, sayfa ilk kez çizilmeden doğru olanı gösterir: okuyanın gözü önünde hiçbir şey değişmez. Güvenlik politikan satır içi betikleri yasaklıyorsa Mac, React başlayana kadar Ctrl gösterir.

## Örnekler

### Bir satır yazıda

```tsx
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

// In a line of text, at 20 px, where it does not push the lines apart. A key that has no name in
// `keys` is written by hand, as `fn` is here.
export default function Demo() {
  return (
    <p className="max-w-sm text-[15px] leading-7 text-pretty text-neutral-900 dark:text-white">
      Press <GlassKbd size="sm" keys="mod+shift+k" /> to open the command list from anywhere, then <GlassKbd size="sm" keys="up" /> and <GlassKbd size="sm" keys="down" /> to choose, and <GlassKbd size="sm" keys="esc" /> to leave it. To dictate, hold <GlassKbd size="sm">fn</GlassKbd>.
    </p>
  )
}
```

Yukarıdaki listede olduğu gibi `listen` ile her kapak, tuşu basılı tutulduğu sürece 1 px iner ve koyulaşır. Bir alana yazarken de çalışır ve alandan hiçbir şey almaz.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `keys` | `string` | — | `+` ile birleştirilmiş tuşlar: `mod+shift+k`, `esc`, `up`. `mod` Mac'te ⌘, başka yerde Ctrl'dir. |
| `children` | `ReactNode` | — | `keys`'te adı olmayan bir tuş için, tek bir kapağın üstünde duran şey. |
| `size` | `'sm' \| 'md'` | `'md'` | 20 ya da 24 px. `sm` bir satır yazının içinde durur. |
| `listen` | `boolean` | `false` | Gerçek tuş basılı tutulurken kapağı iner. |
| `label` | `string` | — | Ekran okuyucunun tuş adları yerine söylediği. Sayfanın dilinde yaz. |
| `className` | `string` | — | Kapak sırasının üzerinde: sayfadaki yeri. |

## Erişilebilirlik

- "Command Shift K" diye, sözcüklerle okunan bir `<kbd>`: birçok ekran okuyucu işaretleri atlar.
- Kısayolu gösterir ama duyurmaz: kontrolün kendisine `aria-keyshortcuts` koy.
- Hareketi azalt açıksa basılı tutulan kapak koyulaşır, kımıldamaz.

Source: https://liquidglasskit.vercel.app/tr/docs/kbd
