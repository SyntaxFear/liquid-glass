Açık iletinin Yanıtla, Arşivle ve Sil eylemlerini tek bir cam ikon butonu grubunda topla; her birinin ekran okuyucular için adı olsun.

Liquid Glass UI'dan `GlassButtonGroup` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/button-group.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "button-group").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button-group.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass/glass-button-group'

   <GlassButtonGroup aria-label="Message">
     <GlassButtonGroupItem onClick={archive}>Archive</GlassButtonGroupItem>
     <GlassButtonGroupItem onClick={report}>Report</GlassButtonGroupItem>
     <GlassButtonGroupSeparator />
     <GlassButtonGroupItem aria-label="More"><Ellipsis /></GlassButtonGroupItem>
   </GlassButtonGroup>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Birinin seçili kaldığı seçenekler arasında seçim: Tabs kullan.
- Tek bir eylem: Button kullan.
- İlişkisiz eylemler: tek gövde, birbirlerine ait olduklarını söyler.
- Alışılmış tek bir eylem ve birkaç çeşidi: Split Button kullan. Her genişliğe sığması gereken çok sayıda araç: Toolbar kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
