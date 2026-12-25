# GlassItem

> Her şeyin bir satırı: bir ayar, bir dosya, bir kişi. Ne olduğu, hakkında bir satır ve onunla yapılabilecekler; kaydırınca altında ya da bir menüde.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Archive02Icon, Delete02Icon, Mail01Icon, MailOpenIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

const all = [
  { id: 'ana', name: 'Ana Beridze', text: 'The jeep leaves at six', at: '9:41', unread: true },
  { id: 'kwame', name: 'Kwame Mensah', text: 'Two beds in the hut are ours', at: '8:12', unread: true },
  { id: 'yuki', name: 'Yuki Tanaka', text: 'I have the map and a torch', at: 'Tue', unread: false },
  { id: 'mateo', name: 'Mateo Silva', text: 'Who is bringing the stove?', at: 'Mon', unread: false },
]

// Press a row to read it. The three dots hold what can be done with it: delete one from there with the
// keyboard, and the next row has the focus. On a phone the dots are not there: draw a row aside for
// the same things as buttons, or all the way to archive it.
export default function Demo() {
  const [messages, setMessages] = useState(all)
  const [open, setOpen] = useState<string>()
  const mark = (id: string, unread: boolean) => setMessages((rows) => rows.map((row) => (row.id === id ? { ...row, unread } : row)))
  const take = (id: string) => setMessages((rows) => rows.filter((row) => row.id !== id))
  return (
    <div className="flex min-h-[19rem] w-full max-w-md items-center">
      {messages.length ? (
        <GlassItemGroup aria-label="Messages">
          {messages.map(({ id, name, text, at, unread }) => (
            <GlassItem
              key={id}
              media={<GlassAvatar name={name} size="lg" aria-hidden />}
              title={name}
              description={<span className="block truncate">{text}</span>}
              meta={
                <>
                  {unread && <GlassStatusDot tone="blue" label="Unread" showLabel={false} />}
                  {at}
                </>
              }
              selected={id === open}
              onClick={() => {
                setOpen(id)
                mark(id, false)
              }}
              swipeActions={[
                { label: 'Archive', icon: <HugeiconsIcon icon={Archive02Icon} />, tone: 'blue', removes: true, onSelect: () => take(id) },
                { label: 'Delete', icon: <HugeiconsIcon icon={Delete02Icon} />, tone: 'red', onSelect: () => take(id) },
                { label: unread ? 'Mark as read' : 'Mark as unread', icon: <HugeiconsIcon icon={unread ? MailOpenIcon : Mail01Icon} />, onSelect: () => mark(id, !unread) },
              ]}
            />
          ))}
        </GlassItemGroup>
      ) : (
        <GlassEmptyState size="sm" kind="done" title="All read" className="w-full text-neutral-900 dark:text-white" actions={<GlassEmptyStateAction onClick={() => setMessages(all)}>Bring them back</GlassEmptyStateAction>} />
      )}
    </div>
  )
}
```

**Şunun için**

- Açılan ya da üstünde işlem yapılan şeylerin listeleri: mesajlar, dosyalar, kişiler.
- Sonunda değeri duran ve bir yere götüren ayar satırları.
- Karttaki tek bir şey: kimin gönderdiği, neyin eklendiği.

**Şunun için değil**

- Birçok şey hakkında aynı bilgiler, karşılaştırmak için: Table kullan.
- Satırın içinde değiştirilen bir ayar: Field'ı `orientation="horizontal"` ile kullan.
- Listeden seçim yapmak: Listbox kullan. Sıralamak: Sortable List kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/item.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Avatar, Status Dot ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/status-dot.json
```

> Üç noktanın ardındaki menü bir GlassMenu'dür; bu yüzden Item `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. UI SDK'da böyle bir satır yoktur, gerisi kitin kendisinindir. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassItem, GlassItemAction, GlassItemGroup } from '@/components/liquid-glass/glass-item'

<GlassItemGroup aria-label="Messages">
  {messages.map((m) => (
    <GlassItem
      key={m.id}
      media={<GlassAvatar name={m.from} size="lg" />}
      title={m.from}
      description={m.text}
      meta={m.time}
      href={`/messages/${m.id}`}
      swipeActions={[
        { label: 'Delete', icon: <TrashIcon />, tone: 'red', onSelect: () => remove(m.id) },
        { label: 'Pin', icon: <PinIcon />, onSelect: () => pin(m.id) },
      ]}
    />
  ))}
</GlassItemGroup>

