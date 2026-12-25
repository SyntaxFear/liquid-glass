# Ekran kurmak

> Camdan bütün bir ekranın kuralları: nereye konur, her satıra tek boy, ikonlar, boşluklar ve bitirmeden önce bakılacak bir liste.

Her bileşen sayfası tek bir camı tek başına gösterir. Gerçek bir ekranda (bir editör, bir pano, bir ayarlar sayfası) aynı anda pek çoğu durur ve yerleşim senindir: paneller, ızgara ve boşluklar kendi düz işaretlemen. Boylar ve cam butonlar arasındaki 8 px kitindir, her zaman geçerlidir. Boşluklar başlangıç değeridir: projenin bir boşluk ölçeği varsa onun değerlerini kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/liquid-glass.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

## Üç yüzey

Kit üç tür cam çizer. Varsayılan `hybrid` ortada buzlu ve sakindir, bu yüzden üstünde yazı okunur; kenarı berraktır ve arkasını büker. Işığı imlecin olduğu yandan gelir. Koyu sayfada ışığı `liquid` camının ışığıdır. `liquid` baştan sona berraktır, kenarı parlaktır. `frosted` kenarına kadar sütlüdür ve Card'ın varsayılan camıdır; Card ayrıca `clear` olabilir. Tabs ve Tab Bar'ın üstünde gezen mercek `hybrid` ve `liquid` camda berraktır. Yalnız cam değişir; hareket, klavye ve prop'lar aynı kalır. Bütün uygulama için bir kez ver ya da tek bir bileşene kendi `surface` değerini ver: Button, Action Button, Button Group, Tabs, Tab Bar, Card, Select, Dropdown Menu, Popover, Menu, Search ve Input alıyor; onlar gibi yapılan kontroller de öyle: öteki alanlar ve seçiciler, Toggle, Split Button, Toolbar, Menubar, Pagination. Bunlardan açılan yüzeyler, Dialog gibi, kendi buzlu camında kalır ve Card'ın çerçevesini taşır; öteki bileşenlerin tek bir camı var. `tint`, `blur` ve `optics` `liquid` içindir: bunlardan birini verdiğin bileşen, kendi `surface` değeri ya da bir sağlayıcı başka bir şey demedikçe `liquid` kalır. `hybrid`'in de üzerine kurulduğu `frosted` yüzeyinin optiği açık kaynak `unzoid/liquid-glass` projesinden (MIT) taşındı.

```tsx
import { GlassSurfaceProvider } from '@/components/liquid-glass/glass-surface'

<GlassSurfaceProvider surface="liquid">
  <App />
</GlassSurfaceProvider>
```

## Cam kontrollerde, içeriğin altında tek bir sakin panel

Butonlar, araç çubuğu, sekmeler, kaydırıcı ve menü camdır. Onları taşıyanların (kenar çubuğu, denetçi, zaman çizelgesi) her biri tek bir sakin paneldir: bir `GlassPanel` ya da kendi arka planı ve kenarlığı olan düz bir öğe; asla her satıra ayrı bir cam değil. `GlassCard` renk ya da hareket üstünde duran küçük bir içerik kartıdır, asla yerleşim kutusu değil. `GlassActionButton` ekranda bir tane olsun: ekranın var olma sebebi olan eylem için.

## Berrak cama bükecek bir şey ver

Berrak cam arkasındakini gösterir: renk, görsel, yazı, şekiller. Düz, boş bir panelin üstünde gri bir hap gibi okunur; orada `material="tinted"` ile bir `bg-*` sınıfı kullan. Zemin senin DOM'undan boyanır: arka plan renkleri, doğrusal ve dairesel gradyanlar, görseller, yazı ve satır içi SVG. Tek bir gradyandan oluşan bir maske de (bir kenardaki sönme) görülür. Cam gölgeleri, `::before`/`::after` öğelerini, konik gradyanları, diğer maskeleri, döndürmeyi ve CSS filtrelerini görmez.

## Her satıra tek boy

Bir kontrol satırı 40 ya da 48 px boyundadır ve içindeki her şey o boyu veren `size`'ı alır. Sıklığı `size` ile kur; ölçekleyerek ya da yüksekliği ezerek değil.

