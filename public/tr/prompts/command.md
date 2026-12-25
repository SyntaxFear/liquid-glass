⌘K altında her sayfaya gitmeyi, proje oluşturmayı ve temayı değiştirmeyi sunan bir komut paleti ekle.

Liquid Glass UI'dan `GlassCommand` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/command.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "command").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/command.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
   import { GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
   import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

   <GlassCommandDialog
     items={[
       { value: 'trip', label: 'New trip', group: 'Trips', icon: <Plus />, shortcut: 'mod+shift+l', onSelect: createTrip },
       {
         value: 'theme',
         label: 'Change theme',
         group: 'Settings',
         items: [
           { value: 'light', label: 'Light', onSelect: () => setTheme('light') },
           { value: 'dark', label: 'Dark', onSelect: () => setTheme('dark') },
         ],
       },
     ]}
   >
     <GlassDialogTrigger>Search <GlassKbd keys="mod+k" size="sm" /></GlassDialogTrigger>
   </GlassCommandDialog>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sayfadaki tek bir alanla içerik (dosya, kişi, sayfa) aramak: Search kullan.
- Bir form için değer seçmek: Combobox kullan.
- Bir eyleme giden tek yol olarak. Paletin yaptığı, sayfada başka bir yerde de bulunmalı.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
