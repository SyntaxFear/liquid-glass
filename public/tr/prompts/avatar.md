Oturum açan kişinin resmini üst bölümde göster; gelene kadar baş harfleri dursun.

Liquid Glass UI'dan `GlassAvatar` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/avatar.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "avatar").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

   <GlassAvatar name="Ana Beridze" src="/people/ana.jpg" />
   <GlassAvatar name="Mateo Silva" status="online" />
   <GlassAvatar name="Design" shape="rounded"><PenIcon /></GlassAvatar>

   // Beside the name in print, say it once.
   <GlassAvatar name={person.name} src={person.photo} aria-hidden /> {person.name}
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Aynı şeye ait birkaç kişi: Avatar Group kullan.
- Bakılacak bir resim: kendi köşeleri olan bir görsel kullan.
- Basılacak bir şey: avatarı kendi bağlantının ya da butonunun içine koy.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