- 40 px'lik satır: `GlassButton`, `GlassActionButton`, `GlassButtonGroup` ve `GlassTabs` `md` boyda (varsayılanları), `GlassSlideToConfirm` `sm` boyda. Her alan ve seçici (`GlassInput`, `GlassCombobox`, `GlassDatePicker`…) ile Button ve Button Group gibi yapılanlar (`GlassToggle`, `GlassToolbar`, `GlassMenubar`, `GlassPagination`…) `GlassButton` ile aynı boylardadır.
- 48 px'lik satır: aynı dördü `lg` boyda, `GlassSlideToConfirm` `md` boyda, bir de 48 px olan ve `size` almayan `GlassSelect` ile `GlassSearch`. İçinde select ya da arama olan satır 48 px'lik satırdır; alanlardan oluşan 40 px'lik bir satırda `size` alan `GlassNativeSelect` ya da `GlassCombobox` kullan.
- Sıkışık, 32 px'lik satır: `GlassButton`, `GlassActionButton` ve `GlassButtonGroup` `sm` boyda. `GlassTabs` `sm` boyda 36 px'tir; `GlassFilters` ise ötekilerden bir basamak alçaktır: `md` boyda 32, `lg` boyda 40 px.
- `Switch` (22, 28, 36 px) ve `Checkbox` (18, 22, 28 px) satırın ortasında durur. `GlassSlideToConfirm` kabının genişliğini doldurur; `RangeSlider` ile `Progress` de öyle, en çok 448 px'e kadar; `GlassSelect`, `className` bir genişlik vermedikçe (`w-full`) 256 px enindedir, `GlassSearch` enini `className`'den alır.

## Eylemlere ikon, seçimlere kelime

Kit ikon getirmez: araç çubuğu kurmadan önce bir ikon seti kur. Örnekler Hugeicons kullanır (`@hugeicons/react` ile `@hugeicons/core-free-icons`), `<HugeiconsIcon icon={PlayIcon} />` diye yazılır; satır içi SVG olan her set çalışır. Oynatma ve düzenleme eylemleri (oynat, atla, geri al, yinele, böl, yakınlaştır) ikondur ve her biri bir `aria-label` taşır. Kullanıcının okuduğu seçimler (sekmeler, seçenekler, ana eylem) kelime kalır. `GlassButton` ikonunu `icon` ile alır; tek başına ikon `md` boyda `className="w-10 !px-0"` olur. İkonun boyunu bileşen kurar: asla kendin verme.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { PlayIcon, Redo02Icon, ScissorsIcon, SkipBackIcon, SkipForwardIcon, Undo02Icon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass/glass-button-group'

// Good: one 40 px row. Actions that belong together share a group, icons carry the
// actions, the action that cannot run is disabled, and one tinted button is the main action.
export function Toolbar() {
  return (
    <header className="flex h-14 items-center gap-2 px-4">
      <span className="text-sm font-semibold">Untitled project</span>
      <GlassButtonGroup aria-label="Transport" className="mx-auto">
        <GlassButtonGroupItem aria-label="Back 2 seconds"><HugeiconsIcon icon={SkipBackIcon} /></GlassButtonGroupItem>
        <GlassButtonGroupItem aria-label="Play"><HugeiconsIcon icon={PlayIcon} /></GlassButtonGroupItem>
        <GlassButtonGroupItem aria-label="Forward 2 seconds"><HugeiconsIcon icon={SkipForwardIcon} /></GlassButtonGroupItem>
      </GlassButtonGroup>
      <GlassButtonGroup aria-label="Edit">
        <GlassButtonGroupItem aria-label="Undo"><HugeiconsIcon icon={Undo02Icon} /></GlassButtonGroupItem>
        <GlassButtonGroupItem aria-label="Redo" disabled><HugeiconsIcon icon={Redo02Icon} /></GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupItem aria-label="Split"><HugeiconsIcon icon={ScissorsIcon} /></GlassButtonGroupItem>
      </GlassButtonGroup>
      <GlassButton material="tinted" className="bg-blue-600 text-white">Export</GlassButton>
    </header>
  )
}
```

```tsx
// Bad: words where icons belong, three heights in one row, buttons 4 px apart (they melt),
// a button faded by hand, a badge holding a sentence and an empty strip in the middle.
<header className="flex items-center gap-1 px-2">
  <GlassBadge>draft · saved</GlassBadge>
  <div className="flex-1" />
  <GlassButton size="sm">Undo</GlassButton>
  <GlassButton size="lg">Redo</GlassButton>
  <GlassButton className="opacity-40">Split</GlassButton>
</header>
```

## Boşlukla grupla, tek ölçekte

- Kendi ölçeğin yoksa buradan başla: bir satırın kontrolleri arasında 8 px, satırlar arasında 12 px, panelin içinde 16 px dolgu, paneller arasında 12 px. İki grup arasındaki boşluk, grubun içindekinin en az iki katıdır.
- Aralarında 6 px'ten az kalan iki cam buton tek gövdede erimeye başlar. Ölçeğin ne derse desin ayrı butonları 8 px ya da daha uzak tut; birbirine ait eylemler yan yana durmak yerine tek bir `GlassButtonGroup` içine girer.
- Bir panelin her etiketi, değeri ve kontrolü panelin iki kenarına oturur: etiket baştaki kenara, değer sondakine. İkisinin arasında yüzen kontrol yanlış yerde durur gibi görünür.

## Ekranı doldur

Sütunlar en alta kadar uzar ve her biri kendi içinde kayar; içeriğinin bittiği yerde biten panel altında bir boşluk bırakır. Üstteki çubuk doludur: bir ucunda ad, öbür ucunda eylemler, ikisinin arasında ekranın ana kontrolü.

```tsx
// Good: the page is as tall as the viewport, the row under the bar takes what is left
// (minmax(0, 1fr), so a long list scrolls instead of pushing the page) and every panel scrolls inside itself.
<div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)]">
  <Toolbar />
  <main className="grid min-h-0 grid-cols-[280px_minmax(0,1fr)_320px] gap-3 p-3">
    <aside className="min-h-0 overflow-auto rounded-2xl border border-white/10 bg-white/5 p-4">{/* media */}</aside>
    <section className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto] gap-3">{/* preview, timeline */}</section>
    <aside className="min-h-0 overflow-auto rounded-2xl border border-white/10 bg-white/5 p-4">{/* inspector */}</aside>
  </main>
