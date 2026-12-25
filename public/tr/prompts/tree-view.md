Projenin dosyalarını, klasörleri açılan, dosyaları seçilip yeniden adlandırılabilen bir ağaç olarak göster.

Liquid Glass UI'dan `GlassTreeView` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/tree-view.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "tree-view").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tree-view.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

   const [file, setFile] = useState<string | null>('budget')

   <GlassTreeView
     aria-label="Files"
     items={[
       {
         value: 'trip',
         label: 'Trip to Lisbon',
         icon: <FolderIcon />,
         openIcon: <FolderOpenIcon />,
         children: [
           { value: 'packing', label: 'Packing list', icon: <FileIcon /> },
           { value: 'budget', label: 'Budget', icon: <FileIcon />, trailing: 3 },
         ],
       },
     ]}
     defaultExpanded={['trip']}
     value={file}
     onValueChange={setFile}
     className="h-80 w-64"
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Yalnızca tek düzey: Listbox kullan.
- Her birinde birkaç değer olan satırlar: Table kullan.
- Başlığının altına katlanan metin: Accordion kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
