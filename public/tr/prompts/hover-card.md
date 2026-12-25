Listemde imleç birinin adının üstünde durunca resmini, görevini ve ekibini göster.

Liquid Glass UI'dan `GlassHoverCard` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/hover-card.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "hover-card").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/hover-card.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'

   <GlassHoverCard>
     <p>
       With{' '}
       {people.map((person) => (
         <GlassHoverCardTrigger key={person.id} href={person.url} payload={person}>
           {person.name}
         </GlassHoverCardTrigger>
       ))}
     </p>
     <GlassHoverCardContent>{(person: Person) => <Profile {...person} />}</GlassHoverCardContent>
   </GlassHoverCard>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bulunması ya da basılması gereken şey: Popover kullan. Dokunmatik ekranda bekletilecek bir işaretçi yoktur.
- Bir ikonun adı ya da bir kontrol hakkında birkaç sözcük: Tooltip kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
