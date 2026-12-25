İnsanlar siparişleri durum, tutar ve tarihe göre daraltabilsin; koşullar adreste tutulsun.

Liquid Glass UI'dan `GlassFilters` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/filters.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "filters").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/filters.json https://liquidglasskit.vercel.app/r/data-table.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
   import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'

   const fields: GlassFilterField<Order>[] = [
     { id: 'customer', label: 'Customer' },
     { id: 'status', label: 'Status', type: 'options', options: [{ value: 'paid', label: 'Paid' }, { value: 'due', label: 'Due' }] },
     { id: 'total', label: 'Total', type: 'number', format: { style: 'currency', currency: 'USD' } },
     { id: 'placed', label: 'Placed', type: 'date' },
   ]

   const [filters, setFilters] = useState<GlassFilter[]>([])
   const shown = useMemo(() => applyFilters(orders, filters, fields), [orders, filters])

   <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={orders.length} />
   <GlassDataTable columns={columns} data={shown} aria-label="Orders" />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Belli iki üç seçenek: basılı ya da basılı olmayan Chip kullan.
- Her sütunda aranacak tek bir sözcük: Data Table'ın süzme alanı yeter.
- Hep orada duran koca bir ayar formu: bir Sheet içinde Field kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
