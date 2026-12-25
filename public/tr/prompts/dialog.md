Bir projeyi yeniden adlandırmak için tek alanlı, Vazgeç ve Yeniden adlandır butonlu, kaydedilince kapanan bir iletişim kutusu ekle.

Liquid Glass UI'dan `GlassDialog` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/dialog.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "dialog").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dialog.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import {
     GlassDialog,
     GlassDialogClose,
     GlassDialogContent,
     GlassDialogDescription,
     GlassDialogFooter,
     GlassDialogTitle,
     GlassDialogTrigger,
   } from '@/components/liquid-glass/glass-dialog'

   <GlassDialog>
     <GlassDialogTrigger>Archive</GlassDialogTrigger>
     <GlassDialogContent>
       <GlassDialogTitle>Archive this board?</GlassDialogTitle>
       <GlassDialogDescription>It leaves the sidebar. You can bring it back from Settings.</GlassDialogDescription>
       <GlassDialogFooter>
         <GlassDialogClose>Cancel</GlassDialogClose>
         <GlassDialogClose variant="solid" onClick={archive}>Archive</GlassDialogClose>
       </GlassDialogFooter>
     </GlassDialogContent>
   </GlassDialog>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Tek bir kontrol hakkında biraz daha fazlası: butonundan çıkan ve sayfayı kullanılabilir bırakan Popover kullan.
- Bir eylem listesi: Menu ya da Dropdown Menu kullan. Bir değer seçmek: Select kullan.
- Tek bir butona ait küçük bir soru, silinecek bir satır gibi: Popconfirm kullan.
- Ziyaretçiden bir şey istemeyen haberler (kaydedildi, kopyalandı): bunun için sayfayı elinden alma.
- Sık yapılan ve geri alınabilen bir şeyden (bir dosyayı çöpe taşımak) ya da sayfa yüklenirken bir şeyden önce sormak: yalnızca geri alınamayacak olandan önce sor.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
