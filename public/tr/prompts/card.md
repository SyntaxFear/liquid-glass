Ana ekranımdaki fotoğrafın üstüne şehir, sıcaklık ve bugün için bir satır olan bir hava durumu kartı koy.

Liquid Glass UI'dan `GlassCard` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/card.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "card").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassCard } from '@/components/liquid-glass/glass-card'

   <GlassCard className="w-64 p-5">
     <p className="font-semibold">Wednesday</p>
     <p className="text-sm opacity-60">Design review · 10:00</p>
   </GlassCard>

   // Something moves behind it: repaint what it bends every frame.
   <GlassCard live className="size-44 p-4">…</GlassCard>

   // Clear glass: sharp, bent at the rim.
   <GlassCard surface="clear" className="w-64 p-5">…</GlassCard>

   // Frostier, and coloured. The colour's opacity is its strength.
   <GlassCard tintAmount="tinted" tintColor="#0088ff40" className="w-64 p-5">…</GlassCard>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Uzun metin ve formlar: arka plan görünür. Aşağıdaki GlassPanel'i kullan.
- Düz bir zemindeki kart: bükülecek bir şey yok.
- Tıklanan tek bir eylem: GlassButton kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
