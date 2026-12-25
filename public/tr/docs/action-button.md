# GlassActionButton

> Tek bir asenkron eylem için buton. Oku ayrı bir cam damlası olarak durur; basınca damla gövdeye karışır ve öyle kalır.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { RotateCcwIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// The wave in blue: deep, vivid, light and pale, as `colors` reads them.
const BLUE = ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff']

// Press it: the arrow droplet melts into the button and stays merged.
// "Start over" changes `resetKey`: the droplet splits off again and the label morphs back.
// Each new label comes in letter by letter.
// `sweep` is for the one action that changes the whole screen: on the success the page is drawn
// a little towards the button and the wave opens as a ring from the button
// (`from: 'center'`) with the kit's own settings, only its colours turned blue (`colors`).
// Give it `change` too to turn the page behind the wave; leave `sweep` out for an ordinary action.
export default function Demo() {
  const [run, setRun] = useState(0)
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassActionButton
        resetKey={run}
        size="lg"
        material="tinted"
        className="bg-[#0a6cff] text-white"
        pendingLabel="Deploying"
        successLabel="Deployed"
        onAction={() => wait(1400)}
        sweep={{ from: 'center', colors: BLUE }}
      >
        Deploy to production
      </GlassActionButton>
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="flex cursor-pointer items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
      >
        <HugeiconsIcon icon={RotateCcwIcon} className="size-3.5" />
        Start over
      </button>
    </div>
  )
}
```

**Şunun için**

- Sonucu butonun üstünde görünmesi gereken tek bir asenkron eylem: Yayınla, Gönder, Sepete ekle, Abone ol.
- Bir kez yapılınca öyle kalan eylemler: birleşmiş "Deployed ✓" sayfanın yeni durumudur.

**Şunun için değil**

- Sıradan bağlantılar ve anlık eylemler: GlassButton kullan.
- İki durum arasında gidip gelmek: GlassTabs kullan.
- Ekran başına birden fazlası: damla, ekranın hangi eylem için var olduğunu söyler.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/action-button.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

Butonun kendisi (eylem sürerken ikinci basışı almaması, meşgul durumu, odak, devre dışı bir `<fieldset>`) UI SDK'nın Button'ıdır; bu yüzden Action Button `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'

<GlassActionButton
  material="tinted"
  className="bg-neutral-900 text-white"
  pendingLabel="Deploying"
  successLabel="Deployed"
  onAction={deploy} // return the promise
>
  Deploy
</GlassActionButton>
```

## Akış

- **Boşta.** Ok, gövdeden ayrı bir cam damlası olarak durur.
- **Bas.** Damla yapışkan bir köprüyle geri uzanır ve gövdeye karışır.
- **Bekleme.** Tek gövde; etiket `pendingLabel`'a dönüşür ve okun yerinde bir döner simge, `onAction`'ın döndürdüğü söz sonuçlanana dek döner.
- **Başarı.** Hâlâ tek gövde: `successLabel` ve kendini çizen bir onay işareti. O anda cam, aynı anda hem üstüne gelinmiş hem basılmış gibi şişer, bir basışın yaktığı gibi ortasından ışır; etiketi ve onay işaretini de kendisiyle birlikte esnetir, etiket yerine geldikten bir an sonra da bırakır. `resetAfter` vermezsen öyle kalır.
- **Hata.** `onAction` hata fırlatırsa damla yeniden ayrılır, bir sonraki basışa dek etiketin yerini `errorLabel` alır ve hata `onActionError`'a gider.
- **Baştan başla.** `resetKey`'i değiştirince damla her durumdan yeniden ayrılır. Butonu `key` ile baştan kurma: o zaman birden atlar.

## Örnekler

### Başarıdan sonra sıfırlama ve başarısız bir eylem

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { PlusIcon } from '@hugeicons/core-free-icons'

import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Left: `resetAfter` splits the droplet off again after a success.
// Right: a rejected action splits it off at once, `errorLabel` says so until the next press,
// and `onActionError` gets the error.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
      <GlassActionButton
        size="lg"
        material="tinted"
        className="bg-blue-600 text-white"
        icon={<HugeiconsIcon icon={PlusIcon} />}
        pendingLabel="Adding"
        successLabel="Added"
        resetAfter={2400}
        onAction={() => wait(900)}
      >
        Add to cart
      </GlassActionButton>
      <GlassActionButton
        size="lg"
        material="tinted"
        className="bg-rose-600 text-white"
        pendingLabel="Sending"
        errorLabel="Not sent, retry"
        onAction={() => wait(900).then(() => Promise.reject(new Error('Offline')))}
        onActionError={(error) => console.warn(error)}
      >
        Send (fails)
      </GlassActionButton>
    </div>
  )
}
```

`resetAfter={2400}` ile damla, başarıdan 2,4 saniye sonra yeniden ayrılır ve bir sonraki basışa hazır olur. `icon` ile herhangi bir ikon damla olabilir; döner simge ve onay işareti hazır gelir.

## Sayfayı çeviren bir eylem