<GlassItem title="Offline maps" actions={<GlassItemAction onClick={get}>Download</GlassItemAction>} />
```

`href` ile satır bir bağlantıdır, `onClick` ile bir buton; ikisi de yoksa yalnızca okunur. Router için `asChild` ver ve boş bağlantıyı içine koy: `<GlassItem asChild title="Ana"><Link to="/ana" /></GlassItem>`. Basılan şey, bütün satırın altına yayılmış başlıktır; böylece `actions` içindekilerin kendi basışı kalır.

`swipeActions` parmakla çekince yumuşak butonlar olarak açığa çıkar; herkes için aynıları üç noktanın ardındadır. İlki, sonuna kadar çekilince çalışandır. Satırı listenden `onSelect` içinde ya da daha sonra çıkar: sen sorarken ya da sunucu yanıtlarken satır olduğu gibi kalır ve listen onu iki üç saniye içinde ya da döndürdüğün Promise sonuçlanınca kaybederse katlanır. Parmakla çekince `red` olan ya da `removes` alan, satırı da götürür: satır yana kayar, yeri katlanır, sonra `onSelect` çalışır. Bundan sonra hâlâ listendeyse geri gelir; yanıtı sunucu verecekse Promise'i döndür, satır o sonuçlanana kadar görünmez; başarısız olursa satır geri gelir, hatayı yakalamak yine sana düşer. Önce soruyorsan `removes: false` yaz, satır yanıtı bekler.

Yazı alt satıra geçer. Aynı yükseklikte satırlar için metni tek satırda tut: `description={<span className="block truncate">…</span>}`.

## Örnekler

### Cam bir kartın üstünde

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon, CreditCardIcon, LanguageCircleIcon, MapsIcon, Notification02Icon } from '@hugeicons/core-free-icons'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassItem, GlassItemAction, GlassItemGroup } from '@/components/liquid-glass/glass-item'

const More = () => <HugeiconsIcon icon={ArrowRight01Icon} className="opacity-60 rtl:-scale-x-100" />

// Settings on a card of glass over a picture: `variant="bare"` puts nothing under the rows, and they
// take the card's corners. Three rows are links. The last is only read: its button has a press of its
// own, and lights the glass where it is pressed, as the rows do.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-xl items-center justify-center overflow-clip rounded-[28px] bg-[#cfe6f5] px-4 dark:bg-[#12324a]">
      <span aria-hidden className="absolute -bottom-24 -left-10 -z-10 size-72 rounded-full bg-[#3f8f7a] dark:bg-[#184b3f]" />
      <span aria-hidden className="absolute -right-16 -bottom-28 -z-10 size-96 rounded-full bg-[#2f7468] dark:bg-[#174438]" />
      <span aria-hidden className="absolute top-10 right-20 -z-10 size-16 rounded-full bg-[#ffb03a]" />
      <GlassCard className="w-full max-w-sm">
        <GlassItemGroup variant="bare" aria-label="Settings">
          <GlassItem href="#language" media={<HugeiconsIcon icon={LanguageCircleIcon} />} title="Language" meta={<>Português<More /></>} />
          <GlassItem href="#news" media={<HugeiconsIcon icon={Notification02Icon} />} title="News" description="Ferries, weather, gate changes" meta={<More />} />
          <GlassItem href="#card" media={<HugeiconsIcon icon={CreditCardIcon} />} title="Paid with" meta={<>Visa 4821<More /></>} />
          <GlassItem media={<HugeiconsIcon icon={MapsIcon} />} title="Offline map" description="All nine islands" actions={<GlassItemAction>Download</GlassItemAction>} />
        </GlassItemGroup>
      </GlassCard>
    </div>
  )
}
```

`variant="bare"` satırların altına hiçbir şey koymaz: çevrelerindeki kartın üstünde dururlar. Satırların kendi camı yoktur: basış, kartı bastığın yerde aydınlatır.

### Boyutlar ve yalnızca okunan satırlar

