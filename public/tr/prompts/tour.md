Yeni gelenlere panelimi bir kereliğine dört adımda gezdir; atlanabilsin ve yeniden izlenebilsin.

Liquid Glass UI'dan `GlassTour` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/tour.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "tour").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tour.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassTour } from '@/components/liquid-glass/glass-tour'

   <GlassTour
     storageKey="tour-2026"
     steps={[
       { title: 'Welcome aboard', content: 'Three things, half a minute.' },
       { target: '#search', title: 'Find a trip', content: 'By place, guide or date.' },
       { target: '#filters', title: 'Narrow it down', side: 'right' },
       { target: '#new-trip', title: 'Your turn', content: 'Press it.', interactive: true },
     ]}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Gösterilecek tek bir şey: Popover kullan.
- Parçalara bölünmüş bir form ya da satın alma: Stepper kullan.
- Daha açık bir etiketin kendi başına söyleyeceğini açıklamak: etiketi değiştir.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
