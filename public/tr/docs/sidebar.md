# GlassSidebar

> Bir uygulamanın yan tarafındaki gezinme: gruplar hâlinde bağlantılar, sayıları ve altlarındaki bağlantılarla. Yerini koruyan ikonlardan bir şeride katlanır; telefonda bir paneldir.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, CargoShipIcon, InboxIcon, Invoice01Icon, Route01Icon, Settings01Icon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarHeader, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarMenuSub, GlassSidebarMenuSubButton, GlassSidebarMenuSubItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

const work = [
  { name: 'Inbox', icon: InboxIcon, count: 12 },
  { name: 'Calendar', icon: Calendar03Icon },
  { name: 'Routes', icon: Route01Icon, routes: ['Porto to Bergen', 'Batumi to Varna', 'Kobe to Busan'] },
]
const office = [
  { name: 'Crew', icon: UserGroupIcon },
  { name: 'Invoices', icon: Invoice01Icon, count: 3 },
  { name: 'Settings', icon: Settings01Icon },
]

// Press another page and the highlight slides there. Then fold it: with the button in the page, with
// ⌘B, or by its edge, which can be pressed and dragged. The icons keep their place, and each says its
// name when the pointer rests on it. On a phone the button brings it in from the side.
export default function Demo() {
  const [at, setAt] = useState('Inbox')
  const page = (name: string) => ({ href: '#harbour', current: name === at, onClick: (event: React.MouseEvent) => (event.preventDefault(), setAt(name)) })
  const links = (list: typeof work) =>
    list.map(({ name, icon, count, routes }) => (
      <GlassSidebarMenuItem key={name} collapsible={!!routes} defaultOpen>
        <GlassSidebarMenuButton {...page(name)}>
          <HugeiconsIcon icon={icon} />
          {name}
        </GlassSidebarMenuButton>
        {count && <GlassSidebarMenuBadge>{count}</GlassSidebarMenuBadge>}
        {routes && (
          <GlassSidebarMenuSub>
            {routes.map((route) => (
              <GlassSidebarMenuSubItem key={route}>
                <GlassSidebarMenuSubButton {...page(route)}>{route}</GlassSidebarMenuSubButton>
              </GlassSidebarMenuSubItem>
            ))}
          </GlassSidebarMenuSub>
        )}
      </GlassSidebarMenuItem>
    ))
  return (
    // A page
    <GlassSidebarProvider storageKey="harbour-sidebar" className="h-[34.5rem] max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassSidebar className="w-60">
        <GlassSidebarHeader>
          <GlassSidebarMenuButton size="lg" href="#harbour" onClick={(event) => event.preventDefault()} tooltip="Harbour">
            <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[#1e6ef4] text-white">
              <HugeiconsIcon icon={CargoShipIcon} size={18} />
            </span>
            <span className="font-semibold">Harbour</span>
          </GlassSidebarMenuButton>
        </GlassSidebarHeader>
        <GlassSidebarContent aria-label="Harbour">
          <GlassSidebarMenu>{links(work)}</GlassSidebarMenu>
          <GlassSidebarGroup collapsible>
            <GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel>
            <GlassSidebarGroupContent>
              <GlassSidebarMenu>{links(office)}</GlassSidebarMenu>
            </GlassSidebarGroupContent>
          </GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter>
          <GlassSidebarMenuButton size="lg" tooltip="Ines Duarte">
            <GlassAvatar name="Ines Duarte" className="size-8" aria-hidden />
            <span className="min-w-0 leading-[18px]">
              <span className="block truncate">Ines Duarte</span>
              <span className="block truncate text-xs font-normal opacity-70">Porto, day shift</span>
            </span>
          </GlassSidebarMenuButton>
        </GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <div id="harbour" className="min-w-0 flex-1 p-3">
        <GlassSidebarTrigger />
        <div className="px-3 pt-4">
          <h3 className="truncate text-[22px] leading-7 font-semibold">{at}</h3>
          <div aria-hidden className="mt-5 flex flex-col gap-3">
            {[72, 100, 88, 94].map((width) => (
              <span key={width} className="h-3 rounded-full bg-current/10" style={{ width: `${width}%` }} />
            ))}
          </div>
        </div>
      </div>
    </GlassSidebarProvider>
  )
}
```

**Şunun için**

- İçinde saatlerce çalışılan, bir çubuğa sığmayacak kadar çok gidilecek yeri olan bir uygulama.
- Gruplar hâlinde toplanan ya da altında başka yerler olan yerler.

**Şunun için değil**

- Birkaç sayfası olan bir site: Navbar kullan.
- Telefonda, üç beş bölümü olan bir uygulama: Tab Bar kullan.
- İç içe klasörlerde dosyalar: Tree View kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sidebar.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Avatar ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

> Telefondaki panel, ikonların yanındaki adlar ve ⌘B, UI SDK'nın Drawer, Tooltip ve Shortcuts'ından gelir; bu yüzden Sidebar `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

<GlassSidebarProvider>
  <GlassSidebar>
    <GlassSidebarContent>
      <GlassSidebarGroup collapsible>
        <GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel>
        <GlassSidebarGroupContent>
          <GlassSidebarMenu>
            <GlassSidebarMenuItem>
              <GlassSidebarMenuButton asChild current={path === '/invoices'}>
                <Link href="/invoices"><InvoiceIcon /> Invoices</Link>
              </GlassSidebarMenuButton>
              <GlassSidebarMenuBadge>3</GlassSidebarMenuBadge>
            </GlassSidebarMenuItem>
          </GlassSidebarMenu>
        </GlassSidebarGroupContent>
      </GlassSidebarGroup>
    </GlassSidebarContent>
    <GlassSidebarFooter>…</GlassSidebarFooter>
    <GlassSidebarRail />
  </GlassSidebar>
  <GlassSidebarInset>
    <GlassSidebarTrigger />
    {children}
  </GlassSidebarInset>
</GlassSidebarProvider>
```

250 ms içinde 256'dan 64 px'e iner. Her satıra bir ikon ya da avatarla başla: ondan geriye, tam olduğu yerde, bu kalır ve işaretçi üstünde durunca adını söyler. Sayı, ikonun üstünde bir noktaya döner. Onu tetikleyici katlar; ⌘B ve kenarı boyunca uzanan, basılıp sürüklenebilen ray da öyle. Provider bunu bu tarayıcıda hatırlar; sunucudan gelen sayfada ilk çizimden önce doğrudur.

Parçalar shadcn/ui'daki Sidebar'ın adlarını, başlarında `Glass` ile taşır; böylece bir uygulama yalnızca import'larını değiştirerek geçer. İki şey farklıdır: bulunulan sayfa `isActive` değil `current`'tır ve gruplar ile öğeler `collapsible` ile kendileri katlanır.

## Örnekler

### Bir haritanın üstünde cam

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Bicycle01Icon, Bus01Icon, Logout01Icon, Settings01Icon, Train01Icon, Tree06Icon, WalkingIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

const layers = [
  { name: 'Trams', icon: Train01Icon },
  { name: 'Buses', icon: Bus01Icon },
  { name: 'Bicycles', icon: Bicycle01Icon },
  { name: 'On foot', icon: WalkingIcon },
  { name: 'Parks', icon: Tree06Icon },
]

// Flat blocks for a town: `span` columns by `tall` rows each.
const blocks = [
  [2, 2, '#86c98f'], [1, 1, '#f1c27a'], [2, 1, '#e7e3da'], [3, 2, '#6fb1e4'], [1, 1, '#e98b75'], [2, 1, '#e7e3da'],
  [1, 2, '#e7e3da'], [2, 2, '#e98b75'], [1, 1, '#b69be0'], [2, 1, '#e7e3da'], [3, 1, '#6fb1e4'], [2, 2, '#f1c27a'],
  [1, 1, '#86c98f'], [2, 1, '#e7e3da'], [2, 2, '#86c98f'], [1, 1, '#e98b75'], [2, 2, '#e7e3da'], [1, 1, '#6fb1e4'],
  [3, 1, '#b69be0'], [2, 1, '#e7e3da'], [1, 1, '#f1c27a'], [2, 1, '#e98b75'], [1, 1, '#e7e3da'], [2, 1, '#86c98f'],
] as const

// Over a map the sidebar floats, 12 px from the edges, and the town goes on behind it. Fold it and it
// gives the town back. Press the name at its foot: the glass of a menu grows out of that row.
export default function Demo() {
  const [at, setAt] = useState('Trams')
  return (
    <GlassSidebarProvider storageKey={null} shortcut={null} className="relative isolate h-[30rem] max-w-2xl overflow-hidden rounded-[36px] bg-[#f7f4ec] dark:bg-[#26292e]">
      <div aria-hidden className="absolute inset-0 -z-10 grid auto-rows-[4.5rem] grid-flow-dense grid-cols-8 gap-2.5 overflow-hidden dark:opacity-40">
        {blocks.map(([span, tall, colour], i) => (
          <span key={i} style={{ gridColumn: `span ${span}`, gridRow: `span ${tall}`, background: colour }} />
        ))}
      </div>
      <GlassSidebar variant="glass" className="w-59">
        <GlassSidebarContent aria-label="The map" className="pt-3">
          <GlassSidebarGroup>
            <GlassSidebarGroupLabel>On the map</GlassSidebarGroupLabel>
            <GlassSidebarGroupContent>
              <GlassSidebarMenu>
                {layers.map(({ name, icon }) => (
                  <GlassSidebarMenuItem key={name}>
                    <GlassSidebarMenuButton current={name === at} onClick={() => setAt(name)}>
                      <HugeiconsIcon icon={icon} />
                      {name}
                    </GlassSidebarMenuButton>
                  </GlassSidebarMenuItem>
                ))}
              </GlassSidebarMenu>
            </GlassSidebarGroupContent>
          </GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter>
          <GlassMenu>
            <GlassMenuTrigger asChild>
              <GlassSidebarMenuButton size="lg" tooltip="Aiko Tanaka">
                <GlassAvatar name="Aiko Tanaka" className="size-8" aria-hidden />
                <span>Aiko Tanaka</span>
              </GlassSidebarMenuButton>
            </GlassMenuTrigger>
            <GlassMenuContent side="top">
              <GlassMenuItem>
                <HugeiconsIcon icon={Settings01Icon} />
                Settings
              </GlassMenuItem>
              <GlassMenuItem>
                <HugeiconsIcon icon={Logout01Icon} />
                Sign out
              </GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
        </GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <div className="min-w-0 flex-1 p-3">
        <GlassSidebarTrigger />
      </div>
    </GlassSidebarProvider>
  )
}
```

Bu örnek ayrıca şunları kullanır: Menu.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/menu.json
```

Varsayılan hâli sayfanın kenarı boyunca bir GlassPanel'dir, çünkü bütün gün okunur. `variant="glass"` kenarlardan 12 px uzakta yüzer: resmi arkasında süren bir uygulama için. Bir GlassMenu içindeki satır o menünün tetikleyicisidir; burada en alttaki ad gibi.

## Kendi kodundan

```tsx
import { useGlassSidebar } from '@/components/liquid-glass/glass-sidebar'

// Anywhere in the provider:
const { state, open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar } = useGlassSidebar()
```

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassSidebarProvider open / defaultOpen` | `boolean` | `true` | Açık olup olmadığı: sen yönetirsin ya da bu tarayıcı bir şey hatırlamıyorken başlangıcını verirsin. |
| `GlassSidebarProvider onOpenChange` | `(open: boolean) => void` | — | Katlanınca ve açılınca çalışır. |
| `GlassSidebarProvider storageKey` | `string \| null` | `'glass-sidebar'` | Bu tarayıcıda hangi adla hatırlandığı. `null` hiçbir şey hatırlamaz; `open` sendeyse hiçbir şey okunmaz. |
| `GlassSidebarProvider shortcut` | `string \| null` | `'mod+b'` | Onu katlayan tuşlar. Düzenlenen bir metinde çalışmaz; orada ⌘B kalındır. |
| `side` | `'start' \| 'end'` | `'start'` | Sayfanın durduğu ve panelinin geldiği yanı. Bir sayfadaki iki kenar çubuğunun her biri kendi provider'ını ister. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | Sayfanın kenarı boyunca bir panel ya da kenarlardan 12 px uzakta yüzen bir kart. |
| `label` | `string` | `'Sidebar'` | Ekran okuyucunun telefondaki panele verdiği ad. |
| `className` | `string` | — | Açıkkenki genişliği (`w-72`; varsayılan 16rem). |
| `GlassSidebarHeader / Content / Footer` | `div props` | — | Tepede kalan, kayan bağlantılar (bir `<nav>`: `aria-label` ile ad ver) ve dipte kalan. |
| `GlassSidebarInset` | `main props` | — | Yanındaki sayfa, bir `<main>`. |
| `GlassSidebarGroup / MenuItem collapsible` | `boolean` | `false` | Grup etiketinin altına, öğe satırının altına katlanır. |
| `GlassSidebarGroup / MenuItem open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | `true / false` | Açık olup olmadığı: başlangıçta grup açık, öğe kapalıdır. |
| `GlassSidebarMenuButton href` | `string` | — | Gittiği yer. Yoksa bir `<button>`'dır; katlanan bir öğede de onu katlayan düğmedir. |
| `GlassSidebarMenuButton current` | `boolean` | `false` | Bulunulan sayfa odur: vurgu onun üstündedir. Alt bağlantılar da alır; katlandıklarında vurguyu onların yerine öğeleri taşır. `href` almayan ama bir yer olan düğme de bunu söyler, `current={page === 'inbox'}`: o zaman basmak, bir bağlantı gibi, telefondaki paneli kapatır. |
| `GlassSidebarMenuButton size` | `'md' \| 'lg'` | `'md'` | 40 px ya da avatar ve iki satır için 48. Panelde 44 ve 48. |
| `GlassSidebarMenuButton disabled` | `boolean` | `false` | Basılamaz ve soluktur. Alt bağlantıların butonu da alır. |
| `GlassSidebarMenuButton target / rel` | `string` | — | Bağlantısının, bir `<a>`'daki gibi. |
| `GlassSidebarMenuButton tooltip` | `string` | — | Katlı kenar çubuğunun yanındaki adı. Varsayılan: satırın metni. |
| `GlassSidebarMenuButton toggleLabel` | `string` | `'Toggle'` | Satırı bağlantı olan bir öğeyi katlayan düğme için, satırın adından önce söylenen. |
| `GlassSidebarMenuButton / MenuSubButton asChild` | `boolean` | `false` | Onu kendi elemanına (bir router bağlantısına) koyar. Elemanın sınıfı ve olayları kalır. |
| `GlassSidebarMenuBadge` | `span props` | — | Satırın sonunda bir sayı, sayı olarak verilince yuvarlanarak değişir; kenar çubuğu katlıyken ikonun üstünde bir nokta. |
| `GlassSidebarMenuSub / MenuSubItem / MenuSubButton` | `ul / li / a props` | — | Bir öğenin altındaki, adıyla aynı hizada duran bağlantılar. |
| `GlassSidebarTrigger label / asChild` | `string / boolean` | `'Toggle sidebar' / false` | Onu katlayan ve paneli getiren GlassButton; ya da kendi düğmen, camın üstünde duruyorsa bir GlassSoftButton: sınıfı ve `onClick`'i kalır. GlassNavbar içinde yeri GlassNavbarActions'tır: kendi ikonunla, `size="lg" variant="bare" iconOnly` olarak. |
| `GlassSidebarRail label` | `string` | `'Toggle sidebar'` | İç kenarı boyunca uzanan, basılan ya da sürüklenen şerit ve adı (aria-label). En sona koy. |

## Erişilebilirlik

- Düz listelerden oluşan, adı olan bir `<nav>`: Tab bağlantıdan bağlantıya gider, geçerli olan `aria-current="page"` taşır.
- Katlananın `aria-expanded` taşıyan bir düğmesi vardır. Altında bağlantılar olan bir bağlantının düğmesi yanındadır, böylece bağlantı yine sayfasına gider. Odak katlananın içindeyse satıra geçer.
- Katlıyken adlar yine okunur: yalnızca görünmezler. Ray işaretçi içindir; tetikleyici ve ⌘B aynısını yapar.
- Telefonda satırları 44 px olan bir `dialog`'dur. Hareketi azalt açıksa hiçbir şey kaymaz; WebGL2 yoksa cam düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/sidebar
