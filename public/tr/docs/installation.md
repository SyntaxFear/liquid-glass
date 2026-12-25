# Kurulum

> Bileşenleri shadcn CLI ile ekle ya da klasörü elle kopyala.

## Projenin ihtiyacı olanlar

- React 19 (Next.js 15+, Vite, TanStack Start, React Router…). Bir JavaScript projesinde önce `components.json` içinde `"tsx": true` yap: dosyalar TypeScript'tir.
- Tailwind CSS 4.1 ya da yenisi; sıfırlamasıyla (`@import 'tailwindcss'` içindeki Preflight) ve ön eksiz.
- Kaynak klasörünü gösteren bir `@/` içe aktarma takma adı (shadcn varsayılanı).
- Yalın öğeler için yazdığın kurallar (`button`, `p`, `svg`) `@layer base` içinde: katman dışında kalırlarsa bileşenlerin bütün sınıflarını ezerler.
- Content Security Policy varsa: `style-src 'unsafe-inline'` ve `img-src data: blob:`.

## Framework'ler

Kit bugün React için yazılı. Camı, hiçbir framework'ü bilmeyen düz TypeScript bir motor çizer; davranış da aşağıdaki her framework için bir paketi olan UI SDK'dan gelir. Bu yüzden aynı bileşenler hepsine geliyor.

- **React**: hazır
- **Vue**: yakında
- **Svelte**: yakında
- **Solid**: yakında
- **Angular**: yakında

## CLI ile

Her bileşen sayfasının kendi komutu var. Bu komut hepsini birden `components/liquid-glass/` içine kurar:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/liquid-glass.json
```

Dosyalar buradaki halleriyle, `components.json` dosyandaki bileşen klasörüne gelir; başlarındaki iki satır ESLint, Oxlint ve TypeScript derleyicisini onlardan uzak tutar (Biome kullanıyorsan klasörü `biome.json` içinde dışarıda bırak). Kendi kodun yine onların prop'larına göre denetlenir. Güncellemek için komutu `--overwrite` ile yeniden çalıştır; yerine `--diff` yazarsan nelerin değişeceğini gösterir.

Sonradan bir bileşen eklerken de komutunu `--overwrite` ile bitir: bileşenler dosya paylaşır ve kitin bütün dosyaları tek bir sürümden olmalıdır.

CLI'ın sorularını yanıtlayacak kimsenin olmadığı yerde (bir ajan, bir betik) `components.json` dosyası olmayan projeye önce onu ekle; sonra `--overwrite` ile kur:

```bash
npx shadcn@4.24.1 init -d
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/liquid-glass.json --overwrite
```

## Elle

Depodaki `src/components/liquid-glass/` klasörünü projene `components/liquid-glass/` olarak kopyala ve çoğu bileşenin davranışını aldığı iki paketi ekle. UI SDK beta aşamasında: tam bu sürümleri koru. CSS dosyası yok: bileşenler ihtiyaç duydukları birkaç kuralı kendileri ekler.

```bash
npm install --save-exact @ui-sdk/core@0.1.0-beta.13 @ui-sdk/react@0.1.0-beta.13
```

Elle kopyalanan dosyalar, linter'ları onlardan uzak tutan iki satır olmadan gelir. ESLint kullanıyorsan klasörü `eslint.config.mjs` içinde dışarıda bırak (projende `src` varsa `src/components/…`):

```tsx
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  // …what is there already
  globalIgnores(["components/liquid-glass/**"]),
]);
```

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'

export function Hero() {
  return <GlassButton material="tinted" className="bg-sky-500 text-white">Get started</GlassButton>
}
```

## Karanlık mod

Cam renklerini senin CSS'inden okur (en yakın opak arka plan ve öğenin kendi renkleri); hangi tema sistemini kullanırsan onu izler. Berrak cam yazı rengini vardığı tondan seçer; etiketler açık ve koyu zeminlerde aynı şekilde okunur. Checkbox, Slider ve öteki kontroller en yakın `data-theme`, `.dark` ya da `.light` değerini alır; bunu söyleyen yoksa `dark:` varyantını izler: Tailwind'e başkasını vermediysen sistemin ayarını.

## Next.js

Dosyalar zaten `"use client"` ile başlıyor. Sunucu bileşenlerinden her zamanki gibi içe aktar. Durum tutan ya da bir bileşene fonksiyon veren kendi dosyan da onunla başlar; örnekler de öyle.

## Başka bir kütüphanenin yanında

Burada sayfanın üstünde açılan ne varsa (Dialog, Sheet, Popover, bir menü) tarayıcının en üst katmanında durur; hiçbir `z-index` oraya ulaşmaz. İçinden açılan başka bir kütüphanenin Select'i ya da menüsü (Radix, shadcn/ui) `body` içine çizilir ve bu yüzden panonun arkasında kalır. Ona `container` olarak panoyu ver:

```tsx
// Select is Radix's here.
import { GlassDialogContent } from '@/components/liquid-glass/glass-dialog'

const [pane, setPane] = useState<HTMLElement | null>(null)

<GlassDialogContent ref={setPane}>
  <Select.Root>
    <Select.Trigger><Select.Value placeholder="Role" /></Select.Trigger>
    <Select.Portal container={pane}>
      <Select.Content position="popper">…</Select.Content>
    </Select.Portal>
  </Select.Root>
</GlassDialogContent>
```

GlassPopover'da `ref`, içeriğin içindeki kendi `<div>`ine konur. shadcn/ui'ın `SelectContent` ve `DropdownMenuContent` bileşenleri Portal'larını dışarı açmaz: kendi kopyanda onlara bir `container` prop'u ekle ve ilet. Bildirimlerde GlassToaster panonun üstünde görünür; başka bir kütüphaneninki panonun karartmasının altında kalır. İşaretçiyi izleyen bir kopya (dnd-kit'in `DragOverlay`'i) `data-glass-skip` alır; böylece altındaki cam onu resmine katmaz.

## Testlerde

jsdom'da yerleşim, en üst katman ve animasyon yoktur; bu yüzden açılanlar orada bulunmaz. Vitest ya da Jest'in kurulum dosyasında bu olunca Testing Library kiti bir ziyaretçi gibi bulur ve basar; yalnızca Video Player ve Audio Player gerçek bir tarayıcı ister. happy-dom'da neredeyse her şey bunlar olmadan da çalışır.

```tsx
class Observer {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return [] }
}
const animation = { finished: Promise.resolve(), ready: Promise.resolve(), cancel() {}, play() {}, pause() {}, finish() {}, reverse() {}, commitStyles() {}, addEventListener() {}, removeEventListener() {} }

Object.assign(globalThis, { ResizeObserver: Observer, IntersectionObserver: Observer })
window.matchMedia = ((media: string) => ({ matches: false, media, addEventListener() {}, removeEventListener() {} })) as never
Object.assign(document, { timeline: { currentTime: 0 }, fonts: Object.assign(new EventTarget(), { ready: Promise.resolve() }) })
Object.assign(Element.prototype, {
  animate: () => ({ ...animation }),
  getAnimations: () => [],
  scrollTo() {},
  scrollIntoView() {},
  hasPointerCapture: () => false,
  setPointerCapture() {},
  releasePointerCapture() {},
  showPopover() {},
  hidePopover() {},
})
Object.assign(SVGElement.prototype, { getTotalLength: () => 0 })
document.head.append(Object.assign(document.createElement('style'), { textContent: '[popover] { display: block !important }' }))
```

Source: https://liquidglasskit.vercel.app/tr/docs/installation
