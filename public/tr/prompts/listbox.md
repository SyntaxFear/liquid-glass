Klasörlerimi hep görünen bir liste olarak göster; hangi notların görüneceğini seçilen klasör belirlesin.

Liquid Glass UI'dan `GlassListbox` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/listbox.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "listbox").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/listbox.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

   const [folder, setFolder] = useState<string | null>('inbox')

   <GlassListbox
     aria-label="Folders"
     options={[
       { value: 'inbox', label: 'Inbox', icon: <InboxIcon />, trailing: 12 },
       { value: 'drafts', label: 'Drafts', icon: <PencilIcon />, trailing: 3 },
       { value: 'sent', label: 'Sent', icon: <SentIcon /> },
     ]}
     value={folder}
     onValueChange={setFolder}
     className="h-80 w-64"
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir formda, katlanıp gizli kalabilecek bir seçim: Select kullan.
- İç içe şeyler: Tree View kullan.
- Seçim değil eylemler: Menu kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
