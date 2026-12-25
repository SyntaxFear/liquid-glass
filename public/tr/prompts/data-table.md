Siparişler sayfasını kur: sıralanan, aranan, satırları seçilen ve verilerimi sayfalayan bir tablo.

Liquid Glass UI'dan `GlassDataTable` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/data-table.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "data-table").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/data-table.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
   import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

   const columns: GlassDataTableColumn<Order>[] = [
     { accessor: 'customer', header: 'Customer', sortable: true },
     { accessor: 'placed', header: 'Placed', sortable: true, hideable: true, cell: (order) => day(order.placed) },
     { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: (order) => money(order.total) },
   ]

   <GlassDataTable
     aria-label="Orders"
     columns={columns}
     data={orders}
     filterable
     selectable
     selectionActions={(ids, clear) => (
       <GlassButtonGroupItem onClick={() => archive(ids).then(clear)}>Archive</GlassButtonGroupItem>
     )}
     pageSize={10}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Yalnızca okunan birkaç satır: Table kullan.
- Bir listeden tek bir şey seçmek: Listbox ya da Combobox kullan.
- Parça parça kurulan koşullar: üstüne Filters koy.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
