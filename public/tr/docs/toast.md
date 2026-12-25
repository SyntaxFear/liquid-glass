# GlassToaster

> Sayfaya gelen haber: sayfa, bildirimin duracağı yere doğru içe bükülür, bildirim oradan çıkar ve sayfa kendini bırakırken dışarı bir dalga yayılır. Bildirimler en yenisinin arkasında yığılır; yığına basınca, daha az gösteren ya da hepsini temizleyen cam butonlu bir başlığın altında listeye açılır. Her bildirim kaydırılarak gönderilir.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Notification01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const NEWS = [
  { title: 'Event created', description: 'Friday, June 12 at 10:00', action: 'Undo' },
  { title: 'Message sent', description: 'To the whole design team', action: 'Undo' },
  { title: 'Hollis joined the board', description: 'They can edit the launch plan', action: 'Open' },
  { title: 'Invoice sent', description: 'Inès Moreau · $240.00', action: 'View' },
]

// Press it: at the top right of the screen the page leans in, a toast comes up out of it and a
// ripple runs out as the page lets go. Press again and the toasts pile up behind the newest.
// Press the pile and it opens into a list under its header: Show less folds it back, and the
// cross opens into Clear under the pointer. Swipe a toast down, close it from its
// corner, or wait: each leaves by itself after five seconds.
// The toaster here is the demo's own (`createToaster`), so its toasts do not mix with the page's.
// In an app, place `<GlassToaster />` once and call `toast()` from anywhere.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster())
  const count = useRef(0)
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  const notify = () => {
    const news = NEWS[count.current++ % NEWS.length]
    toast(news.title, { description: news.description, action: { label: news.action } })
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
      <GlassButton size="lg" icon={<HugeiconsIcon icon={Notification01Icon} />} iconPosition="start" onClick={notify}>
        Notify
      </GlassButton>
      <GlassToaster toaster={toast} title="Notifications" />
    </div>
  )
}
```

**Şunun için**

- Ziyaretçiden bir şey istemeyen ya da tek bir geri dönüş sunan haberler: kaydedildi, gönderildi, kopyalandı, bir Geri Al ile arşivlendi.
- Biraz süren bir işin sonucu: bir yükleme, yavaş bağlantıda bir kayıt. Tek bir bildirim yüklenir, sonra sonuca dönüşür.
- Kimsenin basmadığı bir şey: başkasından gelen bir mesaj, hesaba geçen bir ödeme.

**Şunun için değil**

- Yanıtlanması gereken bir soru: `alert` ile Dialog kullan. Bildirim kendiliğinden gider.
- Bir formun tek bir alanındaki hata: bunu alanın yanında, kalıcı olarak söyle.
- İşaretlenen her satır ya da yazılan her tuş: sayfanın içe bükülmesi bir anı işaretler, tekrarlayan bir an ise gürültüdür. Böyle bildirimleri seyrek tut ya da toaster'a `gather={false}` ver.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toast.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (kuyruk ve zamanlayıcıları, üst katman, yığının ölçüleri, kaydırma, F6 ve Escape, ekran okuyuculara duyurular) UI SDK'dan gelir; bu yüzden Toast `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

// Once, near the root of your app.
<GlassToaster />

