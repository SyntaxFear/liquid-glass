Uygulamamın telefon düzenine Ana sayfa, Ara, Kitaplık ve Profil olan yüzen bir sekme çubuğu ekle.

Liquid Glass UI'dan `GlassTabBar` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/tab-bar.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "tab-bar").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tab-bar.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'

   const [tab, setTab] = useState<'home' | 'saved'>('home')

   <GlassTabBar
     aria-label="Sections"
     value={tab}
     onValueChange={setTab}
     items={[
       { value: 'home', label: 'Home', icon: <HomeIcon /> },
       { value: 'saved', label: 'Saved', icon: <HeartIcon /> },
     ]}
     className="fixed bottom-6 left-1/2 -translate-x-1/2"
   >
     <GlassTabBarPanel value="home">…</GlassTabBarPanel>
     <GlassTabBarPanel value="saved">…</GlassTabBarPanel>
   </GlassTabBar>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Tek bir bölümün içinde görünüm ya da aralık değiştirmek: `GlassTabs` kullan.
- Yeni ya da Paylaş gibi eylemler: `GlassButtonGroup` kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
