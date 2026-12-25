# GlassAccordion

> Her biri bir karta açılan cam haplardan bir liste: hap, diğerleri yer açarken eni ve boyuyla içeriğini taşıyan bir karta büyür; yukarı ve aşağı düğmeleri karttan karta geçer. Ayrılan karolardan bir blok da öbür biçimidir.

```tsx
'use client'

import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'

const COLS = 15
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const pillars = [
  { value: 'shahada', title: 'Shahada', text: 'The testimony that there is no god but Allah, and that Muhammad is His messenger.' },
  { value: 'salah', title: 'Salah', text: 'Five prayers a day, at dawn, noon, afternoon, sunset and night, facing the Kaaba.' },
  { value: 'zakat', title: 'Zakat', text: 'One fortieth of the savings held for a year, given to those in need.' },
  { value: 'sawm', title: 'Sawm', text: 'The fast of Ramadan: no food or drink from dawn until sunset, for a month.' },
  { value: 'hajj', title: 'Hajj', text: 'The pilgrimage to Mecca, once in a lifetime for those who are able to make it.' },
]

// Press a pill: it grows into a card with its text while the others make room. The arrows step
// from card to card without closing one; the cross, or Escape, hands the card back to its pill.
// Behind them, only the Press demo's fine grid on the page's own colour, centred on the list:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <GlassAccordion className="flex h-[34rem] max-w-xl items-center gap-4 px-4 sm:gap-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(15,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-5">
        <GlassAccordionPrevious aria-label="Previous pillar" />
        <GlassAccordionNext aria-label="Next pillar" />
      </div>
      <GlassAccordionList aria-label="The five pillars of Islam">
        {pillars.map((pillar) => (
          <GlassAccordionItem key={pillar.value} value={pillar.value}>
            <GlassAccordionTrigger>{pillar.title}</GlassAccordionTrigger>
            <GlassAccordionContent>
              <p>
                <span className="font-medium">{pillar.title}.</span> {pillar.text}
              </p>
            </GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordionList>
      <GlassAccordionClose aria-label="Close" className="absolute end-4 top-4" />
    </GlassAccordion>
  )
}
```

**Şunun için**

- Teker teker bakılacak, her birinin söyleyecek birkaç satırı olan kısa bir liste: İslam'ın beş şartı, tanıtım sayfasında bir ürünün özellikleri, bir görselin yanında bir turun adımları.
- Sorular ve cevaplar, bir ayarlar sayfasının bölümleri, bir siparişin ayrıntıları: karoları kullan (`variant="tiles"`).

**Şunun için değil**

- Aynı şeyin, biri hep görünen görünümleri arasında geçiş: Tabs kullan.
- Eylemler ya da seçilecek bir değer: Menu, Dropdown Menu ya da Select kullan.
- Herkesin okuması gereken içerik: onu bir basışın arkasına saklama.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/accordion.json
```

> Davranış (hangi öğelerin açık olduğu, klavye, başlıklar, ARIA, sayfada bul) UI SDK'dan gelir; bu yüzden Accordion `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'

<GlassAccordion>
  <GlassAccordionPrevious />
  <GlassAccordionNext />

  <GlassAccordionList>
    <GlassAccordionItem value="salah">
      <GlassAccordionTrigger>Salah</GlassAccordionTrigger>
      <GlassAccordionContent>Five prayers a day, facing the Kaaba.</GlassAccordionContent>
    </GlassAccordionItem>
    <GlassAccordionItem value="sawm">
      <GlassAccordionTrigger>Sawm</GlassAccordionTrigger>
      <GlassAccordionContent>The fast of Ramadan, from dawn until sunset.</GlassAccordionContent>
    </GlassAccordionItem>
  </GlassAccordionList>

  <GlassAccordionClose />