// From anywhere: a component, a server action's callback, plain code.
toast('Event created')
toast.success('Changes saved', { description: 'Friday at 10:00' })
toast('Message archived', { action: { label: 'Undo', onAction: restore } })
```

`GlassToaster`'ı bir kez yerleştir ve `toast()`'u her yerden çağır; bildirimin id'sini döndürür. Bir bildirim gelirken, duracağı yerin etrafındaki sayfa saniyenin üçte biri boyunca o noktaya doğru içe çekilir ve etrafında bir halka hâlinde yumuşar. Yolun yarısında bildirim oradan çıkar: %80'den büyürken belirir, boyunu biraz aşar ve yerine oturur; Dialog'un panosunun yükseldiği yayla. Sonra sayfa kendini bırakır ve dışarı doğru tek bir dalga yayılıp onu yeniden düz bırakır. Bildirim, sayfanın üstüne açılan her yüzeyin (Dialog'un panosu, Popover, Menu) camını taşır: %60 ton, 10 px buz ve kapladığı sayfayı büken bir kenar; yazısı da camın tonunu izler.

Yığın, başka bir yere koymadıkça (`side`, `align`) ekranın sağ üstünde durur. Yeni bildirimler öne gelir: arkadakiler en yenisi kadar boyda, her biri biraz daha küçük durur ve onun altından 10 px taşar. Nerede durursa dursun aynı görünür, en yenisi üstte, ötekiler altında: ekranın altında yığın yerinin üstüne oturur, en yeni bildirimi altındakiler yukarı kaldırır. Yığına bas ya da klavyenin odağını içine taşı; bir bildirim merkezindeki gibi listeye açılır: her bildirim bir öncekinin altında, listenin adını (`title`) ve iki küçük cam butonu taşıyan bir başlığın altında. Başlığın satırı arkasındaki sayfayı yalnızca buzlar, bildirimlerin kendi bulanıklığıyla: ton yok, çizgi yok, bükme yok, kenar yok. Buzun başladığı bir yer yoktur: satırın epey dışında hiçten başlar, adın altında bildirimlerin bulanıklığının iki katına varır; böylece ad, listenin örttüğü her şeyin üstünde okunur ve arkasında bir kart durmaz. Daha az göster listeyi yeniden yığına katlar. Öbürü bir çarpıdır; işaretçi üstündeyken Temizle'ye açılır, o sırada Daha az göster bir oka katlanır; basınca bütün bildirimleri kapatır. Sözcükleri sen çevirirsin (`labels`), `expanded` yığını hep liste tutar, tek bildirimi kalan liste kendiliğinden kapanır. İşaretçi ya da odak yığındayken zamanlayıcılar bekler. Bir bildirim beş saniye sonra gider (`duration`, ms olarak, tek bir bildirimde ya da `createToaster` ile oluşturulan bir toaster'da; `Infinity` onu tutar). Durduğu kenara ya da hizalandığı uca doğru kaydırılabilir; cam, sayfanın elindeki resminin üstünde parmağı izler. Köşesindeki kapatma düğmesi işaretçi üstündeyken görünür. Bildirim nasıl kapatılırsa kapatılsın, bir bildirimin yaptığı gibi durduğu yerde gider: saniyenin yedide biri içinde yazısı bulanıklaşarak kaybolur, cam da hafifçe büyürken solar; cam daha gitmeden sayfa arkasında net görünür. Kaydırılan bildirim de yana giderken aynı biçimde gider.

## Türler ve promise'ler

`toast.success`, `.info`, `.warning`, `.error` ve `.loading` bildirimin türünü belirler: tür kendi ikonunu getirir ve bildirimin nasıl duyurulacağına karar verir (hata araya girer, diğerleri bir duraklamayı bekler). `toast.promise()` yükleniyor bildirimi gösterir ve promise sonuçlanınca aynı bildirimi sonuca çevirir; her mesaj bir metin ya da açıklaması ve eylemi olan seçeneklerdir. Yükleniyor bildirimi güncellenene ya da kapatılana kadar kalır.

### Bütün türler ve bir promise

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** An upload that takes two seconds, and fails every second time. */
let uploads = 0
const upload = () => new Promise<void>((resolve, reject) => setTimeout(++uploads % 2 ? resolve : () => reject(new Error('Network error')), 2000))

// Each type brings its own icon, and says how the toast is announced: an error interrupts a
// screen reader, the others wait for a pause. `toast.promise` shows one toast that loads, then
// turns into the result in place: saved the first time, failed the second, with a way to retry.
// The stack stands at the bottom of the screen, at its end (`side`, `align`).
// Behind the buttons, only the Press demo's fine grid on the page's own colour, centred on them:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster())
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  const send = () => {
    toast.promise(upload, {
      loading: 'Uploading photos…',
      success: { title: 'Photos uploaded', description: '12 photos added to Summer trip' },
      error: { title: 'Upload failed', description: 'Check your connection and try again.', action: { label: 'Retry', onAction: send } },
    })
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
      <div className="flex max-w-sm flex-wrap justify-center gap-3">
        <GlassButton onClick={() => toast.success('Changes saved')}>Success</GlassButton>
        <GlassButton onClick={() => toast.info('A new version is ready', { description: 'Reload the page to use it.' })}>Info</GlassButton>
        <GlassButton onClick={() => toast.warning('Storage is almost full')}>Warning</GlassButton>
        <GlassButton onClick={() => toast.error('Changes not saved', { description: 'You are offline. Reconnect, then try again.' })}>Error</GlassButton>
        <GlassButton onClick={send}>Promise</GlassButton>
      </div>
      <GlassToaster toaster={toast} side="bottom" align="end" />
    </div>
  )
}
```

