Faturalarımı numara, tarih, müşteri ve tutar sütunlu, telefonda da iyi okunan bir tabloda göster.

Liquid Glass UI'dan `GlassTable` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/table.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "table").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/table.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

   <GlassTable stickyHeader className="max-h-96">
     <GlassTableCaption>Paid in December</GlassTableCaption>
     <GlassTableHeader>
       <GlassTableRow>
         <GlassTableHead>Guest</GlassTableHead>
         <GlassTableHead numeric>Total</GlassTableHead>
       </GlassTableRow>
     </GlassTableHeader>
     <GlassTableBody>
       {bookings.map((b) => (
         <GlassTableRow key={b.id} selected={b.id === current}>
           <GlassTableCell>{b.guest}</GlassTableCell>
           <GlassTableCell numeric>{b.total}</GlassTableCell>
         </GlassTableRow>
       ))}
     </GlassTableBody>
   </GlassTable>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sıralanacak, süzülecek, seçilecek ya da sayfalanacak satırlar: bu parçalardan yapılmış Data Table'ı kullan.
- Tek bir şeyin bilgileri: Description List kullan.
- Sayfa düzeni kurmak: tablo, ekran okuyucuya tablo olduğunu söyler.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
