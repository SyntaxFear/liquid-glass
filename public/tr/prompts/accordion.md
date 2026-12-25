Fiyat sayfama, birer birer açılan sık sorulan soruları ekle.

Liquid Glass UI'dan `GlassAccordion` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/accordion.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "accordion").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/accordion.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import {
     GlassAccordion,
     GlassAccordionClose,
     GlassAccordionContent,
     GlassAccordionItem,
     GlassAccordionList,
     GlassAccordionNext,
     GlassAccordionPrevious,
     GlassAccordionTrigger,
   } from '@/components/liquid-glass/glass-accordion'

   <GlassAccordion>
     <GlassAccordionPrevious />
     <GlassAccordionNext />

     <GlassAccordionList>
       <GlassAccordionItem value="salah">
         <GlassAccordionTrigger>Salah</GlassAccordionTrigger>
         <GlassAccordionContent>Five prayers a day, facing the Kaaba.</GlassAccordionContent>
       </GlassAccordionItem>
       <GlassAccordionItem value="sawm">
         <GlassAccordionTrigger>Sawm</GlassAccordionTrigger>
         <GlassAccordionContent>The fast of Ramadan, from dawn until sunset.</GlassAccordionContent>
       </GlassAccordionItem>
     </GlassAccordionList>

     <GlassAccordionClose />
   </GlassAccordion>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Aynı şeyin, biri hep görünen görünümleri arasında geçiş: Tabs kullan.
- Eylemler ya da seçilecek bir değer: Menu, Dropdown Menu ya da Select kullan.
- Herkesin okuması gereken içerik: onu bir basışın arkasına saklama.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