## Eylemler

Bir `action`, bildirimin sonunda duran yumuşak bir haptır; Geri Al gibi. `href` verilirse bir bağlantı olur. Basınca `onAction` çalışır ve bildirim kapanır; ondan dönen bir Promise, sonuçlanana kadar bildirimi açık, butonu beklemede tutar. Bir `cancel`, eylemin yanında düz yazı duran ve yalnızca kapatan ikinci bir butondur (kendi çizdiğin bildirimde `GlassToastClose`). `onDismiss` bildirimin neden kapandığını söyler (`timeout`, `swipe`, `close-press`, `escape-key`, `action`); `dismissible: false` ise kendi butonuyla yanıtlanması gereken bir bildirimden kaydırmayı, Escape'i ve köşedeki düğmeyi alır.

```tsx
const id = toast('Message archived', {
  action: { label: 'Undo', onAction: async () => { await restore() } },
  onDismiss: ({ reason }) => console.log(reason),
})

toast.update(id, { title: 'Message restored', type: 'success' })
toast.dismiss(id) // or toast.dismiss() for every toast
```

## Kendi bildirimin

Toaster'ın çocukları her bildirimi çizer. `GlassToast` cam panodur; içine `GlassToastTitle`, `GlassToastDescription`, `GlassToastAction` ve `GlassToastClose` koy, yanlarına da kendinden ne istersen. Boş bırakılan her parça, içinde bulunduğu bildirimin metnini gösterir. `icon`, türün ikonunun yerine bir avatar ya da bir uygulamanın işaretini koyar; bildirimin başka neye ihtiyacı varsa `data` içinde gelir. `side` ve `align` yığını yerleştirir: `top` ya da `bottom`, ve `start`, `center` ya da `end`; sayfa, yığın nerede duruyorsa oraya doğru bükülür.

### Ekranın altında mesajlar

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Mail01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { createToaster, GlassToast, GlassToastAction, GlassToastDescription, GlassToastTitle, GlassToaster } from '@/components/liquid-glass/glass-toast'

type Sender = { initials: string; color: string }

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const MESSAGES = [
  { title: 'Hollis Grant', description: 'Can you review the draft before noon?', data: { initials: 'HG', color: '#2563eb' } },
  { title: 'Inès Moreau', description: 'The invoice went out this morning.', data: { initials: 'IM', color: '#db2777' } },
  { title: 'Tomás Rey', description: 'Lunch at one? The usual place.', data: { initials: 'TR', color: '#059669' } },
]