</div>
```

## Rozete tek kelime

`GlassBadge` 22'ye 64 px'tir ve yazısı camın içinden durmadan akar. Cama bütün olarak sığan tek, kısa bir kelime içindir ("Yeni", "Beta": altı harf kadar). Daha uzunu hiçbir an tek parça görünmez: söyleyecek daha çok şeyi olan durum ("Taslak · kaydedildi") senin kendi düz öğendir.

## Açılanı, taşıdığına göre seç

- Bir form alanının değeri, birkaçından biri (bir karışım modu, bir rol): `GlassSelect`.
- Bir butondan ya da bir `GlassButtonGroup`'un üç noktasından çıkan birkaç düz eylem: `GlassDropdownMenu`.
- Onay ya da radyo öğeleri, gruplar, kısayollar, alt menüler ya da belli bir yöne açılması gereken menü: `GlassMenu`.
- Tek bir kontrol hakkında biraz daha fazlası, çevresindeki sayfa kullanılır kalırken: `GlassPopover`.
- Bütün sayfanın beklediği bir iş: `GlassDialog`.

## Bitirmeden önce

Kurduğun şeyde bunların her birini ara. Her biri bir ekranın ilk taslağında yapılan bir hata ve düzeltmesi.

- Oynatma ya da düzenleme eyleminde kelime (`>Undo<`, `>Play<`, `>+2s<`) → `aria-label` taşıyan bir ikon.
- Aynı satırda iki ayrı `size` ya da cam bir kontrolde `h-*` ve `scale-*` → satıra tek `size`: 40 ya da 48 px.
- `GlassButton`'lar arasında `gap-1` ya da `gap-0.5` → `gap-2` ya da fazlası, ya da tek bir `GlassButtonGroup`.
- İçinde boşluk ya da altı harften fazlası olan `GlassBadge` → `GlassChip` ya da `GlassStatusDot`.
- Kullanılamayan butonda `opacity-*` → `disabled`.
- Kenar çubuğunu, denetçiyi ya da bütün sayfayı saran `GlassCard` → bir `GlassPanel` ya da düz bir panel.
- Tek düz renkli bir panelin üstünde berrak cam → `material="tinted"` ve bir `bg-*` sınıfı.
- Sütunundan kısa bir panel ya da uzun bir listenin yanında `1fr` → panelde `min-h-0`, izde `minmax(0, 1fr)`, kaydırma panelin içinde.
- Üst çubukta içi boş bir `flex-1` ara parçası → oraya ekranın ana kontrolü gelir ya da çubuk toplanır.
- Aynı satırda bir `GlassSelect` ve `md` bir buton → satır 48 px'tir: buton `lg` alır.

Source: https://liquidglasskit.vercel.app/tr/docs/layout
