# GlassStepper

> Uzunca bir işin adımları ve neresinde olduğun. İlerleyince ayrıldığın adımda bir onay işareti kendini çizer, bir tüp de sonraki adıma kadar dolar.

```tsx
'use client'

import { useState } from 'react'

import { GlassStepper, GlassStepperNext, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

const names = ['Address', 'Delivery', 'Payment', 'Review']

// Press Next: the check draws itself, the tube fills, and the next step lights as the fill gets there.
// Press a step that is done to go back to it. On the last one Next places the order, which finishes
// it too (`done`). On a phone only the current step has its name.
export default function Demo() {
  const [step, setStep] = useState('Delivery')
  const [placed, setPlaced] = useState(false)
  const last = step === 'Review'
  return (
    <GlassStepper
      aria-label="Checkout"
      steps={names.map((name) => ({ value: name, label: name, done: placed || undefined }))}
      value={step}
      onValueChange={(next) => {
        setStep(next)
        setPlaced(false)
      }}
      className="max-w-xl"
    >
      <div className="mt-10 flex justify-center gap-3">
        <GlassStepperPrevious />
        <GlassStepperNext onClick={last ? () => setPlaced(true) : undefined}>{placed ? 'Order placed' : last ? 'Place order' : 'Next'}</GlassStepperNext>
      </div>
    </GlassStepper>
  )
}
```

**Şunun için**

- Sırayla yapılan, üç ile altı parçalı bir iş: ödeme, kurulum, uzun bir form.
- Bilinen aşamalardan kendi kendine geçen bir şey: yoldaki bir sipariş.

**Şunun için değil**

- Parçalarla sayılmayan, ölçülen bir iş: Progress kullan.
- Herhangi bir sırayla bakılabilen görünümler: Tabs kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/stepper.json
```

## Kullanım

```tsx
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

const steps = [
  { value: 'address', label: 'Address' },
  { value: 'payment', label: 'Payment', description: 'Card or cash' },
  { value: 'review', label: 'Review' },
]

<GlassStepper steps={steps} value={step} onValueChange={setStep} aria-label="Checkout">
  <GlassStepperPanel value="address">…</GlassStepperPanel>
  <GlassStepperPanel value="payment">…</GlassStepperPanel>
  <GlassStepperPanel value="review">…</GlassStepperPanel>
  <GlassStepperPrevious />
  <GlassStepperNext onClick={() => form.validate(step)} />
</GlassStepper>
```

Geçerli adımdan önceki her adım bitmiştir ve bitmiş bir adıma basarak ona dönülür; ilerideki adımlara, `linear={false}` değilse, Next ile varılır. İş bu kadar basit değilse adım bunu `done`, `error` ya da `disabled` ile kendi söyler. `GlassStepperNext`'in `onClick`'i önce çalışır: `false` ya da onu getiren bir Promise döndürürsen adım yerinde kalır. Son adımda yalnızca `onClick` çalışır; işi bitirmenin yeri orasıdır. Next ve Back birer GlassButton'dır ve UI SDK'ya (`@ui-sdk/core` ve `@ui-sdk/react`) ihtiyaç duyar; kurulum komutu onu, bileşenin yazıldığı tam sürümle ekler.

## Örnekler

### Dikey, her adımın altında içeriğiyle

```tsx
'use client'

import { useState } from 'react'

import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

const steps = [
  { value: 'name', label: 'Name the team', description: 'It can be changed later' },
  { value: 'people', label: 'Invite people', description: 'They get an email' },
  { value: 'start', label: 'First project' },
]

