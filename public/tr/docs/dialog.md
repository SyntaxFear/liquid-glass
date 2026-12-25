# GlassDialog

> Bütün sayfanın üstüne yükselen bir cam pano: sayfa kararıp bekler, pano ekranın ortasında Card'ın buzlu camıyla yükselir, boyunu biraz aşıp yerine oturur ve kapanana kadar odağı kendinde tutar.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { PencilIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the page dims and a pane of glass rises in the middle of the screen, a little past
// its size, then settled. Focus lands in the field with the name selected; Enter saves, and
// Escape, Cancel or a press outside closes it and gives focus back to the button.
// The field is a capsule, in line with the buttons under it.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [name, setName] = useState('Spring launch')
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassDialog>
        <GlassDialogTrigger size="lg" icon={<HugeiconsIcon icon={PencilIcon} />} iconPosition="start">
          {name}
        </GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Rename Board</GlassDialogTitle>
          <GlassDialogDescription>Everyone on the team will see the new name.</GlassDialogDescription>
          {/* A form with method="dialog" closes the dialog when it is submitted, and only if it is valid. */}
          <form method="dialog" className="flex flex-col gap-4" onSubmit={(event) => setName(String(new FormData(event.currentTarget).get('name')).trim())}>
            <input
              name="name"
              aria-label="Board name"
              defaultValue={name}
              required
              autoComplete="off"
              className="-mx-2 h-12 rounded-full bg-current/8 px-5 outline-none placeholder:opacity-50"
            />
            <GlassDialogFooter>
              <GlassDialogClose>Cancel</GlassDialogClose>
              <GlassDialogClose type="submit" variant="solid">
                Save
              </GlassDialogClose>
            </GlassDialogFooter>
          </form>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

**Şunun için**

- Sayfanın geri kalanının beklemesi gereken bir iş: bir şeyi yeniden adlandırmak, kısa bir form, bir cümlelik açıklama isteyen bir seçim.
- Her yerden açılabilen bir şey: bir menü öğesi, bir klavye kısayolu, kendi kodun. Tek bir butona değil, sayfaya aittir.

**Şunun için değil**

- Tek bir kontrol hakkında biraz daha fazlası: butonundan çıkan ve sayfayı kullanılabilir bırakan Popover kullan.
- Bir eylem listesi: Menu ya da Dropdown Menu kullan. Bir değer seçmek: Select kullan.
- Tek bir butona ait küçük bir soru, silinecek bir satır gibi: Popconfirm kullan.
- Ziyaretçiden bir şey istemeyen haberler (kaydedildi, kopyalandı): bunun için sayfayı elinden alma.
- Sık yapılan ve geri alınabilen bir şeyden (bir dosyayı çöpe taşımak) ya da sayfa yüklenirken bir şeyden önce sormak: yalnızca geri alınamayacak olandan önce sor.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dialog.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Checkbox, Menu ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/checkbox.json https://liquidglasskit.vercel.app/r/menu.json
```

> Davranış (üst katman, etkisiz sayfa, odak tuzağı, Escape, dışarı basma, formlar, ARIA) UI SDK'dan gelir; bu yüzden Dialog `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'

<GlassDialog>
  <GlassDialogTrigger>Archive</GlassDialogTrigger>
  <GlassDialogContent>
    <GlassDialogTitle>Archive this board?</GlassDialogTitle>
    <GlassDialogDescription>It leaves the sidebar. You can bring it back from Settings.</GlassDialogDescription>
    <GlassDialogFooter>
      <GlassDialogClose>Cancel</GlassDialogClose>
      <GlassDialogClose variant="solid" onClick={archive}>Archive</GlassDialogClose>
    </GlassDialogFooter>
  </GlassDialogContent>