// A toast of your own: the toaster's children render each toast, and whatever else it needs
// comes in `data`. Here every message carries its sender, drawn as a disc of flat colour before
// the text, and the stack stands at the bottom of the screen, in the middle: the page leans in
// towards it there. Swipe a message down to dismiss it.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster({ duration: 8000 }))
  const [replied, setReplied] = useState('')
  const count = useRef(0)
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  const receive = () => {
    const message = MESSAGES[count.current++ % MESSAGES.length]
    toast({ ...message, action: { label: 'Reply', onAction: () => setReplied(message.title) } })
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl flex-col items-center justify-center gap-4">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassButton size="lg" icon={<HugeiconsIcon icon={Mail01Icon} />} iconPosition="start" onClick={receive}>
        New message
      </GlassButton>
      <p aria-live="polite" className="h-5 text-sm text-neutral-500 dark:text-neutral-400">
        {replied && `Replying to ${replied}`}
      </p>
      <GlassToaster toaster={toast} side="bottom" align="center" aria-label="Messages">
        {(item) => {
          const sender = item.data as Sender
          return (
            <GlassToast
              icon={
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white" style={{ background: sender.color }}>
                  {sender.initials}
                </span>
              }
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <GlassToastTitle />
                <GlassToastDescription />
              </div>
              <GlassToastAction />
            </GlassToast>
          )
        }}
      </GlassToaster>
    </div>
  )
}
```

## Sayfanın içe bükülmesi

Bükülme, `glass-gather.ts` içindeki `gatherPage()`'dir ve glimm'in sayfa efektinden (glimm.dev, MIT) taşındı: sayfayı bir noktanın etrafında daha dışarıdan okuyan toplanma, etrafındaki bulanıklık halkası ve dalganın tepesiyle çukuru onundur, kendi sayılarıyla; yalnız halka bir bildirim için daha geniştir: glimm'in 16 px'lik bulanıklığı yerine 40 px (Sweep'in bükülmesi 16'da kalır). glimm sayfanın kendisini hareket ettirir; bu HTML-in-Canvas ister (Chrome 157 ve sonrası). Bu ise sayfanın, kitin kendi `dom-snapshot`'ının çizdiği bir resmini hareket ettirir; yani WebGL2 olan her yerde çalışır. Resim yalnızca bildirimin etrafındaki alanındır ve bir kez çekilir (yalnızca içinde kendi kendine hareket eden bir şey varken, 120 ms'de bir yeniden); yalnızca sayfayı oynattığı yerde görünür: başka her yerde, öncesinde ve sonrasında, altındaki sayfa sayfanın kendisidir. Kaydırma ya da yeniden boyutlandırma onu hemen bırakır. Kendine ait bir renk bandı taşımaz.

```tsx
// The page stays still: toasts only come up.
<GlassToaster gather={false} />

// The lean by itself, for something of your own that arrives (a point of the viewport, CSS px).
import { gatherPage } from '@/components/liquid-glass/glass-gather'

gatherPage({ x: 640, y: 80 })

// The lean alone, for a page that waits on something it was asked for: you say how far in it is
// (0 to 1 is a toast's own lean; up to 2 is further in) and when it ends. `keep` is left as it
// is while the page leans in around it. The ripple is yours to run too: where its crest is, as a
// share of the field (0 to 1), and how strong.
import { leanPage } from '@/components/liquid-glass/glass-gather'

