# MCP sunucusu

> Dokümanlar, kurulumlar ve kod denetimi: ajanın için araçlar olarak.

Bilgisayarında çalışır, onu ajanın başlatır ve dokümanların tamamı içindedir: hesap yok, anahtar yok, hiçbir yere bir şey gönderilmez. Projeni asla okumaz; ajanının ona verdiği metinden başka bir şey görmez.

## Bağla

Her ajanın onu nasıl aldığı Yapay zekâ ajanları için sayfasında. Hepsinin başlattığı komut şudur (Node.js 20 ya da üstü):

```bash
npx -y https://liquidglasskit.vercel.app/mcp.tgz
```

[Yapay zekâ ajanları için](https://liquidglasskit.vercel.app/tr/docs/ai)

## Araçlar

- `find_component`: Sade sözlerle anlatılan bir ihtiyaca uyan bileşeni bulur ve her birinin neye uygun olmadığını söyler.
- `list_components`: Türüne göre her bileşen, birer satırla.
- `get_component`: Bir bileşenin tamamı: ne zaman kullanılır, nasıl çağrılır, örnekler, her prop, erişilebilirlik.
- `get_install`: Bir ya da birkaç bileşeni kuran tam komutlar.
- `get_guide`: Kitin kuralları, bir projenin nasıl hazırlandığı ve bütün bir ekranın nasıl kurulduğu.
- `check_code`: Kiti kullanan kodu okur; yanlış import'ları, henüz kurulmamış olanları ve sık yapılan hataları söyler.

Ayrıca birçok ajanın komut olarak gösterdiği iki istem, `add_component` ve `build_screen`, ve her doküman sayfasını bir kaynak olarak, `liquid-glass://docs/<sayfa>`, getirir.

## Dene

```text
liquid-glass araçlarını kullan: insanların elle sıralayabildiği bir dosya listesi için neyi seçerdin?
```

## Başlamıyorsa

- Yukarıdaki komutu bir terminalde çalıştır. Bir ajan beklediğini söylüyorsa sunucu iyi, ajanın ayarları değildir: dosyanın yerine ve adına bak.
- `npx` bulunamadı: ajan, yolunda Node.js olmadan başlatılmış. Onu bir terminalden başlat ya da `npx`'in tam yolunu ver.
- Windows'ta bazı ajanlar `npx`'i tek başına başlatamaz: komut olarak `cmd` kullan, geri kalanın önüne `/c` ve `npx` koy.

## Güncelle

`npx` bir kez indirdiğini saklar. Yeni bir sürüm için numarasını adresin arkasına yaz, örneğin `https://liquidglasskit.vercel.app/mcp.tgz#4.31`. Hangi sürümün çalıştığını `get_guide` söyler.

Source: https://liquidglasskit.vercel.app/tr/docs/mcp