</GlassAccordion>
```

Kapalıyken her öğe etiketi kadar geniş bir haptır; tek satıra sığmayan etiket iki ya da daha çok satır olur, hap da o kadar uzar. Birine bas; 0,45 saniyede (`tempo="quick"` ile 0,3 saniyede, geri küçülürken 0,25 saniyede) eni ve boyuyla birlikte bir karta büyür, üstündeki ve altındaki haplar yer açar. Etiketi hemen çekilir; içerik, kartta ona yer açılınca biraz yükselerek gelir. Başka bir hapa bas; ikisi yer değiştirir. Hareket Chánh Đại'nin Apple Accordion'ından (MIT) alındı ve motorun karesinde yazılıyor; böylece her hapın camı, hapın o karedeki boyutuyla çizilir.

Bir kartı Escape, `GlassAccordionClose` ya da başka birini açmak kapatır: açıkken kendi etiketi görünmez. `GlassAccordionPrevious` ve `GlassAccordionNext` kartı kapatmadan üstteki ya da alttaki öğeyi açar, devre dışı öğeleri atlar. Üç düğme yalnızca bir kart açıkken görünür ve onları sınıflarla sen yerleştirirsin; gerekmiyorsa hiç koyma. Öğeler `GlassAccordionList` içine girer; bir kart en çok 400 px genişliğindedir ve accordion'un 80 px eksiğinden geniş olmaz. `value` ve `onValueChange` hangi kartın açık olduğunu söyler (UI SDK'nın tuttuğu gibi bir liste); listenin yanında ona eşlik eden bir şey göstermek için.

Haplar, sayfanın üstüne açılan her şeyin camını taşır; Dialog'un panosu da onlardan biri: %60 ton (beyaz, koyu sayfada siyah), 10 px buz ve sayfayı kenarın hemen yanında büken bir kenar. Bu yüzden accordion'u bir şeyin üstüne koy: bir görsel, renkli bir bölüm, yazı dolu bir sayfa. `GlassAccordion` üzerindeki `tint`, `blur` ve `optics` kendi değerini kurar; yazı da camın tonunu izler.

## Karolar

### Ayrılan karolardan bir blok (variant="tiles")

```tsx
'use client'

import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const questions = [
  {
    value: 'hours',
    question: 'When does the fast begin and end?',
    answer: 'It begins at dawn, with the call to the fajr prayer, and ends at sunset, with the call to maghrib.',
  },
  {
    value: 'excused',
    question: 'Who may leave the fast?',
    answer: 'The sick and the traveller may leave it and make up the days later. Those who cannot fast at all feed a person in need for each day.',
  },
  {
    value: 'fitr',
    question: 'What is zakat al-fitr?',
    answer: 'A small charity given for every member of the household before the Eid prayer, so that no one goes without on the day of Eid.',
  },
  {
    value: 'zakat',
    question: 'How is zakat worked out?',
    answer: 'One fortieth of the savings above the nisab that have been held for a lunar year.',
  },
]

