İletilerimi gönderen, ilk satır ve saatle satırlar hâlinde listele; bir satır arşivlenebilsin ya da silinebilsin.

Liquid Glass UI'dan `GlassItem` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/item.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "item").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/item.json https://liquidglasskit.vercel.app/r/avatar.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
   import { GlassItem, GlassItemAction, GlassItemGroup } from '@/components/liquid-glass/glass-item'

   <GlassItemGroup aria-label="Messages">
     {messages.map((m) => (
       <GlassItem
         key={m.id}
         media={<GlassAvatar name={m.from} size="lg" />}
         title={m.from}
         description={m.text}
         meta={m.time}
         href={`/messages/${m.id}`}
         swipeActions={[
           { label: 'Delete', icon: <TrashIcon />, tone: 'red', onSelect: () => remove(m.id) },
           { label: 'Pin', icon: <PinIcon />, onSelect: () => pin(m.id) },
         ]}
       />
     ))}
   </GlassItemGroup>

   <GlassItem title="Offline maps" actions={<GlassItemAction onClick={get}>Download</GlassItemAction>} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Birçok şey hakkında aynı bilgiler, karşılaştırmak için: Table kullan.
- Satırın içinde değiştirilen bir ayar: Field'ı `orientation="horizontal"` ile kullan.
- Listeden seçim yapmak: Listbox kullan. Sıralamak: Sortable List kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
