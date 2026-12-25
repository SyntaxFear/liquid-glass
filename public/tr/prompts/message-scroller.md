Sohbetimin kayan bölümünü kur: sondayken yeni iletileri izlesin, yukarıda eskileri yüklesin.

Liquid Glass UI'dan `GlassMessageScroller` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/message-scroller.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "message-scroller").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message-scroller.json https://liquidglasskit.vercel.app/r/message.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassMarker } from '@/components/liquid-glass/glass-marker'
   import { GlassMessage } from '@/components/liquid-glass/glass-message'
   import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'

   <GlassMessageScroller aria-label="Trip to Svaneti" className="h-96" onReachStart={older ? loadOlder : undefined}>
     {messages.map((message) => (
       <Fragment key={message.id}>
         {message.newDay && <GlassMarker sticky>{message.day}</GlassMarker>}
         <GlassMessage from={message.mine ? 'me' : 'them'} name={message.author} time={message.time}>
           {message.text}
         </GlassMessage>
       </Fragment>
     ))}
   </GlassMessageScroller>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Başından okunan bir liste: Scroll Area kullan.
- Kutusu olmayan, sayfanın kendisi olan bir konuşma: kaydırmasını tarayıcıya bırak.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