// Each panel opens under its own step, and the tube beside it grows with it. Next waits for a name:
// its `onClick` returns `false` while there is none.
export default function Demo() {
  const [name, setName] = useState('')
  const [missing, setMissing] = useState(false)
  return (
    <div className="flex min-h-[23rem] w-full max-w-sm flex-col">
      <GlassStepper aria-label="New team" orientation="vertical" steps={steps.map((step) => ({ ...step, error: step.value === 'name' && missing }))}>
        <GlassStepperPanel value="name" className="flex flex-col items-start gap-4">
          <GlassInput
            aria-label="Team name"
            placeholder="Studio Amara"
            className="w-full"
            value={name}
            onValueChange={(next) => {
              setName(next)
              setMissing(false)
            }}
          />
          <GlassStepperNext
            size="sm"
            onClick={() => {
              setMissing(!name.trim())
              return !!name.trim()
            }}
          />
        </GlassStepperPanel>
        <GlassStepperPanel value="people" className="flex flex-col items-start gap-4">
          <GlassInput aria-label="Email" type="email" placeholder="yuki@example.com" className="w-full" />
          <div className="flex gap-2">
            <GlassStepperPrevious size="sm" />
            <GlassStepperNext size="sm">Invite</GlassStepperNext>
          </div>
        </GlassStepperPanel>
        <GlassStepperPanel value="start" className="flex flex-col items-start gap-4">
          <p className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">{name.trim() || 'The team'} is ready. Start with an empty project, or bring one along.</p>
          <GlassStepperPrevious size="sm" />
        </GlassStepperPanel>
      </GlassStepper>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Input.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/input.json
```

`orientation="vertical"` ile adımlayıcının doğrudan çocuğu olan her `GlassStepperPanel` kendi adımının altında açılır, yanındaki tüp de onunla büyür. Paneller kapalıyken sayfada kalır, içlerine yazılanlar kaybolmaz; `keepMounted={false}` onları çıkarır.

### Yalnızca okumak için

```tsx
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'

// Nothing to press: with a `value` and no `onValueChange` it only shows how far a thing has come. A
// step with an `error` asks to be looked at again.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-12">
      <GlassStepper
        aria-label="Order 4118"
        value="way"
        color="#34a853"
        steps={[
          { value: 'packed', label: 'Packed', description: 'Mon 9:12' },
          { value: 'way', label: 'On its way', description: 'With Kwame' },
          { value: 'home', label: 'At the door', description: 'Today by 6' },
        ]}
      />
      <GlassStepper
        aria-label="Order 4121"
        size="sm"
        value="customs"
        steps={[
          { value: 'packed', label: 'Packed' },
          { value: 'customs', label: 'Customs', description: 'A form is missing', error: true },
          { value: 'way', label: 'On its way' },
          { value: 'home', label: 'At the door' },
        ]}
      />
    </div>
  )
}
```

`value` var, `onValueChange` yoksa hiçbir şeye basılmaz: bir siparişin nereye geldiğini gösterir. `error` adımın yuvasını kırmızıya çevirir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `steps` | `{ value, label, description?, done?, error?, disabled? }[]` | — | Adımlar, sırasıyla. `done`, "geçerli adımdan öncekilerin hepsi" kuralını geçersiz kılar; `error` yeniden bakılmasını ister, `disabled` olan atlanır. |
| `value / defaultValue` | `string` | — | Geçerli adım ya da başladığı adım (varsayılan olarak ilki). |
| `onValueChange` | `(value) => void` | — | Basılan ya da Next ve Back ile gidilen adımla çağrılır. `value` varken bu verilmezse hiçbir şeye basılmaz. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Yan yana ya da alt alta, her adımın paneli kendi altında. |
| `linear` | `boolean` | `true` | İlerideki adımlara basılamaz: onlara Next ile varılır. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 24, 28 ya da 36 px'lik yuvalar. |
| `color` | `string` | `'#1e6ef4'` | Yuvalar ve dolgu: hex, `rgb()` ya da adlandırılmış bir renk; CSS değişkeni olmaz. |
| `doneLabel` | `string` | `'Completed'` | Bitmiş bir adımın adından sonra okunur. |
| `errorLabel` | `string` | `'Needs attention'` | `error`'u olan bir adımın adından sonra okunur. |
| `GlassStepperPanel value` | `string` | — | Ait olduğu adım: o adım geçerliyken görünür. Yan yana dizilişte adımların 24 px altında başlar (kendi `pt-*` sınıfın onun yerini alır). |
| `GlassStepperPanel keepMounted` | `boolean` | `true` | Başka bir adım geçerliyken onu, içine yazılanlarla birlikte sayfada tutar. |
| `GlassStepperNext` | `GlassButton props` | — | Sonraki adıma geçer. `onClick`'i adımı yerinde tutabilir (`false`) ya da bekletebilir (bir Promise). Promise sürerken yazısının yerinde bir spinner durur. Son adımda `type="submit"` formu gönderir. Kendi `bg-*` rengini ya da `material="clear"` vermezsen Apple'ın mavisidir. İçine başka bir şey yazmazsan Next der. |
| `GlassStepperPrevious` | `GlassButton props` | — | Önceki adıma döner. İçine başka bir şey yazmazsan Back der. |

## Erişilebilirlik

- `aria-label` ile adlandırılan sıralı bir liste; geçerli adım `aria-current="step"` ile işaretlenir, bitmiş olan bunu adından sonra söyler.
- Basılabilen bir adım Tab sırasında bir butondur; ötekiler durak değildir. Adım değişince yenisinin adı okunur; Next ve Back sonlarına geldiklerinde odağı korur, bir panelin içindeyken de açılan panele verir.
- 480 px'ten dar bir kapta yatay adımlayıcı yalnız geçerli adı gösterir; ekran okuyucu yine hepsini okur.
- Hareketi azalt açıksa işaret, dolgu ve paneller hemen yerindedir. WebGL2 yoksa yuvalar ve tüp düz CSS'tir.

Source: https://liquidglasskit.vercel.app/tr/docs/stepper
