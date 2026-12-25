İnsanlar görevlerini parmakla ve klavyeyle elle sıralayabilsin; sıra kaydedilsin.

Liquid Glass UI'dan `GlassSortableList` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/sortable-list.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "sortable-list").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sortable-list.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

   const [stops, setStops] = useState([
     { value: 'cafe', label: 'Café on the square', icon: <CoffeeIcon />, trailing: '30 min' },
     { value: 'tram', label: 'Tram 28', icon: <TramIcon />, trailing: '25 min' },
     { value: 'ferry', label: 'Ferry to Cacilhas', icon: <FerryIcon />, trailing: '20 min' },
   ])

   <GlassSortableList
     aria-label="Stops of the day"
     items={stops}
     onItemsChange={(next, move) => {
       setStops(next)
       save(move.value, move.to.index)
     }}
     className="max-w-80"
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Tarih ya da fiyat gibi veriden gelen bir sıra: Data Table kullan.
- Aşamalardan geçen işler: bu listelerden yapılmış Kanban'ı kullan.
- İç içe şeyler: Tree View kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