```tsx
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { Progress } from '@/components/liquid-glass/controls/Progress'

// The three sizes, from the top: `sm`, `md`, `lg`. The rows are read here, not pressed: a file that is
// shared has a button to copy its link, one on its way a bar under its words, and one that nobody may
// open is `disabled`.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassItemGroup size="sm" aria-label="Codes">
        <GlassItem title="Gate" meta="B14" />
        <GlassItem title="Booking" meta="NX-4821" actions={<GlassCopyButton variant="soft" size="sm" iconOnly value="NX-4821" label="Copy the booking" />} />
      </GlassItemGroup>
      <GlassItemGroup aria-label="Files">
        <GlassItem media={<GlassFileThumb file={{ name: 'Tickets.pdf' }} />} title="Tickets.pdf" description="2 pages, 340 KB" actions={<GlassCopyButton variant="soft" size="md" value="https://tide.app/f/7QK2" label="Copy link" />} />
        <GlassItem media={<GlassFileThumb file={{ name: 'Harbour at night.mov' }} />} title="Harbour at night.mov" meta="64%">
          <Progress size="sm" value={64} label="" ariaLabel="Harbour at night.mov" showValue={false} />
        </GlassItem>
        <GlassItem disabled media={<GlassFileThumb file={{ name: 'Passport.jpg' }} />} title="Passport.jpg" description="Only Lucía can open it" meta="1.2 MB" />
      </GlassItemGroup>
      <GlassItemGroup size="lg" aria-label="Next">
        <GlassItem href="#ferry" title="Ferry to Cacilhas" description="Every twenty minutes, from pier two" meta="14:20" />
      </GlassItemGroup>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Copy Button ve File Upload.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/copy-button.json https://liquidglasskit.vercel.app/r/file-upload.json
```

Gruba verilen boyut satırlarının boyutudur. `children` sözcüklerin altında durur, yüklemenin çubuğu gibi; `disabled` sözcükleri soluklaştırır, basışı ve kaydırmayı kaldırır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Ne olduğu: satırın adı. |
| `description` | `ReactNode` | — | Başlığın altında daha sakin bir satır. |
| `media` | `ReactNode` | — | Sözcüklerden önce: bir ikon, bir GlassAvatar, bir GlassFileThumb. |
| `meta` | `ReactNode` | — | Sonda, sakin: bir saat, bir boyut, bir ayarın değeri. |
| `actions` | `ReactNode` | — | Sonda, kendi basışı olan kontroller. |
| `href` | `string` | — | Satırın götürdüğü yer: bir bağlantıdır. `target` ve `rel` onunla gider. |
| `onClick` | `(event) => void` | — | Satıra basılınca çalışır; `href` yoksa satır bir butondur. |
| `asChild` | `boolean` | `false` | Basışı tek alt elemana koyar; eleman boş verilir (router bağlantısı). |
| `children` | `ReactNode` | — | Sözcüklerin altında: bir çubuk, bir dizi çip. `asChild` ile basılan eleman. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 40, 48 ya da 56 px'lik satırlar; açıklamayla 8 px fazlası. Grupta grubunki. |
| `selected` | `boolean` | — | Seçili olan odur: yumuşak bir zemin alır; bağlantı ya da butonsa ekran okuyucu bunu söyler. |
| `disabled` | `boolean` | `false` | Basılamaz, yana çekilemez ve sözcükleri soluklaşır. `actions` içindekileri devre dışı bırakmak sana kalır. |
| `swipeActions` | `{ label, icon, onSelect, tone?, removes?, disabled? }[]` | — | Onunla yapılanlar. `tone` kitin bir rengidir (`red` menüde de kırmızıdır ve orada en sonda, bir çizginin altında durur); `removes` parmakla çekince önce satırı götürür, varsayılan olarak kırmızıysa. `onSelect` bir Promise döndürebilir. |
| `moreLabel` | `string` | `'More'` | Ekran okuyucunun menünün butonu için, başlıktan önce söylediği. |
| `className` | `string` | — | Satırda: boşluğu (`px-*`), zemini (`bg-*`), köşeleri. |
| `GlassItemGroup variant` | `'panel' \| 'bare'` | `'panel'` | Kendi GlassPanel'inde ya da altında hiçbir şey olmadan, kendi kartın ya da panelin için. |
| `GlassItemGroup size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Kendileri vermediğinde satırların boyutu. |
| `GlassItemAction` | `button props` | — | `actions` için küçük bir buton: yumuşak bir hap ya da `asChild` ile kendi elemanın. |
| `…` | `div / ul props` | — | Diğer her yerel prop satıra ya da listeye gider. |

## Erişilebilirlik

- Grup bir listedir: ona bir `aria-label` ya da üstündeki başlıkla `aria-labelledby` ver.
- Bağlantının ya da butonun adı yalnızca başlıktır; açıklama ve meta onu betimler. Eylemlere ayrıca Tab ile ulaşılır.
- Hiçbir şey yalnızca kaydırmanın altında değildir: hepsi menüdedir. Dokunmatik ekranda butonu görünmez ama ekran okuyucu ve klavye için oradadır.
- İçinde odak varken bir satır giderse odak yerine gelen satıra geçer. Escape ya da başka bir yere basmak, yana çekilmiş satırı kapatır.
- Hareketi azalt açıksa satır parmağı izler ve sonra doğrudan yerindedir; WebGL2 yoksa panel ve menü sade ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/item
