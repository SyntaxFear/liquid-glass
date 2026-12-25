Her projede kimlerin olduğunu göster: dört yüz ve kalanlar için bir sayı.

Liquid Glass UI'dan `GlassAvatarGroup` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/avatar-group.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "avatar-group").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar-group.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
   import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

   <GlassAvatarGroup aria-label="On this trip" max={4}>
     {people.map((person) => (
       <GlassAvatar key={person.id} name={person.name} src={person.photo} />
     ))}
   </GlassAvatarGroup>

   // Only the first few at hand, and a number that can be pressed.
   <GlassAvatarGroup aria-label="Members" total={128} onMoreClick={openMembers}>…</GlassAvatarGroup>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Tek kişi: Avatar kullan.
- Aralarından seçilecek ya da listeden çıkarılacak kişiler: içinde avatar olan Chip kullan.
- Okunması gereken adlar: bir listeye yaz. Burada adlar teker teker gelir.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
