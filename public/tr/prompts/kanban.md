Görevlerim için Yapılacak, Yapılıyor ve Bitti sütunlu bir pano kur; kart taşınınca yeni durumu kaydedilsin.

Liquid Glass UI'dan `GlassKanban` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/kanban.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "kanban").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/kanban.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

   const [cards, setCards] = useState([
     { value: 'ferry', label: 'Book the ferry', description: 'Friday, eight people', column: 'todo' },
     { value: 'menu', label: 'Menu for the first night', column: 'doing' },
   ])

   <GlassKanban
     aria-label="Trip to the island"
     columns={[
       { value: 'todo', label: 'To do' },
       { value: 'doing', label: 'Doing', limit: 2 },
       { value: 'done', label: 'Done' },
     ]}
     cards={cards}
     onCardsChange={setCards}
     onMove={(card, to) => save(card, to.column, to.index)}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sıraya konacak tek liste ya da aralarında bir şeyler geçen iki liste: Sortable List kullan.
- Her birinin birçok değeri olan, sıralanıp süzülecek pek çok şey: Data Table kullan.
- Tek bir işin adımları: Stepper kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