</GlassDialog>
```

Sayfa kararır ve yanıt vermeyi bırakır, pano ekranın ortasında yükselir: boyunun biraz altından büyürken belirir, boyunu biraz aşar ve yerine oturur. Camı, sayfanın üstüne açılan her yüzeyin (Popover, Menu, Select'in listesi) camıdır; panonun üstündeki yazı, yazı dolu bir sayfanın üstünde de okunsun diye ayarlandı: %60 ton (beyaz, koyu sayfada siyah), Card'ın 3 px'i yerine 10 px buz ve kapladığı sayfayı kenarın hemen yanında büken bir kenar. Card'ın `tint`, `blur` ve `optics` değerlerini alır, yazısı da camın tonunu izler. Yalnızca belirir ve kendi ortası etrafında büyür, hiç kaymaz; böylece camın gösterdiği sayfa her an arkasındaki sayfadır. Kapanış açılıştan hızlıdır: pano biraz çöküp gider, karartı da onunla kalkar. Bir Close parçasına basmak panoyu basılan yerden aydınlatır. Tetikleyici bir GlassButton'dır ve onun özelliklerini alır (`material`, `size`, `icon`); `asChild` onu kendi öğene koyar.

## Panonun içi

Pano, Apple'ın İnsan Arayüzü Yönergeleri'nde bir uyarıyı dizdiği gibi dizilir. Başlık ve mesaj önde gelir, kenardan 22 px içeride; butonlar kenara daha yakındır, 14 px, parmağın bulabileceği kapsüller olarak (48 px). Bir ya da iki buton satırı eşit genişlikte paylaşır, ana eylem sonda; üç buton ya da sözcükleri yan yana sığmayan iki buton alt alta dizilir, ana eylem en üstte, Cancel en altta. Onları bir satırın sırasıyla yaz, önce Cancel: alt alta dizerken footer sırayı kendisi çevirir (`stack` onları her zaman alt alta dizer). Panonun köşeleri, butonların köşelerinin çevrelerindeki boşluk kadar büyümüş hâlidir (14 + 24 = 38 px); böylece iki eğri birlikte akar. Uyarı, dialog'dan dardır: telefondaki bir uyarının genişliği olan 20rem; dialog ise bir form için 28rem'i korur. `GlassDialogIcon` başlığın üstüne bir ikon koyar; Mac'in bir uyarıda uygulamanın ikonunu gösterdiği gibi. Ana eylem Apple'ın mavisi, yok eden yanıt Apple'ın kırmızısıdır; her biri koyu temadaki değeriyle. Command-Nokta, Escape gibi panoyu kapatır.

- Başlık ne olduğunu söyler, en fazla iki satırda; asla yalnızca "Hata" değil. Tam bir cümle kendi işaretiyle biter ("Çöp boşaltılsın mı?"); bir parça cümle (İngilizcede her sözcüğü büyük harfle) işaretsiz yazılır ("Panoyu Yeniden Adlandır").
- Mesaj yalnızca bir şey kattığında vardır: kısa, tam cümlelerle. Butonları açıklamaz; bunu onların sözcükleri yapmalı.
- En fazla üç yanıt; her biri ne yaptığını söyleyen bir ya da iki sözcüklük bir fiil ("Çöpü Boşalt", "Kaydet"), asla "Evet" ya da "Hayır"; "Tamam" yalnızca pano sadece bilgi veriyorsa. Çıkış her zaman "Cancel" (İptal) adını taşır ve asla ana eylem olmaz.
- `variant="destructive"`, ziyaretçinin yok etmeye niyetlenmediği bir şeyi yok eden yanıt içindir (yalnızca bir taslağı kapattığında "Kaydetme"). Bunu kendisi seçtiyse (Çöpü Boşalt), onu onaylayan yanıt ana eylemdir, `solid`; yok eden bir yanıtın yanında da her zaman bir Cancel bulunur.
- Her seferinde yeniden çıkan bir uyarı sormayı bırakmayı önerebilir: butonların üstünde bir onay kutusu ("Bir daha sorma").

### Alt alta üç yanıt

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon, FileEditIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { createAlertDialogController, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const SAID = { save: 'Saved and closed', discard: 'Closed without saving' } as const

// Three answers, so they stack: the main one (Save) on top, Cancel at the bottom, and between
// them the one that throws the changes away. Closing was what the visitor chose, not losing
// their work, so that answer is the destructive one: red words, never the main action.
// They are written in the order of a row, Cancel first; the footer turns them over as it stacks.
// The answer comes back as the `returnValue` of the controller's Promise.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [close] = useState(() => createAlertDialogController())
  const [said, setSaid] = useState<keyof typeof SAID | null>(null)
  const ask = async () => {
    const { returnValue } = await close.open()
    if (returnValue === 'save' || returnValue === 'discard') setSaid(returnValue)
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {said ? (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={FileEditIcon} />} iconPosition="start" onClick={() => setSaid(null)}>
          {SAID[said]}
        </GlassButton>
      ) : (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={Cancel01Icon} />} iconPosition="start" onClick={() => void ask()}>
          Close Draft
        </GlassButton>
      )}
      <GlassDialog alert controller={close}>
        <GlassDialogContent>
          <GlassDialogTitle>Save the changes to “Spring launch”?</GlassDialogTitle>
          <GlassDialogDescription>If you don’t, they will be lost.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose variant="destructive" value="discard">
              Don’t Save
            </GlassDialogClose>
            <GlassDialogClose variant="solid" value="save">
              Save
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

Panonun içinde başka bir kütüphanenin Select'i ya da menüsü varsa ona `container` olarak panoyu ver, yoksa panonun arkasında açılır: Kurulum sayfasında "Başka bir kütüphanenin yanında". Kitin kendi bileşenleri bir şey istemez.

## Formlar

Panoya bir `<form method="dialog">` koy ve ana eyleme `type="submit"` ver: form gönderilince, ancak geçerliyse, dialog'u kapatır; böylece bir alanda Enter kaydeder. Gönder butonunun `value` değeri `onOpenChange` içinde `details.returnValue` olarak döner. Odak ilk alanda, metni seçili olarak başlar; içerikteki `initialFocus` başka bir yer seçer. Sayfanın başındaki örnek böyle bir formdur.

```tsx
<GlassDialogContent>
  <GlassDialogTitle>Rename Board</GlassDialogTitle>
  <form method="dialog" onSubmit={(event) => rename(new FormData(event.currentTarget))}>
    <input name="name" required defaultValue={board.name} />
    <GlassDialogFooter>
      <GlassDialogClose>Cancel</GlassDialogClose>
      <GlassDialogClose type="submit" variant="solid">Save</GlassDialogClose>
    </GlassDialogFooter>
  </form>