// Press a question: its tile steps away from the block, its corners round, and its height springs
// open a little past its size while the answer clears from a blur. Press another and the two
// move together. Behind the tiles, only the Press demo's fine grid on the page's own colour,
// centred on them: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassAccordion variant="tiles" defaultValue={['hours']} className="max-w-md">
        {questions.map((item) => (
          <GlassAccordionItem key={item.value} value={item.value}>
            <GlassAccordionTrigger>{item.question}</GlassAccordionTrigger>
            <GlassAccordionContent>{item.answer}</GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordion>
    </div>
  )
}
```

`variant="tiles"` sorular ve cevaplar için olan accordion'dur. Öğeleri accordion'un kendi çocuklarıdır; liste ve düğme yoktur. Kapalıyken karolar tek bir blok gibi birbirine yaslanır: yalnızca dış köşeleri yuvarlaktır. Bir soruya bas; karosu komşularından 10 px uzaklaşır, dört köşesi de yuvarlanır, ona bakan köşeler de onunla yuvarlanır. Boyu, kendini onda bir kadar aşıp oturan bir yayla açılır; kapanırken dinlenme boyunun o kadar altına çöküp geri gelir. Cevap 2 px bulanıklıktan netleşerek belirir. Açık karoya basmak onu kapatır; `bounce={false}` boyun kendini aşmadan oturmasını sağlar.

```tsx
<GlassAccordion variant="tiles" defaultValue={['hours']}>
  <GlassAccordionItem value="hours">
    <GlassAccordionTrigger>When does the fast begin and end?</GlassAccordionTrigger>
    <GlassAccordionContent>From dawn until sunset.</GlassAccordionContent>
  </GlassAccordionItem>
  <GlassAccordionItem value="fitr">
    <GlassAccordionTrigger>What is zakat al-fitr?</GlassAccordionTrigger>
    <GlassAccordionContent>A charity given before the Eid prayer.</GlassAccordionContent>
  </GlassAccordionItem>
</GlassAccordion>
```

## Birden fazlası açık

Aynı anda tek öğe açıktır. `multiple` birkaçının açık kalmasına izin verir: her hap kendi kartıdır, açık her karo da ayrı durur. `collapsible={false}` her zaman bir öğeyi açık tutar. `value` ve `onValueChange` onu yönetir; değer her zaman açık öğelerin listesidir.

```tsx
const [open, setOpen] = useState(['profile'])

<GlassAccordion variant="tiles" multiple value={open} onValueChange={setOpen}>
  <GlassAccordionItem value="profile">…</GlassAccordionItem>
  <GlassAccordionItem value="billing">…</GlassAccordionItem>
  <GlassAccordionItem value="team" disabled>…</GlassAccordionItem>
</GlassAccordion>
```

## Sayfanın bulabildiği içerik

Kapalı içerik sayfadan çıkar. `keepMounted` onu gizli olarak HTML'de tutar; betik çalıştırmayan bir tarayıcı botu da onu okur. `hiddenUntilFound` ayrıca tarayıcının sayfada bul özelliğinin metnini bulmasına izin verir; bulduğunda öğe açılır. İkisini de bütün öğeler için `GlassAccordion` üzerinde ya da tek bir `GlassAccordionContent` üzerinde ver.

> Hız: yukarıdaki önizlemede Varsayılan / Hızlı seçimi var. Hızlı, Emil Kowalski'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo('quick')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | `GlassAccordion` üzerinde: `quick`: bir kart 0,45 saniye yerine 0,3 saniyede açılır, 0,25 saniyede kapanır; karolar daha sert bir yayla hareket eder (Emil Kowalski'nin süreleri). Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız. |
| `variant` | `'pills' \| 'tiles'` | `'pills'` | Her biri bir karta açılan haplar ya da biri açılsın diye ayrılan karolardan bir blok. |
| `value / defaultValue / onValueChange` | `string[] / string[] / (value: string[], details) => void` | — | `GlassAccordion` üzerinde: açık öğelerin değerleri. Onları kendin yönet ya da accordion kendi durumunu tutsun. |
| `multiple` | `boolean` | `false` | Aynı anda birkaç öğenin açık olup olamayacağı. |
| `collapsible` | `boolean` | `true` | Açık öğenin kapanıp kapanamayacağı. `false` birini açık tutar. |
| `disabled` | `boolean` | `false` | Bütün öğelerin açılıp kapanmasını durdurur. `GlassAccordionItem` üzerinde: o öğeyi. |
| `bounce` | `boolean` | `true` | Karolar: boyun oturmadan önce kendini biraz aşıp aşmadığı. |
| `tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | Cam, Card'daki gibi: rengin sayfayı ne kadar örttüğü, ne kadar buzlandığı (px) ve ince ayarlar. |
| `keepMounted / hiddenUntilFound` | `boolean` | `false` | Kapalı içeriği gizli olarak sayfada tutar; sayfada bul onu açabilir. Tek öğe için `GlassAccordionContent` üzerinde de verilir. |
| `controller` | `AccordionController` | — | `createAccordionController()` ile oluşturulur: öğeleri her yerden açar, kapatır ve değiştirir (`open(value)`, `closeAll()`). |
| `GlassAccordionList className` | `string` | — | Haplar: öğelerin dizildiği sütun (`flex flex-col items-start gap-3`). |
| `GlassAccordionItem value` | `string` | — | Öğeyi accordion'un `value` değerinde adlandırır; yukarı ve aşağı düğmeleri yalnızca değeri olan öğelere geçer. `onOpenChange` açılmadan ya da kapanmadan önce çalışır. |
| `GlassAccordionItem className` | `string` | — | Hap (köşeleri 28 px; boyutu harekete aittir) ya da karo (varsayılan `px-6`; 18 px köşeleri ve açık karonun çevresindeki 10 px harekete aittir) için sınıflar. |
| `GlassAccordionTrigger / GlassAccordionContent className` | `string` | — | Etiket (hapınki: `h-14 ps-3.5 pe-8 text-base font-medium`) ve içerik (kartınki: `p-7 text-base`) için sınıflar. |
| `GlassAccordionPrevious / Next / Close` | `button props` | — | Haplar: kitin kendi `GlassButton`'ı, 36 px diskler olarak. `className` onları yerleştirir, `aria-label` kendi dilinde adlandırır (varsayılan `Previous`, `Next`, `Close`), `children` ikonun yerini alır. |

## Erişilebilirlik

- Her etiket bir başlığın (`h3`) içindeki bir `<button>`'dır; `aria-expanded` ve `aria-controls` taşır. İçeriği, adını etiketten alan bir `region`'dır.
- Haplar: kart açılırken odak karta geçer; Escape ya da Close onu hapa geri verir. Yukarı ve aşağı düğmeleri odağı tutar, böylece yeniden basmak adımlamayı sürdürür; uçta kaldırılmazlar, `aria-disabled` olurlar.
- Karolar: Tab sorudan soruya geçer; Enter ve Space açıp kapatır.
- Kapalı içerik sayfanın dışındadır ya da `keepMounted` ile gizlidir; kapalıyken okunmaz ve odaklanmaz.
- Hareketi azalt açıksa kart ya da karo boyutunu bir anda alır, içerik yalnızca belirir. WebGL2 yoksa haplar ve karolar düz, buzlu panellerdir.

Source: https://liquidglasskit.vercel.app/tr/docs/accordion
