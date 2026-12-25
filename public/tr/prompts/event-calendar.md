Rezervasyonlarımı bir hafta üzerinde göster; elle taşınıp uzatılabilsinler ve değişiklik kaydedilsin.

Liquid Glass UI'dan `GlassEventCalendar` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/event-calendar.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "event-calendar").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/event-calendar.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'

   const [events, setEvents] = useState<GlassEventCalendarEvent[]>([
     { value: 'dentist', label: 'Dentist', start: '2026-10-13T10:00', end: '2026-10-13T10:45', tone: 'red' },
     { value: 'porto', label: 'Mei is in Porto', start: '2026-10-14', end: '2026-10-16', tone: 'green' }, // whole days
   ])

   <GlassEventCalendar
     events={events}
     onEventsChange={setEvents}
     onEventChange={(event) => save(event)}
     onCreate={(slot) => ({ value: crypto.randomUUID(), label: 'New event', ...slot })}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir gün ya da aralık seçmek: Calendar, bir formda Date Picker kullan.
- Saati olmayan işler: Kanban ya da Sortable List kullan.
- Olup bitenler, sırasıyla: Timeline kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