</GlassDialogContent>
```

## Kendin açmak

Dialog bir tetikleyiciye ihtiyaç duymaz. Onu `open` ve `onOpenChange` ile yönet ya da bir controller oluşturup her yerden aç: bir menü öğesinden, bir tablo satırından, kendi kodundan. `controller.open()`, dialog kapandığında nedeni ve `returnValue` değeriyle çözülen bir Promise döndürür. Odak, dialog açılmadan önce neredeyse oraya döner.

```tsx
import { createDialogController, GlassDialog, GlassDialogContent } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'

const [rename] = useState(() => createDialogController())

<GlassMenu>
  <GlassMenuTrigger aria-label="More" className="w-12 px-0"><Ellipsis /></GlassMenuTrigger>
  <GlassMenuContent>
    <GlassMenuItem onSelect={() => rename.open()}>Rename…</GlassMenuItem>
  </GlassMenuContent>
</GlassMenu>

<GlassDialog controller={rename}>
  <GlassDialogContent>…</GlassDialogContent>
</GlassDialog>
```

## Yanıtlanması gereken bir soru

`GlassDialog` üzerindeki `alert` onu bir uyarı dialog'una çevirir: bir şey olmadan önce ziyaretçinin yanıtlaması gereken bir soru için; bir şeyi silmek, kaydedilmemiş işi bırakmak. Aynı pano, aynı cam. Değişen, ondan nasıl çıkıldığıdır: dışarı basmak onu kapatmaz, odak ilk Close parçasında başlar (bu yüzden hiçbir şey kaybettirmeyen yanıtı başa koy) ve ekran okuyucular onu `alertdialog` olarak duyar. Escape onu yine kapatır; o ilk yanıtın yapacağı gibi. `variant="destructive"` bir şeyi yok eden Close parçasını kırmızıyla yazar.

### Çöp boşaltılsın mı?

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, RotateCcwIcon } from '@hugeicons/core-free-icons'
import { useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogIcon, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// A question that must be answered before anything is deleted. `alert` makes the dialog an
// alert dialog: a press outside does not close it, and focus starts on Cancel, the answer that
// loses nothing. It is asked from code: `ask()` opens the dialog below and resolves `true` only
// when the Close part with `value="confirm"` closed it; Cancel and Escape resolve `false`.
// Written as Apple's guidelines ask: the title says what will happen, the message only what it
// cannot, and the answers are verbs. Emptying the trash is what the visitor set out to do, so the
// answer that does it is the main action, not a red one. An alert that comes back every time
// offers to stop asking: once ticked, the next press empties the trash at once.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [ask] = useState(() => createConfirm())
  const [emptied, setEmptied] = useState(false)
  const [suppress, setSuppress] = useState(false)
  // Read once the answer is in: the box is ticked while the question is open.
  const suppressed = useRef(false)
  suppressed.current = suppress
  const [asking, setAsking] = useState(true)
  const empty = async () => {
    if (!asking) return setEmptied(true)
    if (!(await ask())) return
    setEmptied(true)
    if (suppressed.current) setAsking(false)
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {emptied ? (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={RotateCcwIcon} />} iconPosition="start" onClick={() => setEmptied(false)}>
          Put them back
        </GlassButton>
      ) : (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={Delete02Icon} />} iconPosition="start" onClick={() => void empty()}>
          Empty Trash
        </GlassButton>
      )}
      <GlassDialog alert controller={ask.controller}>
        <GlassDialogContent>
          <GlassDialogIcon>
            <HugeiconsIcon icon={Delete02Icon} />
          </GlassDialogIcon>
          <GlassDialogTitle>Empty the trash?</GlassDialogTitle>
          <GlassDialogDescription>Three boards will be deleted for good. You can’t undo this.</GlassDialogDescription>
          {/* The box sits on the label's line and close to it: 2 px down, 8 px from the words. */}
          <div className="flex [&>div]:gap-2 [&_[role=checkbox]]:translate-y-0.5">
            <Checkbox label="Don’t ask again" size="sm" checked={suppress} onChange={setSuppress} />
          </div>
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose variant="solid" value="confirm">
              Empty Trash
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

Soruyu koddan sormak için onu `createConfirm()` ile bir kez oluştur, `controller` değerini dialog'a, `value="confirm"` değerini de onaylayan Close parçasına ver. Onu çağırmak dialog'u açar ve yanıtın Promise'ini döndürür: o parça için `true`, diğer bütün çıkışlar için `false`. Biri açıkken sorulan sorular sırasını bekler.

```tsx
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

