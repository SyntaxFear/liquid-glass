Bildirim listeme, devamı olan yerde solan ve kendi içinde kayan bir kutu ver.

Liquid Glass UI'dan `GlassScrollArea` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/scroll-area.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "scroll-area").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/scroll-area.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

   <GlassScrollArea aria-label="Guests" className="h-72" contentClassName="p-4">
     {guests.map((guest) => <Guest key={guest.id} {...guest} />)}
   </GlassScrollArea>

   <GlassScrollArea orientation="horizontal" arrows snap="start" aria-label="Rooms" contentClassName="gap-3">
     {rooms.map((room) => <Room key={room.id} {...room} />)}
   </GlassScrollArea>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir tablo: Table'da solma da kaydırma da zaten var.
- Teker teker bakılacak resimler: Lightbox kullan.
- Sayfanın kendisi: onun kaydırmasını tarayıcıya bırak.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
