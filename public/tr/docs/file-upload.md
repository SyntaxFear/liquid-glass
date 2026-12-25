# GlassFileUpload

> Dosyalar için buzlu camdan bir yuva. Üstüne bir dosya getirdiğinde cam şişer ve işaretçiye doğru eğilir; bıraktığında dosyalar altında, cam bir panelin üstünde satır satır durur, her biri kendi yolunda.

```tsx
'use client'

import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

/** A flat picture where you would have a photo: the sea, a hill and the sun. */
const picture = (sky: string, sea: string, hill: string, sun: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${sky}" d="M0 0h80v80H0z"/><circle cx="56" cy="26" r="9" fill="${sun}"/><path fill="${hill}" d="M0 58 26 30l20 22 10-9 24 21v16H0z"/><path fill="${sea}" d="M0 60h80v20H0z"/></svg>`
const file = (name: string, type: string, size: number, content = '') => new File([content.padEnd(size)], name, { type })

const papers = [
  file('Old harbour from the ferry.jpeg', 'image/svg+xml', 2_400_000, picture('#f6b38b', '#2f6f8f', '#7b4b3a', '#ffe08a')),
  file('Boarding passes, Ana and Mateo, Tbilisi to Lisbon.pdf', 'application/pdf', 312_000),
  file('Budget.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 48_000),
]

/** The server: it takes a few seconds, and loses the budget the first time. */
let lost = false
const send = (file: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
  new Promise<void>((done, fail) => {
    let share = 0
    const timer = setInterval(() => {
      share += 0.01 + Math.random() * 0.03
      if (share < 1 && !(file.name === 'Budget.xlsx' && !lost && share > 0.5)) return onProgress(share)
      clearInterval(timer)
      if (share >= 1) return done()
      lost = true
      fail('The connection was lost')
    }, 110)
    signal.addEventListener('abort', () => clearInterval(timer))
  })

// Carry files over the well: the glass swells and leans after the pointer, and its line runs. Let go,
// and they stand under it, each on its way. A long name is cut in the middle, so its ending is always
// there; × stops a file or takes it away, and Retry sends one that failed again.
// Press the well for the browser's own picker, or paste a picture while the focus is in it.
export default function Demo() {
  return <GlassFileUpload multiple accept="image/*,.pdf,.xlsx,.csv" maxSize={10_000_000} hint="Pictures, PDF and tables, up to 10 MB" upload={send} defaultValue={papers} locale="en" />
}
```

**Şunun için**

- Bir şeyle birlikte giden dosyalar: bir rezervasyonun belgeleri, fişler, bir dairenin fotoğrafları.
- Bir kişinin ya da ekibin tek resmi (`variant="avatar"`).
- Yuvaya yer olmayan bir yer: bir buton ve satırları (`variant="button"`).

**Şunun için değil**

- Bir resmin görünecek kısmını seçmek: bunun ardından Image Cropper kullan.
- Bir mesaja ait dosyalar: Attachment kullan.
- Seçilecek bir şeyi olmayan tek uzun iş: Progress kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/file-upload.json
```

> Davranış (seçici, bırakma ve yapıştırma, denetimler, formun okuduğu yerel input, listenin tuşları ve ekran okuyucuya söylenenler) UI SDK'nın File Input'undan gelir; bu yüzden File Upload `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

const send = (file: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
  new Promise<string>((done, fail) => {
    const request = new XMLHttpRequest()
    request.upload.onprogress = (event) => onProgress(event.loaded / event.total)
    request.onload = () => (request.status < 300 ? done(request.responseText) : fail('The server did not take it'))
    request.onerror = () => fail('The connection was lost')
    signal.addEventListener('abort', () => request.abort())
    request.open('POST', '/files')
    request.send(file)
  })

<GlassFileUpload
  multiple
  accept="image/*,.pdf"
  maxSize={10_000_000}
  hint="Pictures and PDF, up to 10 MB"
  upload={send}
  onUploaded={(id, file) => add({ id, name: file.name })}
/>
```

Aynı anda üç dosya gönderilir, kalanlar bekler. ×, yoldaki dosyayı durdurur (`signal`) ya da dosyayı kaldırır; başarısız olan dosyada Retry vardır ve `upload` bir metinle reddederse satırda o yazar. Bileşen sayfadan kalkınca geri kalanlar da durur. Alınmayan dosyanın adı, nedeniyle birlikte yuvanın altında yazar. Cam Input'unkidir; yuva ile alan bir formda tek bir malzeme olarak durur.

## Örnekler

### Bir formda

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'

// Without `upload` the files go with the form, under the field's name. Press Send with none: the
// field shakes and says so. Three at most, each up to 2 MB: what does not fit is named under the well
// with the reason, and what does goes in all the same. `size="sm"` is the well as one row.
export default function Demo() {
  return (
    <GlassForm
      className="max-w-96"
      onSubmit={async ({ papers }: { papers: File | File[] }) => {
        // Here they are, with every other value of the form: `papers` is a File, or an array of them.
        await new Promise((done) => setTimeout(done, 400 * [papers].flat().length))
      }}
    >
      <GlassField name="papers">
        <GlassFieldLabel>Papers for the guide</GlassFieldLabel>
        <GlassFileUpload size="sm" multiple required accept=".pdf,image/*" maxFiles={3} maxSize={2_000_000} hint="PDF or pictures, up to 2 MB" className="w-full" />
        <GlassFieldHint>Passports, insurance, the booking: three at most.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Add one paper at least.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Sent. Kofi has them now." className="ps-4" />
        <GlassFormSubmit className="ms-auto">Send</GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

Bu örnek ayrıca şunları kullanır: Form.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/form.json
```

`upload` yoksa dosyalar, bir dosya input'unda olduğu gibi formla gider: `name` ile ya da çevresindeki Field'ın adıyla. `required`, Field'ın etiketi ve hataları her alandaki gibi çalışır. İkisinden birini ver: ikisi birden verilirse her dosya iki kez gönderilir.

### Tek resim

```tsx
'use client'

import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="#f2c14e" d="M0 0h80v80H0z"/><path fill="#3b2417" d="M22 36c0-16 8-23 18-23s18 7 18 23v24H22z"/><path fill="#f1c9a5" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="#f1c9a5"/><path fill="#3b2417" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="#2f6f8f" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>',
)}`

/** The server: it takes two seconds. */
const send = (_: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
  new Promise<void>((done) => {
    let share = 0
    const timer = setInterval(() => {
      share += 0.05
      if (share < 1) return onProgress(share)
      clearInterval(timer)
      done()
    }, 100)
    signal.addEventListener('abort', () => clearInterval(timer))
  })

// One picture in a round well. Press it, or drop a picture on it: it takes the place of the one there
// is, and the rim of its glass fills while it is sent. × gives the old one back.
// The other has none yet.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-x-6 gap-y-10">
      <GlassFileUpload variant="avatar" size="lg" src={portrait} hint="Ana Beridze, guide" maxSize={5_000_000} upload={send}>
        Change Ana's picture
      </GlassFileUpload>
      <GlassFileUpload variant="avatar" size="lg" hint="A picture of the boat, up to 5 MB" maxSize={5_000_000} upload={send}>
        Choose a picture of the boat
      </GlassFileUpload>
    </div>
  )
}
```

`src` şu anki resimdir. Yenisi hemen yerine geçer ve gönderilirken camın kenarı dolar. Önce hangi kısmının görüneceğini seçtirmek için `onValueChange` içinden bir Image Cropper aç: nasıl yapıldığı onun sayfasında.

### Yalnızca bir buton

```tsx
'use client'

import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

const receipt = new File([''.padEnd(84_000)], 'Fish house, 8 May.pdf', { type: 'application/pdf' })

// Where there is no room for a well: `variant="button"` is a GlassButton and the rows under it. Files
// can be dropped on it and pasted all the same.
export default function Demo() {
  return (
    <section className="w-full max-w-sm">
      <h3 className="text-[17px] leading-6 font-semibold text-neutral-900 dark:text-white">Dinner in Batumi</h3>
      <p className="mt-0.5 mb-4 text-sm leading-5 text-neutral-600 dark:text-neutral-400">Shared by Mateo, Yuki and Ana. 186 GEL</p>
      <GlassFileUpload variant="button" multiple accept="image/*,.pdf" hint="Receipts, up to 5 MB" maxSize={5_000_000} defaultValue={[receipt]} locale="en" className="w-full" />
    </section>
  )
}
```

`list={false}` satırları kaldırır; listeyi kendin yaparsın. Parçaları `glass-file.tsx` içindedir ve bir File ya da sunucunun dosya hakkında bildiklerini alır:

```tsx
import { GlassFileName, GlassFileThumb, formatFileSize } from '@/components/liquid-glass/glass-file'

<li className="flex items-center gap-3">
  <GlassFileThumb file={{ name: ticket.name }} src={ticket.picture} />
  <div className="min-w-0">
    <GlassFileName name={ticket.name} />
    <span>{formatFileSize(ticket.size)}</span>
  </div>
</li>
```

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `upload` | `(file: File, { signal, onProgress }) => Promise<Result>` | — | Bir dosyayı gönderir. `onProgress`'e ne kadar ilerlediğini söyle (0 ile 1 arası), `signal` iptal edince dur ve dosya ulaşınca sonuçlan. Bir metinle reddederse satırın mesajı o olur. |
| `onUploaded` | `(result: Result, file: File) => void` | — | Bir dosya ulaşınca `upload`'ın döndürdüğüyle çalışır. |
| `accept` | `string \| string[]` | — | Neyin alınacağı, yerel öznitelikteki gibi: `image/*`, `.pdf`. `avatar` varsayılan olarak resim alır. |
| `multiple` | `boolean` | `false` | Birden çok dosya. Verilmezse yeni gelen öncekinin yerini alır. |
| `maxFiles` | `number` | — | Toplamda kaç tane. |
| `minSize / maxSize` | `number` | — | En küçük ve en büyük dosya, bayt olarak. |
| `validate` | `(file: File) => string \| null` | — | Kendi denetimin: döndürdüğü metin, dosyanın adından sonra yazılan alınmama nedenidir. |
| `value / defaultValue / onValueChange` | `File[]` | — | Sen tutuyorsan dosyalar ya da baştakiler; ve değişiklik, gelen ve gidenlerle birlikte (`details.added`, `details.removed`). |
| `name` | `string` | — | Form dosyaları bu adla gönderir. |
| `variant` | `'well' \| 'button' \| 'avatar'` | `'well'` | Bir yuva, yalnızca bir Button ya da tek resim için yuvarlak bir yuva. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 64 px (tek satır), 160 ya da 224'lük bir yuva; 32, 40 ya da 48'lik bir buton; 64, 96 ya da 128'lik bir resim. |
| `children` | `ReactNode` | `'Drop files here, or choose them'` | Üstünde yazan; bırakacak bir fare yoksa `Choose files`. `avatar`'da onu yalnızca ekran okuyucu söyler. |
| `hint` | `ReactNode` | — | Altında sakin bir satır: neyin alınacağı. |
| `icon` | `ReactNode` | — | Okun ya da kameranın yerine kendi ikonun. |
| `src` | `string` | — | `avatar`: şu anki resim. |
| `list` | `boolean` | `true` | Dosyaları satır satır göster. |
| `dropTarget` | `'element' \| 'document'` | `'element'` | Bırakılanların nerede alındığı: bileşenin üstünde ya da sayfanın her yerinde. |
| `pasteTarget` | `'document' \| string \| Element` | — | Yapıştırılanların başka nerede alındığı; odak içindeyken hep alınır. |
| `shake` | `boolean` | `true` | Gerekli bir dosya eksikse ya da biri alınamıyorsa Input gibi sallanır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `locale` | `string` | — | Boyutların ve yüzdelerin dili. Varsayılan: sayfanınki (`<html lang>`). |
| `dropLabel / refuseLabel` | `string` | `'Let go to add' / 'This cannot go here'` | Dosyalar üstündeyken yuvada yazan. |
| `rejectLabel` | `(file: File, reason: string) => string` | — | Bir dosyanın neden alınmadığı, senin sözcüklerinle. `reason`: `file-type`, `file-too-large`, `file-too-small`, `too-many-files` ya da `validate`'in döndürdüğü. |
| `rejectedLabel / closeLabel` | `(count: number) => string / string` | `'3 files were left out' / 'Close'` | Bunlardan birkaçının üstündeki başlık ve onları kapatan buton. |
| `waitingLabel / uploadingLabel / uploadedLabel / errorLabel` | `string` | `'Waiting' / 'Uploading' / 'Uploaded' / 'Not uploaded'` | Dosyanın durumu, satırında ve ekran okuyucu için. |
| `retryLabel / cancelLabel / removeLabel` | `string` | `'Retry' / 'Cancel' / 'Remove'` | Satırın butonları. Ekran okuyucu ardından dosyanın adını söyler. |
| `className` | `string` | — | Tamamının üzerinde: genişliği (varsayılan 24rem). |
| `wellClassName` | `string` | — | Camın üzerinde: yüksekliği (`h-64`) ve köşeleri (`rounded-*`). |
| `…` | `UI SDK File Input` | — | `required`, `disabled`, `directory`, `capture`, `form`, `onReject`, `announcement`, `controller`… |
| `GlassFileThumb file / src` | `{ name, type? } / string` | — | Dosya bir resimse kendisi, değilse türünün işareti, türün renginde. `src` sunucundaki bir resimdir. Boyutu bir sınıftır (`size-16`; varsayılan 40 px). |
| `GlassFileName name` | `string` | — | Tek satırda bir ad; yer yoksa ortasından kesilir, böylece uzantısı hep görünür. |

## Erişilebilirlik

- Yuvanın tamamı tek bir butondur: Tab ile ulaşılır, Enter ve Boşluk seçiciyi açar. Sürükleyip bırakmak hiçbir zaman tek yol değildir.
- Satırlar tek bir sekme durağı olan bir listedir: ok tuşları, Home ve End içinde gezinir, Delete ya da Backspace dosyayı kaldırır, Tab o satırın butonlarına geçer. Bir satır gidince odak sonrakindedir.
- Ekran okuyucu kaç dosyanın geldiğini, kaçının neden alınmadığını ve her birinin ne zaman ulaştığını ya da başarısız olduğunu söyler. Her çubuk, dosyasının adını taşıyan bir `progressbar`'dır.
- Hareketi azalt açıksa cam yerinde kalır ve satırlar solarak gelir; WebGL2 yoksa düz, buzlu bir yuvadır.

Source: https://liquidglasskit.vercel.app/tr/docs/file-upload