const page = leanPage({ x: 640, y: 400 }, { keep: button })
page?.lean(1)
page?.ripple(0.4, 1)
page?.end()
```

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `toast(message, options) / toast(options)` | `(…) => string` | — | Bir bildirim gösterir ve id'sini döndürür. `toast.success`, `.info`, `.warning`, `.error` ve `.loading` türü belirler; `toast.promise(promise, { loading, success, error })` bir promise'i izler; `toast.update(id, options)` birini değiştirir, `toast.dismiss(id?)` birini ya da hepsini kapatır. |
| `title / description` | `ReactNode` | — | Bir bildirimde: ana mesaj ve altındaki ayrıntı. |
| `duration` | `number` | `5000` | Bir bildirimde ya da `createToaster({ duration })` içinde: ne kadar göründüğü, ms. `Infinity` kapatılana kadar tutar. İşaretçi ya da odak yığındayken ve sayfa gizliyken zamanlayıcılar bekler. |
| `action` | `{ label, onAction?, href?, dismiss? }` | — | Bir bildirimde: bir şey yapan bir buton, Geri Al gibi. `onAction`'dan dönen Promise, sonuçlanana kadar bildirimi açık tutar; `href` onu bağlantı yapar. |
| `cancel / dismissible / onDismiss` | `{ label, onCancel? } / boolean / (details) => void` | — | Bir bildirimde: onu yalnızca kapatan bir buton, ziyaretçinin onu kapatıp kapatamayacağı (varsayılan `true`) ve kapanma nedenini veren bir geri çağırma; `details.cancel()` onu tutar. |
| `id / type / priority / data` | `string / ToastType / 'polite' \| 'assertive' / unknown` | — | Bir bildirimde: kendi id'in (gösterilmekte olan bir id'ye sahip bildirim yerinde güncellenir), türü, nasıl duyurulduğu ve kendi çizimin için başka her şey. |
| `GlassToaster side / align` | `'top' \| 'bottom' / 'start' \| 'center' \| 'end'` | `'top' / 'end'` | Yığının durduğu yer: varsayılan olarak sağ üst köşe. İki kenarda da en yenisi üstte durur, ötekiler altından görünür. Kenara doğru kaydırmak bildirimi kapatır; ortalanmamışsa hizalandığı uca doğru kaydırmak da. |
| `GlassToaster gather` | `boolean` | `true` | Bildirim gelirken sayfa ona doğru içe bükülür, bırakırken dalgalanır. `false` sayfayı yerinde bırakır. |
| `GlassToaster maxVisible / expanded` | `number / boolean` | `3 / false` | Aynı anda kaç bildirimin göründüğü (gerisi zamanlayıcıları durmuş hâlde bekler) ve yığının hep liste olup olmadığı (başlığında o zaman Daha az göster olmaz). |
| `GlassToaster title / labels` | `ReactNode / { less?: string; clear?: string; close?: string }` | `— / { less: 'Show less', clear: 'Clear', close: 'Close' }` | Açık listenin adı, başlığının başında (verilmezse yalnızca iki buton) ve o butonların üstündeki sözcükler ile bir bildirimin köşesindeki çarpının adı (`close`), sayfanın dilinde. |
| `GlassToaster offset` | `number` | `16` | Yığının ekran kenarlarından uzaklığı, px. |
| `GlassToaster toaster` | `Toaster` | — | `createToaster()` ile oluşturulur: kendi bildirimleri olan ikinci bir toaster için ikinci bir kuyruk. |
| `GlassToaster shortcut / aria-label` | `string \| null / string` | `'F6' / 'Notifications'` | Odağı yığına ve geri taşıyan tuş (`null` kapatır) ve bölgenin adı: sayfanın dilinde ver. |
| `GlassToaster tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | Bildirimlerin camı, Card'daki gibi: rengin sayfayı ne kadar örttüğü, ne kadar buzlandığı (px) ve ince ayarlar. |
| `GlassToaster children` | `(toast, item) => ReactNode` | — | Her bildirimi `GlassToast` ve parçalarıyla çizer. Verilmezse bildirim ikonunu, başlığını, açıklamasını, vazgeç butonunu ve eylemini gösterir. |
| `GlassToast icon` | `ReactNode` | — | Yazının önünde, türün ikonu yerine duran şey. `null`: hiçbir şey. |
| `GlassToast className` | `string` | — | Pano için sınıflar: varsayılan olarak `rounded-[22px]`. |
| `GlassToastTitle / GlassToastDescription` | `children, className` | — | Bildirimin başlığı ve açıklaması; çocukları yoksa bildirimin kendi metni. Pencereden uzun bir açıklama kayar. |
| `GlassToastAction onAction / dismiss` | `(event, details) => unknown / boolean` | — | Eylemin butonu. `onAction` bildirimin kendisininkinin yerine çalışır; `dismiss={false}` sonrasında bildirimi açık tutar. |
| `GlassToastClose action` | `() => unknown` | — | Bildirimi kapatan düz yazı bir buton. Önce `action` çalışır; ondan dönen Promise, sonuçlanana kadar bildirimi açık tutar. |

## Erişilebilirlik

- Her bildirim bir canlı bölge üzerinden, odağı almadan bir kez duyurulur: kibarca, hata ise hemen. Mesajları kısa tut; kalması gerekene `duration: Infinity` ver.
- Bildirimi olduğu sürece yığın, Notifications adlı bir yer işaretidir: `aria-label`'ı sayfanın dilinde ver.
- F6 odağı en yeni bildirime ve geri taşır, klavyenin odağı girince yığın listeye açılır; Tab başlığın butonları, bildirimler ve butonları arasında gezer, Escape odaktaki bildirimi kapatır. Yığına kipli bir dialog'un üstündeyken de ulaşılır.
- İşaretçi ya da odak yığındayken, sayfa gizliyken ve penceresi etkin değilken zamanlayıcılar bekler.
- Hareketi azalt açıksa sayfa yerinde kalır ve bildirim yalnızca belirir. WebGL2 yoksa düz, buzlu bir paneldir ve sayfa yine yerinde kalır.

Source: https://liquidglasskit.vercel.app/tr/docs/toast
