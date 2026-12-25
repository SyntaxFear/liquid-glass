# GlassPasswordInput

> Sonunda bir göz duran cam bir alanda parola. Göze bas, noktalar birbiri ardına harfe dönüşür; yeni bir parola için altında bir gösterge ve kural listesi durur.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the eye: it opens, and the dots turn into letters, one after another. Press it again and they
// turn back. Write a password of your own and the meter under it goes along.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="password" className="w-80">
        <GlassFieldLabel>New password</GlassFieldLabel>
        <GlassPasswordInput size="lg" strength defaultValue="Kestrel-over-9-hills" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Şunun için**

- Giriş yapmak: parola yöneticisinin doldurduğu, tek başına alan.
- Yeni bir parola seçmek; `strength`, `rules` ya da ikisiyle.

**Şunun için değil**

- Mesajla gelen bir kod ya da PIN: OTP Input kullan.
- Yalnızca gizli görünen metin, örneğin kopyalanacak bir API anahtarı: kopyalama düğmesiyle Input Group kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/password-input.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> Davranış (yerel alan, yerinde kalan imleç, Caps Lock, form gönderilirken parolanın yeniden gizlenmesi) UI SDK'nın Password Input'undan gelir; bu yüzden Password Input `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

<GlassField name="password">
  <GlassFieldLabel>Password</GlassFieldLabel>
  <GlassPasswordInput required className="w-full" />
  <GlassFieldError match="valueMissing">Enter your password.</GlassFieldError>
</GlassField>
```

Göze basıldığında alan bir kez değişir; dönüşen, üstündeki bir resimdir ve sayfadaki hiçbir betik onu okuyamaz. Yoldayken yeniden basarsan olduğu yerden geri döner. Form gönderilirken ve sayfadan çıkılırken parola yeniden gizlenir. Caps Lock açıkken alan bunu söyler. Yapıştırmaya her zaman izin verilir.

## Örnekler

### Kurallar

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

const rules = [
  { label: '12 characters or more', test: /.{12}/ },
  { label: 'A number', test: /\d/ },
  { label: 'No part of your email', test: (password: string) => password !== '' && !/noor|ortiz/i.test(password) },
]

// Write a password: each rule is ticked as it is met. Save before all of them are, and the ones that
// are left turn red. The caret in the field, turn on Caps Lock: the field says so.
export default function Demo() {
  return (
    <GlassForm className="min-h-[21rem] max-w-80 self-center" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="email">
        <GlassFieldLabel>Email</GlassFieldLabel>
        <GlassInput type="email" autoComplete="username" defaultValue="noor.ortiz@example.com" clearable={false} className="w-full" />
      </GlassField>
      <GlassField name="password">
        <GlassFieldLabel>New password</GlassFieldLabel>
        <GlassPasswordInput required rules={rules} className="w-full" />
        <GlassFieldError match="valueMissing">Choose a password.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Your password is changed." className="ps-4" />
        <GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="ms-auto">
          Save
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

Bu örnek ayrıca şunları kullanır: Form.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/form.json
```

`rules` içindeki her kural karşılandıkça işaretlenir. Birine uymayan parola gönderilmez: alan sallanır, kalan kurallar kırmızıya döner. Her şeyden önce uzunluk iste.

`strength` alanın altına bir gösterge koyar: dört adım ve bir sözcük. `scorePassword` kaba bir ölçüdür: tahmin edilecek ne kadar şey olduğunu sayar; yaygın sözcüklere, yıllara ve `4321` gibi dizilere az puan verir. Sızmış parolaların listesi onda yoktur. İstersen `score`'a zxcvbn gibi bir kütüphanenin fonksiyonunu ver; her durumda sunucunda da kontrol et.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `strength` | `boolean` | `false` | Alanın altında bir gösterge: dört adım ve bir sözcük. |
| `score` | `(password: string) => number` | `scorePassword` | Parolanın ne kadar güçlü olduğu, 1'den 4'e; söylenecek bir şey yoksa 0. |
| `strengthLabels` | `[string, string, string, string]` | `['Weak', 'Fair', 'Good', 'Strong']` | Dört adımın sözcükleri. Sayfanın dilinde yaz. |
| `strengthLabel` | `string` | `'Password strength'` | Ekran okuyucunun göstergeye verdiği ad. |
| `rules` | `{ label: string; test: RegExp \| ((password: string) => boolean) }[]` | — | Parolada bulunması gerekenler; yazılırken işaretlenen bir liste. Bir kurala uymayan parola gönderilmez. |
| `metLabel` | `string` | `'met'` | Karşılanan bir kuraldan sonra ekran okuyucunun söylediği. |
| `unmetLabel` | `string` | `'not met'` | Karşılanmayan bir kuraldan sonra söylediği. |
| `toggleLabel` | `string` | `'Show password'` | Gözün erişilebilir adı. Gerisini basılı olması söyler. |
| `capsLockLabel` | `string` | `'Caps Lock is on'` | Caps Lock açıkken alanda yazan; dar bir alanda yalnızca işareti görünür. |
| `value / defaultValue / onValueChange` | `UI SDK Password Input` | — | Kontrollü alan için parola ya da başladığı değer; ve değişiklik, nedeniyle birlikte. |
| `visible / defaultVisible / onVisibleChange` | `boolean` | — | Gösterilip gösterilmediği: senin denetiminde ya da başlangıçtaki hâli; ve değişiklik, nedeniyle birlikte (`toggle-press`, `form-submit`…). |
| `autoComplete` | `string` | `'current-password'` | Parola yöneticileri için. `strength` ya da `rules` varken `new-password` olur. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px yükseklik, Input gibi. |
| `shake` | `boolean` | `true` | Parola kontrolden geçemeyince Input gibi iki yana sallanır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `name / form` | `string` | — | Parola formla bu adla gönderilir; bir GlassField'ın `name`'i de bunu yapar. |
| `disabled / readOnly / required` | `boolean` | `false` | Yerel bir input'taki gibi. Salt okunur olanı da gösterilebilir. |
| `controller` | `PasswordInputController` | — | `createPasswordInputController()` ile: onu her yerden okur, ayarlar, gösterir ve gizler. |
| `className` | `string` | — | Bütünün üzerinde: genişliği (varsayılan 18rem) ve alanın köşeleri. |
| `inputClassName` | `string` | — | İçindeki yerel input'un üzerinde. |
| `…` | `input props` | — | Diğer her yerel prop input'a gider: `aria-label`, `placeholder`, `onBlur`… |

## Erişilebilirlik

- Tek bir yerel parola alanı; adını bir GlassField etiketinden ya da `aria-label`'dan alır. Göz, parola gösterilirken basılı kalan bir düğmedir; üzerinde Boşluk ya da Enter odağı orada bırakır.
- Kurallar alanı betimler; her biri karşılanıp karşılanmadığını söyler. Göstergenin sözcüğü, yazma durunca bir kez okunur.
- Renk hiçbir zaman tek işaret değildir: göstergenin sözcüğü, kuralın işareti vardır.
- Hareketi azalt açıksa harfler doğrudan yerindedir; WebGL2 yoksa düz, buzlu bir alandır.

Source: https://liquidglasskit.vercel.app/tr/docs/password-input
