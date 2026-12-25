Proje kartımın üç noktasının arkasına Yeniden adlandır, Çoğalt ve Sil eylemlerini koy.

Liquid Glass UI'dan `GlassDropdownMenu` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/dropdown-menu.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "dropdown-menu").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dropdown-menu.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import {
     GlassDropdownMenu,
     GlassDropdownMenuContent,
     GlassDropdownMenuItem,
     GlassDropdownMenuSeparator,
     GlassDropdownMenuTrigger,
   } from '@/components/liquid-glass/glass-dropdown-menu'

   <GlassDropdownMenu over="center">
     <GlassDropdownMenuTrigger>Options</GlassDropdownMenuTrigger>
     <GlassDropdownMenuContent>
       <GlassDropdownMenuItem onSelect={rename}>Rename</GlassDropdownMenuItem>
       <GlassDropdownMenuItem onSelect={duplicate}>Duplicate</GlassDropdownMenuItem>
       <GlassDropdownMenuSeparator />
       <GlassDropdownMenuItem destructive onSelect={remove}>Delete</GlassDropdownMenuItem>
     </GlassDropdownMenuContent>
   </GlassDropdownMenu>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Seçili kalan bir değer seçmek: Select kullan.
- Ekrana sığan iki üç eylem: onları bir Button Group içinde göster.
- Aynı ekranda birkaç tane: esneyen tek bir liste bir andır, çoğu gürültüdür.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