Bazı eylemler ekrandaki her şeyi değiştirir: Yayınla, Öde, Giriş yap. O tek butona `sweep` ver. Eylem sürdükçe buton `pendingLabel`'ını ve döner simgesini gösterir; eylem başarıyla bitince sayfa dalganın kalkacağı yere doğru (`from` başka bir şey demedikçe ekranın üstüne doğru) biraz çekilir, ekrandan bir renk dalgası geçer ve onun ardında başarı yerine oturmuş, sayfa da sıradaki sayfa olmuştur. Bu sayfanın başındaki butonda var; butonun altından açılan bir halka olarak (`from: 'center'`) ve kendi dört mavisiyle (`colors`): Deploy'a bas.

```tsx
<GlassActionButton
  pendingLabel="Publishing"
  successLabel="Published"
  onAction={publish}                                   // what the page waits on
  sweep={{
    change: () => router.push('/published'),           // what turns the page
    from: 'top',                                       // or bottom, left, right, center
    colors: ['#cb30e0', '#ff2d55', '#ff8d28', '#ffcc00'],
  }}
>
  Publish
</GlassActionButton>
```

Bu, butondan çağrılan Sweep'tir (`glass-sweep.ts` içindeki `sweepPage`): `onAction` sayfanın beklediği iştir, `sweep.change` de sayfayı çeviren şeydir; bir gezinme ya da bir durum güncellemesi (senin yerine hemen işlenir). `from` ve `colors` Sweep'in kendi seçenekleridir, varsayılanları `SWEEP`'ten gelir; `change` vermeden yalnızca `sweep` yazarsan bant sayfanın üstünden olduğu gibi geçer. Eylem ne kadar çabuk biterse bitsin sayfaya bükülmesi için bir buçuk saniye verilir; bu yüzden `sweep`'i o bekleyişe değen bir eyleme sakla. Başarısız olan bir eylem sayfayı çevirmeden bırakır. Dönüşün oynayamadığı yerde (hareketi azalt açıkken, WebGL ya da görünüm geçişi yokken) buton `sweep` yokmuş gibi davranır ve `change` yine çağrılır. Hareket, Sweep'in taşındığı glimm'in Publish demosundaki hareketle aynıdır (glimm.dev, MIT).

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Boştaki etiket; butonun erişilebilir adı da budur. |
| `onAction` | `() => unknown` | — | Zorunlu. Basınca çalışır; sonuçlanana dek beklemede kalmak için bir söz (promise) döndür. |
| `onActionError` | `(error) => void` | — | `onAction` hata fırlatınca çağrılır; buton boşta durumuna döner. |
| `pendingLabel` | `ReactNode` | `children` | `onAction` çalışırken etiket. |
| `successLabel` | `ReactNode` | `children` | Başarıdan sonraki etiket. |
| `errorLabel` | `ReactNode` | `children` | Bir hatadan sonra, bir sonraki basışa dek boştaki etiketin yerini alır. Neyin olmadığını ve bir basışın yeniden denediğini söylesin. |
| `resetAfter` | `number` | `0` | Başarıdan sonra yeniden ayrılmadan önceki milisaniye. `0` birleşik kalır. |
| `resetKey` | `unknown` | — | Değiştirince buton boşta durumuna döner: damla yeniden ayrılır. Süren eylemin sonucu yok sayılır. |
| `icon` | `ReactNode` | `arrow` | Damlanın boştaki ikonu. |
| `sweep` | `boolean \| { change?: () => unknown; from?: SweepFrom; colors?: string[] \| null; tune?: Partial<typeof SWEEP> }` | `false` | Başarıyla birlikte sayfayı çevirir: eylem bitince sayfa dalganın kalkacağı yere doğru biraz çekilir, sonra ekrandan bir renk dalgası geçer; başarı ve `change`'in yaptığı onun ardındadır. `from`, `colors` ve `tune` (yalnız bu çeviriş için `SWEEP` sayıları) Sweep'teki gibidir. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | GlassButton'daki gibi. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam: berrak kenarlı buzlu `hybrid`, berrak `liquid` ya da sütlü `frosted`; yalnız clear cam. Verilmezse en yakın `GlassSurfaceProvider`, o da yoksa `hybrid`; `tint` verirsen `liquid`. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Yükseklik 32, 40 ya da 48 px. |
| `…rest` | `UI SDK Button props` | — | UI SDK'nın Button'ına, oradan da `<button>`'a aktarılır: `disabled`, `focusableWhenDisabled`, `type`, `ref` ve her öznitelik (`onClick` değil: `onAction` kullan). |

## Erişilebilirlik

- Gerçek bir `<button>`; Enter ve Space eylemi çalıştırır.
- Bekleme `aria-busy` koyar; bekleme ya da bitmiş durum `disabled` yerine `aria-disabled` koyar, böylece odak butonda kalır.
- Beklerken ya da bittiğinde basmak hiçbir şey yapmaz: `onAction` yeniden çalışmaz, `type="submit"` ise formu yeniden gönderilmez.
- Bir `role="status"` bölgesi bekleme, başarı ve hata etiketlerini duyurur.
- Hareketi azalt açıksa damla ve etiketler animasyonsuz değişir, `sweep` de hiçbir şey oynatmaz: sayfa yalnızca döner.

Source: https://liquidglasskit.vercel.app/tr/docs/action-button
