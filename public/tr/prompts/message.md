Asistanımla konuşmayı göster: sorularım balon, yanıtları yazıldıkça beliren düz metin olsun.

Liquid Glass UI'dan `GlassMessage` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/message.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "message").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json https://liquidglasskit.vercel.app/r/avatar.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
   import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'

   <GlassMessage
     name="Ana Beridze"
     avatar={<GlassAvatar name="Ana Beridze" aria-hidden />}
     time="14:02"
     reactions={[{ emoji: '👍', count: 2, mine: true }]}
     onReact={(emoji) => react(emoji)}
     actions={<GlassMessageAction label="Reply" onClick={reply}><ReplyIcon /></GlassMessageAction>}
   >
     Are you at the gate?
   </GlassMessage>
   <GlassMessage from="me" time="14:03" status="read">Two minutes.</GlassMessage>

   <GlassMessage variant="plain" streaming={writing}>
     <Markdown>{answer}</Markdown>
   </GlassMessage>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- İçinde kaydıkları ve en yenisine yetişen kutu: onları bir Message Scroller'a koy.
- Bir gün ya da katılan biri: Marker kullan.
- Uygulamadan gelen ve kendi kendine giden haber: Toast kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
