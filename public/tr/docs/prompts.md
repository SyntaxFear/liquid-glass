# İstemler

> Bütün ekranlar, herhangi bir kodlama ajanına yapıştırmaya hazır.

Birini kopyala, uygulaman hakkında söylediklerini değiştir ve yapıştır. En iyi, ajanın hazır olduğunda çalışırlar, ama onsuz da: her biri ajanın okumaya devam edeceği yeri söyler. Tek bir bileşen için kendi sayfasındaki istemi al.

[Yapay zekâ ajanları için](https://liquidglasskit.vercel.app/tr/docs/ai)

## Bir ayarlar sayfası

```text
Uygulamamın ayarlar sayfasını kur.

Önemli olanlar:
- Profil: resim, ad ve e-posta; kaydederken ve kaydettiğinde bunu gösteren tek bir Kaydet butonu.
- Bildirimler: her tür için hemen kaydeden bir anahtar.
- Görünüm: açık, koyu ya da sistemdeki gibi.
- Hesabı sil: en sonda, ayrı ve yapmadan önce soran.

Kontroller için Liquid Glass UI bileşenlerini kullan. Gerçek dosyalar olarak kurulurlar: kendi camını yazma.

Muhtemelen doğru olanlar: `GlassPanel`, `GlassForm`, `GlassField`, `GlassInput`, `GlassAvatar`, `Switch`, `GlassTabs`, `GlassActionButton`, `GlassDialog` ve `GlassToast`. Daha uygun olan yerde başkalarını al.

Bir şey yazmadan önce https://liquidglasskit.vercel.app/docs/layout.md sayfasını (ya da liquid-glass MCP sunucusunun `get_guide` aracını, "layout") ve kullandığın her bileşenin sayfasını oku: https://liquidglasskit.vercel.app/docs/<bileşen>.md (ya da `get_component`). Hepsi https://liquidglasskit.vercel.app/llms.txt içinde listeli.

- Sayfadaki komutla, sonuna `--overwrite` ekleyerek, hepsini tek seferde kur.
- `components/liquid-glass/` içindeki dosyaları asla düzenleme.
- Cam kontroller içindir. İçerik tek bir sakin panelin üstünde durur, cam asla camın üstüne gelmez.
- Bir kontrol satırında tek boy. İki cam buton arasında en az 8 px.
- Benim verilerimi, rotalarımı ve sözcüklerimi kullan. Eksik olanı uydurmak yerine bana sor.
- Yüklenirken, hiçbir şey yokken ve başarısız olunca ne görüneceğini de yap.

Proje tip denetiminden geçip derlendiğinde, her şeye klavyeyle ulaşılıp kullanılabildiğinde ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra ne yaptığını birkaç satırda anlat.
```

## Bir panel

```text
Panelimin ilk ekranını kur.

Önemli olanlar:
- Bu ayın dört rakamı, her biri geçen ayla karşılaştırmalı.
- Aralığı sekmelerle seçilen tek bir grafik.
- Her biri kendi sayfasını açan en yeni on sipariş.
- Sayfalarımla bir kenar çubuğu; telefonda bir çekmece.

Kontroller için Liquid Glass UI bileşenlerini kullan. Gerçek dosyalar olarak kurulurlar: kendi camını yazma.

Muhtemelen doğru olanlar: `GlassSidebar`, `GlassStat`, `GlassChart`, `GlassTabs`, `GlassTable`, `GlassSkeleton` ve `GlassEmptyState`. Daha uygun olan yerde başkalarını al.

Bir şey yazmadan önce https://liquidglasskit.vercel.app/docs/layout.md sayfasını (ya da liquid-glass MCP sunucusunun `get_guide` aracını, "layout") ve kullandığın her bileşenin sayfasını oku: https://liquidglasskit.vercel.app/docs/<bileşen>.md (ya da `get_component`). Hepsi https://liquidglasskit.vercel.app/llms.txt içinde listeli.

- Sayfadaki komutla, sonuna `--overwrite` ekleyerek, hepsini tek seferde kur.
- `components/liquid-glass/` içindeki dosyaları asla düzenleme.
- Cam kontroller içindir. İçerik tek bir sakin panelin üstünde durur, cam asla camın üstüne gelmez.
- Bir kontrol satırında tek boy. İki cam buton arasında en az 8 px.
- Benim verilerimi, rotalarımı ve sözcüklerimi kullan. Eksik olanı uydurmak yerine bana sor.
- Yüklenirken, hiçbir şey yokken ve başarısız olunca ne görüneceğini de yap.

Proje tip denetiminden geçip derlendiğinde, her şeye klavyeyle ulaşılıp kullanılabildiğinde ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra ne yaptığını birkaç satırda anlat.
```

## Giriş

```text
Uygulamamın giriş ve kayıt ekranını kur.

Önemli olanlar:
- E-posta ve parola; hata iletisi kendi alanının altında.
- Yeni hesapta parola kurallarım ve parolanın gücü.
- Ardından e-postadan 6 haneli bir kod; 30 saniye sonra yeniden gönderilebilen.
- Geri kalandan ayrılmış bir Google ile devam et.

Kontroller için Liquid Glass UI bileşenlerini kullan. Gerçek dosyalar olarak kurulurlar: kendi camını yazma.

Muhtemelen doğru olanlar: `GlassPanel`, `GlassForm`, `GlassField`, `GlassInput`, `GlassPasswordInput`, `GlassOtpInput`, `GlassSeparator` ve `GlassButton`. Daha uygun olan yerde başkalarını al.

Bir şey yazmadan önce https://liquidglasskit.vercel.app/docs/layout.md sayfasını (ya da liquid-glass MCP sunucusunun `get_guide` aracını, "layout") ve kullandığın her bileşenin sayfasını oku: https://liquidglasskit.vercel.app/docs/<bileşen>.md (ya da `get_component`). Hepsi https://liquidglasskit.vercel.app/llms.txt içinde listeli.

- Sayfadaki komutla, sonuna `--overwrite` ekleyerek, hepsini tek seferde kur.
- `components/liquid-glass/` içindeki dosyaları asla düzenleme.
- Cam kontroller içindir. İçerik tek bir sakin panelin üstünde durur, cam asla camın üstüne gelmez.
- Bir kontrol satırında tek boy. İki cam buton arasında en az 8 px.
- Benim verilerimi, rotalarımı ve sözcüklerimi kullan. Eksik olanı uydurmak yerine bana sor.
- Yüklenirken, hiçbir şey yokken ve başarısız olunca ne görüneceğini de yap.

Proje tip denetiminden geçip derlendiğinde, her şeye klavyeyle ulaşılıp kullanılabildiğinde ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra ne yaptığını birkaç satırda anlat.
```

## Bir kayıt listesi

```text
Bütün siparişlerimin sayfasını kur.

Önemli olanlar:
- Sıralanan, sayfasında 25 satır olan bir tablo.
- Durum, tutar ve tarih filtreleri; bir görünüm paylaşılabilsin diye adreste tutulan.
- Satırlar seçiliyken: dışa aktar ya da gönderildi olarak işaretle.
- Bir sipariş, listeden çıkmadan yanda açılır.

Kontroller için Liquid Glass UI bileşenlerini kullan. Gerçek dosyalar olarak kurulurlar: kendi camını yazma.

Muhtemelen doğru olanlar: `GlassDataTable`, `GlassFilters`, `GlassActionBar`, `GlassSheet`, `GlassDescriptionList`, `GlassStatusDot` ve `GlassEmptyState`. Daha uygun olan yerde başkalarını al.

Bir şey yazmadan önce https://liquidglasskit.vercel.app/docs/layout.md sayfasını (ya da liquid-glass MCP sunucusunun `get_guide` aracını, "layout") ve kullandığın her bileşenin sayfasını oku: https://liquidglasskit.vercel.app/docs/<bileşen>.md (ya da `get_component`). Hepsi https://liquidglasskit.vercel.app/llms.txt içinde listeli.

- Sayfadaki komutla, sonuna `--overwrite` ekleyerek, hepsini tek seferde kur.
- `components/liquid-glass/` içindeki dosyaları asla düzenleme.
- Cam kontroller içindir. İçerik tek bir sakin panelin üstünde durur, cam asla camın üstüne gelmez.
- Bir kontrol satırında tek boy. İki cam buton arasında en az 8 px.
- Benim verilerimi, rotalarımı ve sözcüklerimi kullan. Eksik olanı uydurmak yerine bana sor.
- Yüklenirken, hiçbir şey yokken ve başarısız olunca ne görüneceğini de yap.

Proje tip denetiminden geçip derlendiğinde, her şeye klavyeyle ulaşılıp kullanılabildiğinde ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra ne yaptığını birkaç satırda anlat.
```

## Bir ödeme akışı

```text
Mağazamın ödeme akışını kur.

Önemli olanlar:
- Üç adım: adres, teslimat, ödeme. Bir adım, sonraki açılmadan önce denetlenir.
- Teslimat, fiyatı ve günü yazan kartlardan seçilir.
- Toplam hep görünür ve her seçimi izler.
- Ödeme kaydırarak yapılır; başarısız olursa bunu ve nedenini söyler.

Kontroller için Liquid Glass UI bileşenlerini kullan. Gerçek dosyalar olarak kurulurlar: kendi camını yazma.

Muhtemelen doğru olanlar: `GlassStepper`, `GlassForm`, `GlassField`, `GlassInput`, `GlassPhoneInput`, `GlassNativeSelect`, `GlassChoiceCard`, `GlassDescriptionList`, `GlassSlideToConfirm` ve `GlassAlert`. Daha uygun olan yerde başkalarını al.

Bir şey yazmadan önce https://liquidglasskit.vercel.app/docs/layout.md sayfasını (ya da liquid-glass MCP sunucusunun `get_guide` aracını, "layout") ve kullandığın her bileşenin sayfasını oku: https://liquidglasskit.vercel.app/docs/<bileşen>.md (ya da `get_component`). Hepsi https://liquidglasskit.vercel.app/llms.txt içinde listeli.

- Sayfadaki komutla, sonuna `--overwrite` ekleyerek, hepsini tek seferde kur.
- `components/liquid-glass/` içindeki dosyaları asla düzenleme.
- Cam kontroller içindir. İçerik tek bir sakin panelin üstünde durur, cam asla camın üstüne gelmez.
- Bir kontrol satırında tek boy. İki cam buton arasında en az 8 px.
- Benim verilerimi, rotalarımı ve sözcüklerimi kullan. Eksik olanı uydurmak yerine bana sor.
- Yüklenirken, hiçbir şey yokken ve başarısız olunca ne görüneceğini de yap.

Proje tip denetiminden geçip derlendiğinde, her şeye klavyeyle ulaşılıp kullanılabildiğinde ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra ne yaptığını birkaç satırda anlat.
```

## Bir asistanla sohbet

```text
Yapay zekâ asistanımın sohbetini kur.

Önemli olanlar:
- Sorularım balon, yanıtları yazıldıkça beliren düz metin.
- Yanıtlamadan önce ne yaptığı, tek satıra katlanmış.
- Dosyalar, model seçimi ve yanıt verirken Durdur olan bir ileti kutusu.
- Liste yanıtı izler; yukarı kaydırdığımda olduğum yerde kalır.

Kontroller için Liquid Glass UI bileşenlerini kullan. Gerçek dosyalar olarak kurulurlar: kendi camını yazma.

Muhtemelen doğru olanlar: `GlassMessageScroller`, `GlassMessage`, `GlassProse`, `GlassCodeBlock`, `GlassTrace`, `GlassPromptInput`, `GlassAttachment` ve `GlassMarker`. Daha uygun olan yerde başkalarını al.

Bir şey yazmadan önce https://liquidglasskit.vercel.app/docs/layout.md sayfasını (ya da liquid-glass MCP sunucusunun `get_guide` aracını, "layout") ve kullandığın her bileşenin sayfasını oku: https://liquidglasskit.vercel.app/docs/<bileşen>.md (ya da `get_component`). Hepsi https://liquidglasskit.vercel.app/llms.txt içinde listeli.

- Sayfadaki komutla, sonuna `--overwrite` ekleyerek, hepsini tek seferde kur.
- `components/liquid-glass/` içindeki dosyaları asla düzenleme.
- Cam kontroller içindir. İçerik tek bir sakin panelin üstünde durur, cam asla camın üstüne gelmez.
- Bir kontrol satırında tek boy. İki cam buton arasında en az 8 px.
- Benim verilerimi, rotalarımı ve sözcüklerimi kullan. Eksik olanı uydurmak yerine bana sor.
- Yüklenirken, hiçbir şey yokken ve başarısız olunca ne görüneceğini de yap.

Proje tip denetiminden geçip derlendiğinde, her şeye klavyeyle ulaşılıp kullanılabildiğinde ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra ne yaptığını birkaç satırda anlat.
```

## Bir tanıtım sayfası

```text
Ürünümün tanıtım sayfasını kur.

Önemli olanlar:
- Logom, üç bağlantı ve tek bir buton olan bir üst çubuk.
- Ne olduğunu söyleyen tek cümle, tek buton ve camın arkasında bir resmi.
- Yaptığı üç şey, her biri bir resimle; daire içinde ikon yok.
- Fiyatlar, sorular ve bir alt bölüm.

Kontroller için Liquid Glass UI bileşenlerini kullan. Gerçek dosyalar olarak kurulurlar: kendi camını yazma.

Muhtemelen doğru olanlar: `GlassNavbar`, `GlassButton`, `GlassImage`, `GlassChoiceCard`, `GlassAccordion` ve `GlassMarquee`. Daha uygun olan yerde başkalarını al.

Bir şey yazmadan önce https://liquidglasskit.vercel.app/docs/layout.md sayfasını (ya da liquid-glass MCP sunucusunun `get_guide` aracını, "layout") ve kullandığın her bileşenin sayfasını oku: https://liquidglasskit.vercel.app/docs/<bileşen>.md (ya da `get_component`). Hepsi https://liquidglasskit.vercel.app/llms.txt içinde listeli.

- Sayfadaki komutla, sonuna `--overwrite` ekleyerek, hepsini tek seferde kur.
- `components/liquid-glass/` içindeki dosyaları asla düzenleme.
- Cam kontroller içindir. İçerik tek bir sakin panelin üstünde durur, cam asla camın üstüne gelmez.
- Bir kontrol satırında tek boy. İki cam buton arasında en az 8 px.
- Benim verilerimi, rotalarımı ve sözcüklerimi kullan. Eksik olanı uydurmak yerine bana sor.
- Yüklenirken, hiçbir şey yokken ve başarısız olunca ne görüneceğini de yap.

Proje tip denetiminden geçip derlendiğinde, her şeye klavyeyle ulaşılıp kullanılabildiğinde ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra ne yaptığını birkaç satırda anlat.
```

## Elindeki kontrollere cam

```text
Sayfalarımdan birindeki kontrolleri Liquid Glass bileşenleriyle değiştir. Sayfa: (dosyası ya da adresi).

Önemli olanlar:
- Önce orada ne olduğunu ve yerine neyin geleceğini listele; bir şeyi değiştirmeden listeyi bana göster.
- Kontrollerin yaptığı iş, adları ve testleri olduğu gibi kalır.
- Paneller ve metinler sade kalır; her şey cam olmak zorunda değil.

Kontroller için Liquid Glass UI bileşenlerini kullan. Gerçek dosyalar olarak kurulurlar: kendi camını yazma.

Bir şey yazmadan önce https://liquidglasskit.vercel.app/docs/layout.md sayfasını (ya da liquid-glass MCP sunucusunun `get_guide` aracını, "layout") ve kullandığın her bileşenin sayfasını oku: https://liquidglasskit.vercel.app/docs/<bileşen>.md (ya da `get_component`). Hepsi https://liquidglasskit.vercel.app/llms.txt içinde listeli.

- Sayfadaki komutla, sonuna `--overwrite` ekleyerek, hepsini tek seferde kur.
- `components/liquid-glass/` içindeki dosyaları asla düzenleme.
- Cam kontroller içindir. İçerik tek bir sakin panelin üstünde durur, cam asla camın üstüne gelmez.
- Bir kontrol satırında tek boy. İki cam buton arasında en az 8 px.
- Benim verilerimi, rotalarımı ve sözcüklerimi kullan. Eksik olanı uydurmak yerine bana sor.
- Yüklenirken, hiçbir şey yokken ve başarısız olunca ne görüneceğini de yap.

Proje tip denetiminden geçip derlendiğinde, her şeye klavyeyle ulaşılıp kullanılabildiğinde ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra ne yaptığını birkaç satırda anlat.
```

## İkinci bir bakış

```text
Uygulamamın Liquid Glass UI'ı nasıl kullandığına bak ve neyin değişmesi gerektiğini söyle. Henüz hiçbir şeyi değiştirme.

Önemli olanlar:
- `components/liquid-glass/` içinde artık kurulduğu gibi olmayan dosyalar.
- Kitte olduğu hâlde elle yazılmış kontroller.
- Cam üstünde cam, tek satırda iki boy, adı olmayan ikonlar, 8 px'ten yakın butonlar.
- Klavyeyle, koyu temada ya da 390 px genişliğinde çalışmayanlar.

Kontroller için Liquid Glass UI bileşenlerini kullan. Gerçek dosyalar olarak kurulurlar: kendi camını yazma.

Bir şey yazmadan önce https://liquidglasskit.vercel.app/docs/layout.md sayfasını (ya da liquid-glass MCP sunucusunun `get_guide` aracını, "layout") ve kullandığın her bileşenin sayfasını oku: https://liquidglasskit.vercel.app/docs/<bileşen>.md (ya da `get_component`). Hepsi https://liquidglasskit.vercel.app/llms.txt içinde listeli.

- Sayfadaki komutla, sonuna `--overwrite` ekleyerek, hepsini tek seferde kur.
- `components/liquid-glass/` içindeki dosyaları asla düzenleme.
- Cam kontroller içindir. İçerik tek bir sakin panelin üstünde durur, cam asla camın üstüne gelmez.
- Bir kontrol satırında tek boy. İki cam buton arasında en az 8 px.
- Benim verilerimi, rotalarımı ve sözcüklerimi kullan. Eksik olanı uydurmak yerine bana sor.
- Yüklenirken, hiçbir şey yokken ve başarısız olunca ne görüneceğini de yap.

Proje tip denetiminden geçip derlendiğinde, her şeye klavyeyle ulaşılıp kullanılabildiğinde ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra ne yaptığını birkaç satırda anlat.
```

## Kendininki

- Ekranın ne için olduğu, tek cümleyle, ve onu kimin kullandığı.
- Üstünde ne olduğu, önem sırasıyla.
- Verinin nereden geldiği ve yüklenirken, hiç yokken ve başarısız olunca ne olacağı.
- Neyin değişmemesi gerektiği.

## Tüm bileşenler

[Tüm bileşenler](https://liquidglasskit.vercel.app/tr/docs/components)

Source: https://liquidglasskit.vercel.app/tr/docs/prompts