const [ask] = useState(() => createConfirm())

async function remove() {
  if (await ask()) await deleteBoard()
}

<GlassDialog alert controller={ask.controller}>
  <GlassDialogContent>
    <GlassDialogTitle>Delete this board?</GlassDialogTitle>
    <GlassDialogFooter>
      <GlassDialogClose>Cancel</GlassDialogClose>
      <GlassDialogClose variant="destructive" value="confirm">Delete</GlassDialogClose>
    </GlassDialogFooter>
  </GlassDialogContent>
</GlassDialog>
```

## Bir çerçevenin içinde

`GlassDialogContent` üzerindeki `inline`, panoyu ve karartısını sayfanın üstü yerine dialog'u saran konumlandırılmış kutunun içinde tutar: bir uygulama önizlemesi, bir panel, bir kart. Onu `modal="trap-focus"` ile birlikte kullan; Tab panonun içinde kalır, çerçevenin dışındaki sayfa kullanılabilir olur.

### Kendi çerçevesinde bir albüm

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Link02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

const photos = ['#0a84ff', '#ff6b3d', '#ffd60a', '#30d158', '#bf5af2', '#ff375f', '#64d2ff', '#ff9f0a']

// An album in a frame of its own, as an app preview would be. `inline` keeps the dialog and its
// dim inside the frame (the nearest positioned box), and `modal="trap-focus"` leaves the page
// around it usable. The pane's rim bends the photos it covers: flat colour, plain DOM.
// (The frame clips instead of hiding its overflow: a box that hides it can still be scrolled,
// and focus moving to the button would scroll it by the few px its glass reaches past the edge.)
export default function Demo() {
  const [copied, setCopied] = useState(false)
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl items-end justify-center overflow-clip rounded-[28px] bg-white pb-8 text-neutral-900 dark:bg-neutral-900 dark:text-white">
      <div aria-hidden className="absolute inset-0 -z-10 flex flex-col p-5">
        <div className="flex items-baseline justify-between px-1 pb-4">
          <span className="text-lg font-semibold tracking-tight">Lisbon, May</span>
          <span className="text-sm opacity-60">8 photos</span>
        </div>
        <div className="grid flex-1 grid-cols-4 gap-3">
          {photos.map((colour) => (
            <span key={colour} className="rounded-2xl" style={{ background: colour }} />
          ))}
        </div>
      </div>
      <GlassDialog modal="trap-focus">
        <GlassDialogTrigger size="lg" icon={<HugeiconsIcon icon={Link02Icon} />} iconPosition="start">
          {copied ? 'Link copied' : 'Share album'}
        </GlassDialogTrigger>
        <GlassDialogContent inline>
          <GlassDialogTitle>Share This Album</GlassDialogTitle>
          <GlassDialogDescription>Anyone with the link can see all 8 photos. You can turn it off at any time.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Not Now</GlassDialogClose>
            <GlassDialogClose variant="solid" onClick={() => setCopied(true)}>
              Copy Link
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

## Uzun içerik

Pano hiçbir zaman kendisi kaydırılan bir kutu değildir: cam kenarının biraz dışına çizilir ve kaydırma kutusu onu keserdi. Pano ekrandan uzun olmayan bir sütundur; bu yüzden kayması gereken bölüme `min-h-0 overflow-y-auto` ver, başlığı ve eylemleri onun dışında tut. Uzun bir formda bu bölüm alanları saran bir kutudur, alt satır ondan sonra gelir: doğrudan panonun içindeki bir GlassForm ya da sütun olan kendi formun (`flex flex-col`) o zaman butonlarını görünür tutar.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean, details) => void` | — | `GlassDialog` üzerinde: dialog'u kendin yönet ya da kendi durumunu tutsun. `details.reason` neden değiştiğini, `details.returnValue` onu neyin kapattığını söyler. |
| `alert` | `boolean` | `false` | Bir uyarı dialog'u: her zaman kiplidir, dışarı basmak onu kapatmaz, odak ilk Close parçasında başlar ve rolü `alertdialog` olur. Controller'ı `createAlertDialogController()` ya da `createConfirm()` ile gelir. |
| `modal` | `boolean \| 'trap-focus'` | `true` | `true`: sayfa etkisizdir ve kaymaz. `trap-focus`: Tab panoda kalır, sayfa kaymaya ve basışları almaya devam eder. `false`: sayfanın yanında duran, karartısız bir pano. |
| `dismissible` | `boolean` | `true` | Escape ve dışarı basmanın onu kapatıp kapatmadığı. Formda kaydedilmemiş değişiklik varken `false`; o zaman `onDismissAttempt` birinin denediğini bildirir. |
| `controller` | `DialogController` | — | `createDialogController()` ile oluşturulur: dialog'u her yerden açıp kapatır ve dışındaki tetikleyicileri ona bağlar. |
| `GlassDialogTrigger material / size / icon / iconPosition / tint / pull` | `GlassButton props` | — | Tetikleyici bir GlassButton'dır: varsayılan olarak berrak cam, `md`. |
| `GlassDialogTrigger asChild` | `boolean` | `false` | Tetikleyiciyi bir GlassButton yerine tek çocuğuna (kendi butonun, bir `GlassButtonGroupItem`) koyar. |
| `GlassDialogTrigger shortcut` | `string` | — | Onu açan tuşlar, `mod+k` biçiminde (Apple platformlarında Command, diğerlerinde Control). |
| `GlassDialogContent dim` | `number` | `0.3` | Panonun arkasında sayfanın ne kadar karardığı, 0–1. `0` onu olduğu gibi bırakır. |
| `GlassDialogContent tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | Panonun camı, Card'daki gibi: rengin sayfayı ne kadar örttüğü, ne kadar buzlandığı (px) ve ince ayarlar. |
| `GlassDialogContent inline` | `boolean` | `false` | Panoyu ve karartısını sayfanın üstü yerine dialog'u saran konumlandırılmış kutunun içinde tutar. |
| `GlassDialogContent initialFocus / finalFocus` | `string \| Element \| () => Element` | — | Açılırken odağın gittiği yer (varsayılan: odaklanabilir ilk öğe) ve kapandıktan sonra gittiği yer (varsayılan: önceden neredeyse). |
| `GlassDialogContent className` | `string` | — | Pano için sınıflar: varsayılan olarak `w-[min(28rem,calc(100%-2rem))]` (uyarıda `20rem`), `rounded-[38px]`, `px-[22px] pt-[23px] pb-3.5`, `gap-4`. |
| `GlassDialogIcon` | `className` | — | Başlığın üstünde, baş kenarında bir ikon: uygulamanın işareti ya da panonun konusunun bir simgesi. |
| `GlassDialogTitle / GlassDialogDescription` | `className` | — | Dialog'u adlandırır ve ne için olduğunu söyler. Pencereye sığmayacak kadar uzun bir açıklama kayar. |
| `GlassDialogFooter stack` | `boolean` | — | Yanıtlar, önce Cancel yazılır. Bir ya da iki tanesi satırı eşit genişlikte paylaşır; üç tanesi ya da sığmayan iki tanesi ana eylem en üstte olacak biçimde alt alta dizilir. `true` her zaman alt alta dizer, `false` üçünü bir satırda tutar. |
| `GlassDialogClose variant` | `'quiet' \| 'solid' \| 'destructive'` | `'quiet'` | Panonun kendi tonunda yumuşak bir buton (Cancel ve diğer bütün yanıtlar), Apple'ın mavisiyle (systemBlue) ana eylem ya da ziyaretçinin yok etmeye niyetlenmediği bir şeyi yok eden yanıt için yumuşak buton üstünde Apple'ın kırmızısıyla (systemRed) sözcükler. Dialog'u kapatır; `onClick` o sırada çalışır. |
| `GlassDialogClose type / value / action` | `'submit' / string / () => unknown` | — | `type="submit"` kendisini saran `<form method="dialog">` formunu gönderir. `value`, `returnValue` olarak bildirilir. Promise döndüren bir `action`, sonuçlanana kadar dialog'u açık, butonu beklemede tutar. |

## Erişilebilirlik

- Adını başlığından, açıklamasını açıklama parçasından alan kipli bir `dialog` (`alert` ile bir `alertdialog`): ona her zaman bir `GlassDialogTitle` ver.
- Açılırken odak panoya geçer ve Tab içinde kalır; sayfanın geri kalanı etkisizdir ve kaymaz.
- Escape, dışarı basma ve her Close parçası onu kapatır; odak tetikleyiciye ya da önceden neredeyse oraya döner. Uyarı dialog'unu dışarı basmak kapatmaz.
- Yalnız ikonlu tetikleyici ya da Close parçası `aria-label` ister.
- Hareketi azalt açıksa pano yalnızca belirir. WebGL2 yoksa düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/dialog
