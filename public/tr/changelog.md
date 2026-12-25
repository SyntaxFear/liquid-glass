# Sürüm notları

## v4.30

### v4.30.5 — 2026-12-25

Tek bir canlı sıvı damlasıyla yeni bir ana sayfa.

**İyileştirildi**

- Ana sayfa baştan sona yeni: sade bir sayfa ve içinden geçen tek bir sıvı cam damlası. Onu çek, ona dokun ve kitin kendi denetimleriyle şekillendir. Bütün bileşenler tek bir listede, canlı ve neye ihtiyacın olduğunu söyleyerek bulunuyor; sözler de kod bilen bilmeyen herkes için.

### v4.30.4 — 2026-12-25

Gösterdiği bileşenlerden yapılmış yeni bir ana sayfa.

**İyileştirildi**

- Ana sayfa yeni: saatini senin çevirdiğin bir manzara, sayfanın üzerinde taşıyabildiğin bir cam damlası, türlerine göre canlı bütün bileşenler, denenecek bütün ekranlar ve kodlama ajanınla çalışmak üzerine bir bölüm.
- Sitenin artık kendi adresi var, liquidglasskit.vercel.app; bütün kurulum komutları, istemler ve ayarlar onu söylüyor. Ziyaretçi saymıyor, sponsor göstermiyor. Liquid Glass'ı Bilal Gürsen başlattı; 4.0.1'e kadar olan sürümler asıl projenin; başlatanın adı lisansta ve sitenin altında duruyor.

### v4.30.3 — 2026-12-25

Kodlama ajanın için: her bileşene bir istem, bir MCP sunucusu ve daha hızlı okunan bir skill.

**Yeni**

- [MCP sunucusu](https://liquidglasskit.vercel.app/tr/docs/mcp.md): Bir MCP sunucusu: ajanın bir ihtiyaca uyan bileşeni bulur, sayfasını okur, kurulum komutunu alır ve kodunu denetletir; işinden ayrılmadan. Bilgisayarında, dokümanlar içinde olarak çalışır.
- [İstemler](https://liquidglasskit.vercel.app/tr/docs/prompts.md): İstemler: her bileşenin sayfasında, seçtiğin ajana göre yazılmış bir istem var; bütün ekranlar ve elindekiler üzerinde çalışmak için de dokuz tane.

**İyileştirildi**

- [Yapay zekâ ajanları için](https://liquidglasskit.vercel.app/tr/docs/ai.md): Claude Code, Codex, OpenCode, Grok Build (Cursor), GitHub Copilot, Antigravity ve başka her ajan için kurulum, istediğini nasıl söyleyeceğin ve bir ajanın kitle nasıl çalıştığı.

**Düzeltildi**

- [Yapay zekâ ajanları için](https://liquidglasskit.vercel.app/tr/docs/ai.md): Skill yeniden kuruluyor: ilk satırlarındaki bir iki nokta yüzünden kurucu onu atlıyordu. Uzunluğu da yarısından biraz fazlasına indi.

### v4.30.2 — 2026-12-24

Tek el: her bileşen kitin kendi parçalarından, aynı camın üstünde, aynı ışık ve hareketle.

**Yeni**

- [Kurulum](https://liquidglasskit.vercel.app/tr/docs/installation.md): Başka bir kütüphanenin Select'i ya da menüsü bir Dialog'un, Sheet'in ya da Popover'ın arkasında değil üstünde nasıl açılır ve jsdom'daki bir testin neye ihtiyacı var.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Okunan şeyler artık beyaz bir kutuda değil, camın üstünde duruyor: tablolar, listeler, ağaçlar, kod, kenar çubuğu ve etkinlik takvimi GlassPanel'in, yani yerinde duran Accordion camının üstünde. Kaç satır olursa olsun her birine tek bir levha. Kendi içeriğin için de hazır.
- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Camın üstündeki bir butonun, nerede durursa dursun, dört boyda tek bir görünüşü var: kapatma, yeniden deneme, araç, yanıt. Elle yapılmış kırk kadarı ona yer verdi ve her birine basınca çevresindeki cam aydınlanıyor. Adı GlassSoftButton; kendi yüzeylerin için de var.
- Üzerine gelince beliren griler, köşeler, yazı boyları ve süreler her yerde aynı birkaç değer: kitin başladığı değerler. Camın üstündeki yazılar sayfanın temasını değil camın arkasını izliyor; böylece her rengin üstünde okunuyor.
- Button Group, yan yana duran her kontrol gibi tam 32, 40 ve 48 piksel boyunda; Menu'deki kısayollar da daha sakin.
- Zıplayan şeyler artık kayıyor: Alert ve Code Block yeni boyuna, Item'ın seçili satırı, grafiğin ölçeği, her yumuşak butonun yazısı. Kapanan şey, gidene kadar yazısını koruyor.
- Silinen satır, nereden silinirse silinsin katlanarak gidiyor ve çevresindeki panel de onunla geliyor.
- Kapalı bir Button Group, Toggle Group, Split Button, Toolbar ya da Menubar tek parça olarak soluyor ve Toolbar'da yan yana basılı iki araç birleşiyor.
- Yan yana alanlar telefonda satırı paylaşıyor; Tabs, Toggle Group, Button Group ve Chip bir sütunda yalnızca içindekiler kadar geniş.

**Düzeltildi**

- Azaltılmış harekette Sheet aşağı atlamak yerine durduğu yerde soluyor. Collapsible bir sütunun içinde de akıcı kapanıyor. Phone Input'un listesi artık boş açılmıyor, Filters da camın üstüne cam koymuyor.
- Görünüme girdiği anda sayfa meşgulse bazen hiç belirmeyen cam artık her zaman beliriyor. Camın içinde kayan içerik ona sayfanın yeni resimlerini aldırmıyor; camın üstündeki uzun listeler ve tablolar çok daha hafif.
- [GlassScrollArea](https://liquidglasskit.vercel.app/tr/docs/scroll-area.md): Her yerde tek kaydırma çubuğu. Select, Combobox ve Phone Input listeleri, menüler, sheet'ler, tablolar, kod ve uzun metin alanları, çubukları hep gösteren bilgisayarlarda tarayıcının gri çubuğunu gösteriyor ve onun kadar daralıyordu. Artık hepsinde Scroll Area'nın tutamağı var; kendi kutun için de: GlassScrollBar.
- Alanlar: tarayıcının doldurduğu yer soluk bir kutu değil, cam kalıyor ve gerçekten gönderiliyor; formu sıfırlamak her kontrolü geri alıyor; salt okunur, kapalı ve zorunlu her yerde aynı davranıyor. Bir Combobox'a seçeneğin tam adını yazıp çıkınca o seçiliyor.
- Açılan her şey pencerenin içinde kalıyor: uzun menü kayıyor, alt menü telefonda satırının altına iniyor, uzun adlar satır atlıyor ve uzun bir sorunun yanıtları gözden kaybolmuyor. Kaydırma çubuğunun yanında kararan sayfa son piksele kadar kararıyor.
- Paneldeki cam açık ya da koyu oluşunu o panelden alıyor; Tabs, Pagination ve Tab Bar'daki yazılar üstünde durdukları camı izliyor; sayfanın teması değişince bütün cam da değişiyor, bir şey açılırken bile.
- Tarih ve planlama: iki haneyle yazılan yıl bu yüzyıldan, bir aralık baştan sona yazılabiliyor, saat temizlenebiliyor ve sürüklemeden sonra boşluk tuşu yeni bir etkinlik açmıyor.
- Klavye ve ekran okuyucu: tek bir odak halkası, her yerde tam; her simge butonunda ipucu; hiçbir şey iki kez okunmuyor; Escape her seferinde tek şeyi kapatıyor. Windows yüksek karşıtlığın kendi görünümü var, baskıda son sayılar çıkıyor.
- Açılan bir şeye çift tıklamak içinden bir şey seçmiyor, bir diyaloğun içindeki soru diyalogla birlikte gidiyor ve kaydırma çubuğu yalnızca kayan bir şey varsa görünüyor.
- Eldeki satır Sortable List'i artık daraltmıyor, Data Table'da bir satır silinince alttakiler kayarak yükseliyor, Banner başlığın üstüne değil altına açılıyor ve 12 saatlik bir sayfada yazılan 14:30 artık 2:30 PM.
- Boyutlar: className ile verdiğin genişlik ya da yükseklik her zaman geçerli, panolar başka şeylerin yanında bütün görünüyor; listeler, menüler ve alanlar dar yerde daralıyor.
- Popover, hover card ya da etkinlik içindeki kendi butonunla sheet ya da diyalog açabiliyorsun; içindeki uzun form yanıtların altında kayıyor ve type="submit" verilen GlassSheetClose formu gönderiyor.
- Message Scroller, eski mesajlar yüklenirken okuduğun mesajı yerinde tutuyor; yalnızca fotoğraf olan mesaja da yanıt verilebiliyor ve Date Reel yazılan dakikayı kaydediyor.
- Accordion'daki uzun sorular telefonda satır atlıyor, uzun bir Carousel'in noktaları pencerede kalıyor; anahtarlar, kaydırıcılar ve adımlar açık bir sayfanın koyu bölümüne uyuyor.
- Popover ya da diyalog içindeki form bir kez gönderiliyor ve yalnızca kendi panelini kapatıyor, Enter ile ve azaltılmış harekette de; genişlettiğin diyalog ya da sheet telefonun içinde kalıyor.
- Item: üç nokta menüsünden silinen satır, bir sorudan ya da sunucunun yanıtından sonra listenden gerçekten çıkana kadar duruyor ve ancak o zaman katlanıyor.
- Bir sayfadan kopyaladığın kod artık o sayfadaki komutlardan sonra derleniyor: her örnek bileşenin kendi dosyasından içe aktarıyor; başka bir bileşen ya da ikon seti kullanıyorsa sayfa bunu komutuyla birlikte söylüyor. Yeni bir Vite projesi kitle olduğu gibi derleniyor, Next.js'te `"use client"` gereken örneklerde de bu satır var.
- React'in kendi alanları gibi `value` ve `onChange` ile yazılan alanlar artık yazarken harf kaybetmiyor.
- Lightbox'ı kapatan dokunuş artık arkadaki sayfaya basmıyor, menü sorduğu sorudan önce kapanıyor ve Sidebar'ın sheet'i sayfa seçilince kapanıyor.
- Message Scroller, çevresinde ne silinir, katlanır ya da büyürse büyüsün okuduğun satırı tutuyor; elle kopyalanan cümle de yalnızca görünenden oluşuyor.
- [GlassMessage](https://liquidglasskit.vercel.app/tr/docs/message.md): Message'da hızlı gelen bir yanıt yazıldıkça görünüyor: sözcükleri artık geride kalmıyor.
- shadcn CLI ile kurulan bileşenler artık bu sitedeki dosyaların aynısı: CLI, base stillerinde onları yeniden yazıyordu; Split Button ve Item bozuk çıkıyordu. `next build` geçiyor, linter'ın ve derleyici ayarların dosyalara karışmıyor, yeni bir kurulum UI SDK'nın tam sürümünü koruyor. Checkbox, Slider, Switch ve öteki kontroller, başka bir şey belirlemiyorsa sistemin karanlık modunu izliyor. Bir JavaScript projesinde artık `components.json` içinde `"tsx": true` gerekiyor.
- Hata mesajları: görünürken değişen mesaj artık değişmiş olarak görünüyor, sözü olmayan yer kaplamıyor, aynı anda iki mesajdan ilki gösteriliyor. `null` değer artık hata değil, boş alan.
- Prompt Input'un model menüsü seçince kapanıyor; Timeline, Stepper, Breadcrumb, Stat, Chart ve diğerleri bir yazının içinde kendi görünümünü koruyor; Checkbox ve Switch tablo satırının ortasında duruyor.
- Bir Switch'in üstünden sayfayı kaydıran parmak artık onu çevirmiyor ve parmakla kaydırmak sonraki dokunuşu yutmuyor.
- Kendi WebGL tuvalleri çok olan bir sayfada tarayıcı camı kapatabilir: Select, Dropdown Menu, Popover ve açılan her şey artık orada da görünüyor. Switch, Slider ve Checkbox yakınlaştırdıktan sonra net kalıyor.
- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Karanlık bir Card üzerinde Progress, Knob, Checkbox ve Radio Group artık siyahın değil, kartın grisinin üstünde duruyor.
- Radio Group ve Choice Card: daha önce hiçbir şey seçilmemişken de, bir şey seçilince hata kayboluyor.
- Action Bar, bir iletişim kutusundaki sorudan sonra da odağı geri veriyor; zorunlu renklerde odak Emoji Picker'da, boş bir tarihte ve tablo sütununun kenarında görünüyor. Bir yanıt yazılırken kodun bir mesaja gidebiliyor.
- Telefonda: Dialog ve Sheet klavyenin üstünde duruyor; sayfayı biraz eğik kaydıran parmak artık Slider'ı, videonun zaman çizgisini ya da kırpıcının yakınlaştırmasını oynatmıyor.
- Message Scroller, yanıt bir dizeden HTML olarak gelirken de (marked ve benzerleri) okuyanın yerini koruyor ve parmağı bırakıyor. Yazılmakta olan bir Code Block kaydırıldığı yerde kalıyor; süren bir yanıt baştan belirmiyor.
- Bir yazıdaki GlassImage yuvarlak köşelerine yeniden kavuştu; etiketli Switch yanındaki sözcüklerle aynı hizada duruyor.
- Next.js geliştirme modunda, sunucu bileşeninden gelen düz bir öğeyle `asChild` artık sayfayı durdurmuyor. Sunucu bileşeninde yazılan, gruplardan oluşan bir Button Group yeniden ayrı cam gövdelerden oluşuyor.
- Kurulum sayfası artık terminal olmadan nasıl kurulacağını, sonradan nasıl bileşen ekleneceğini ve elle kopyalarken ESLint'e ne söyleneceğini anlatıyor.
- Kendi grid'inde yan yana duran iki Field, biri mesaj gösterince de aynı hizada kalıyor. Number Input sayfanın dili değişince ona uyuyor. Bir React action'ıyla düğme, action sürdüğü sürece bekliyor; `GlassFormSubmit` bunu kendiliğinden söylüyor.
- Kaydırılan bir formun dibindeki alanın mesajı görünür yere geliyor. Ana ekrandaki bir uygulamada Dialog ve Sheet telefonun çentiğinden uzak duruyor.
- Devre dışı bir düğmen artık Menu'sünü ya da Dropdown Menu'sünü açmıyor; devre dışı Filters da öyle. Calendar ve Date Range Picker'da başlamış bir aralık, ulaşamadığı daha geç bir güne basınca yerini yenisine bırakıyor; önceden onu yalnız Escape bırakıyordu. Lightbox'taki video hemen kapanıyor.
- Çevresi yüzünden kapalı olan bir düğme (devre dışı bir Input Group, Field ya da fieldset) Menu'sünü ya da Dropdown Menu'sünü kapalı tutuyor. Yandaki Sheet dikey boşluğunu yeniden dinliyor (bir başlığın altında `mt-16`), Field `content-center`'ı, Dialog eksi bir yeri. Azaltılmış harekette de, kayan bir formun dibindeki mesaj görünür yere getiriliyor. Başka bir kütüphanenin diyaloğu açıkken bildirime basılabiliyor.
- Bir Dialog'un ya da Sheet'in içinde liste, menü ya da takvim açıkken karartmaya basmak yalnız onu kapatıyor. Eskiden altındaki pano da, formunda yazılı olanla birlikte gidiyordu.
- Switch, Checkbox, Radio Group ve Slider, öteki bileşenler gibi senin kodunun dediğini gösteriyor: almadığın bir değişiklik (yeni değer vermeyen bir `onChange`) gösterilmiyor ve formla gönderilmiyor. `onChange` verilmezse eskisi gibi kendi durumlarını tutuyorlar.
- Tabs ve Toggle Group, kapalı bir Field içinde kapanıyor ve soluyor. Seçeneği olmayan bir Select bunu söylüyor, satırı olmayan bir Item Group yer kaplamıyor. Bir Item'ın `media` alanındaki onay kutusuna basılabiliyor. Dialog'un altındaki satırda formun düğmesi yanındakiyle aynı boyda. Phone Input ve Rich Text Editor, formun sıfırlandığını haber veriyor.
- Başkalarının sözleri: giriş yöntemi açıkken yazılan bir telefon numarası (geniş rakamlar) yazıldığı gibi kalıyor. Sağdan sola bir sayfada Slider ve Image Cropper'ın yakınlaştırması, ikonlarının ve ok tuşlarının söylediği yöne gidiyor. Slide to Confirm'de uzunca bir yönerge kesilmek yerine iki satıra geçiyor. Field, Checkbox, Radio Group, Switch ve Progress etiketlerinde uzun bir sözcük bölünüyor. Azaltılmış harekette Badge sözcüğü kadar geniş, Calendar'ın okları da çok dar bir kartın içinde kalıyor.
- Switch, Checkbox, Radio Group ve Field etiketleri geniş bir komşunun yanında sözcüklerini bölmüyor. Progress, video ve tablo; Message, Alert ve Accordion öğesinin içinde genişliğini koruyor. Yumuşak düğme, sınıfınızdaki hover rengini alıyor; iletişim kutusunun altındaki bağlantı bağlantı olarak kalıyor; `null`, Checkbox'ı işaretsiz bırakıyor.
- 12 saatlik düzende yazılan bir saat, sayfa 24 saatlik bir dile geçince Time Picker, Date Picker ve Date Reel'de aynı kalıyor. Kalem de parmak gibi bir kartın, etkinliğin ya da satırın üstünden sayfayı kaydırıyor. Açık bir iletişim kutusunun arkasındaki Action Button artık odağı almıyor.

### v4.30.1 — 2026-12-24

Tüm bileşenlerin kendi sayfası var, menüler türlere göre ve bir sayfa yalnız gösterdiğini yüklüyor.

**Yeni**

- [Tüm bileşenler](https://liquidglasskit.vercel.app/tr/docs/components.md): Her bileşen, canlı ve türünün adı altında. Eskiden girişin ortasındaydılar, girişin metninin geri kalanı da hepsinin altında kalıyordu; artık kendi sayfaları var ve her biri sen yaklaştıkça geliyor.

**İyileştirildi**

- Dokümanın yanındaki menü ve telefondaki menü, bileşenleri ne işe yaradıklarına göre sıralıyor ve bulunduğun sayfada açılıyor. Önceki ve sonraki de aynı sırayı izliyor.
- Bir doküman sayfası artık her bileşenin değil, yalnız kendi dilindeki kendi metnini ve kendi örneklerini yüklüyor.
- [Yapay zekâ ajanları için](https://liquidglasskit.vercel.app/tr/docs/ai.md): Skill'de artık her bileşenin kendi dosyası ve hepsinin kısa bir dizini var; ajan yalnız kullandıklarını okuyor.

**Düzeltildi**

- Telefonun kenarına yakın geniş bir alan ya da cam panel artık sayfayı yana kaydırmıyor: camın kendi çevresine çizdiği, sayfanın genişliğine sayılmıyor.
- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Azaltılmış harekette Action Button'ın oku dururken artık hep ayrı duruyor; ara sıra butonun içinde başlıyordu.

### v4.30.0 — 2026-12-24

Prompt Input, Questionnaire ve Trace.

**Yeni**

- [GlassPromptInput](https://liquidglasskit.vercel.app/tr/docs/prompt-input.md): Prompt Input, bir asistanla konuşulan kutudur: yazılanla ve üstüne bırakılan dosyalarla büyür, listelerini / ve @ ile açar, söyleneni yazar; yanıt gelirken gönder butonu Durdur olur.
- [GlassQuestionnaire](https://liquidglasskit.vercel.app/tr/docs/questionnaire.md): Questionnaire birkaç şeyi teker teker sorar: bir yanıta ya da numarasına bas, cam boyutunu alırken sonraki soru kayarak gelir. Sonunda bütün yanıtlar kartın üstünde durur ve her biri hâlâ değiştirilebilir.
- [GlassTrace](https://liquidglasskit.vercel.app/tr/docs/trace.md): Trace, bir asistanın yanıtına giderken ne yaptığını gösterir: düşünceler, aramalar ve araçlar adım adım; çalışırken açık, bitince tek satır: "Worked for 12s". Kaynakları çip olarak durur, yanıttaki bir numara da arkasındaki sayfayı anlatan bir kart açar.

## v4.29

### v4.29.0 — 2026-12-24

Message, Message Scroller, Marker ve Attachment.

**Yeni**

- [GlassMessage](https://liquidglasskit.vercel.app/tr/docs/message.md): Message bir konuşmanın tek sırasıdır: bir balon ya da sözcükleri yazıldıkça beliren uzun bir asistan cevabı. Aynı kişinin mesajları birleşir; her birinin durumu, tepkileri, dosyaları ve onunla yapılabilecekler olabilir.
- [GlassMessageScroller](https://liquidglasskit.vercel.app/tr/docs/message-scroller.md): Message Scroller bir konuşmanın yaşadığı kutudur: sondayken en yeniyi izler, yukarı kaydırdığında ya da eski mesajlar yüklendiğinde yerini pikseli pikseline tutar; cam bir buton yenileri sayar ve seni oraya götürür.
- [GlassMarker](https://liquidglasskit.vercel.app/tr/docs/marker.md): Marker, konuşmada kimsenin söylemediği satırdır: bir gün, 3 yeni mesaj, katılan biri. Hap olarak, günü geçerken yukarıda kalır.
- [GlassAttachment](https://liquidglasskit.vercel.app/tr/docs/attachment.md): Attachment bir mesajla giden dosya ya da resimdir: bir kare ya da satır, yoldayken bir halka, başarısız olunca yeniden dene. Bir grupta resme basınca Lightbox'ta açılır.

## v4.28

### v4.28.0 — 2026-12-24

Video Player, Audio Player ve Voice Input.

**Yeni**

- [GlassVideoPlayer](https://liquidglasskit.vercel.app/tr/docs/video-player.md): Video Player bir videonun kontrollerini, akıp geçen görüntüyü büken tek bir berrak cam hapta toplar; ortadaki mercek oynatınca görüntünün içinde erir. Altyazı, hız, resim içinde resim, tam ekran ve alışılmış tuşlar içindedir. Bunun için Slider'ın bir `trackColor`'ı, ikinci bir dolgusu (`buffered`) ve ekran okuyucunun söyledikleri için bir `format`'ı var.
- [GlassAudioPlayer](https://liquidglasskit.vercel.app/tr/docs/audio-player.md): Audio Player bir sesli mesajı tek satırda, bir şarkıyı kapağıyla bir kart olarak çalar. Ses çubuklar halinde çizilir; bir merceğe dönüşen bir damla onların üstünde gider. Bir sayfada aynı anda tek bir oynatıcı duyulur.
- [GlassVoiceInput](https://liquidglasskit.vercel.app/tr/docs/voice-input.md): Voice Input söyleneni kaydeder: camdan yuvarlak bir buton, canlı ses düzeyi ve süreyle bir hapa dönüşür ve başladığı yerden gönderir. Bas ya da basılı tut, vazgeçmek için uzağa kaydır. Bir Blob ve tarayıcının duyduğu yerde sözcükleri verir.

## v4.27

### v4.27.0 — 2026-12-24

QR Code ve Marquee.

**Yeni**

- [GlassQrCode](https://liquidglasskit.vercel.app/tr/docs/qr-code.md): QR Code telefon kamerası için bir bağlantı çizer: damlalar gibi birbirine karışan kareler, ortada senin işaretin, ne verirsen ver okunur kalan renkler. PNG olarak ya da baskı için SVG olarak kaydedilebilir.
- [GlassMarquee](https://liquidglasskit.vercel.app/tr/docs/marquee.md): Marquee, logolar ve alıntılar için sonu gelmeyen bir sıradır. İşaretçinin altında, klavyeyle ya da butonuyla yavaşlayarak durur; `draggable` ile elle tutulup savrulabilir.

## v4.26

### v4.26.0 — 2026-12-24

Event Calendar.

**Yeni**

- [GlassEventCalendar](https://liquidglasskit.vercel.app/tr/docs/event-calendar.md): Event Calendar randevuları bir günde, haftada ya da ayda veya liste hâlinde gösterir. Tutulan bir etkinlik, ötekiler yer açarken çeyrek saat adımlarla giden bir cam parçasıdır; boş bir saat de yenisini yapar.

## v4.25

### v4.25.0 — 2026-12-24

Item, Timeline, Description List, Typography ve Code Block.

**Yeni**

- [GlassItem](https://liquidglasskit.vercel.app/tr/docs/item.md): Item, her şeyin bir satırıdır: bir ayar, bir dosya, bir kişi. Dokunmatik ekranda yana çekilen satır onunla yapılabilecekleri açığa çıkarır; herkes için aynıları bir menüdedir.
- [GlassTimeline](https://liquidglasskit.vercel.app/tr/docs/timeline.md): Timeline olan biteni sırayla anlatır: zamanlar insanların söylediği gibidir ve çizgi, işlerin geldiği yer görünür olunca oraya kadar çizilir.
- [GlassDescriptionList](https://liquidglasskit.vercel.app/tr/docs/description-list.md): Description List adları değerlerinin yanına, yer varsa iki ya da üç sütunda üstüne koyar; bir değer durduğu yerde kopyalanabilir ya da değiştirilebilir.
- [GlassTypography](https://liquidglasskit.vercel.app/tr/docs/typography.md): Typography, Markdown'dan gelen bir makaleyi tek ritimde düzenler; başlıkları, metni, alıntıları, görünür olunca çizgisini çeken bir fosforlu kalemi ve çizgisi kendini çizen bağlantıları getirir.
- [GlassCodeBlock](https://liquidglasskit.vercel.app/tr/docs/code-block.md): Code Block okunacak ve kopyalanacak kodu gösterir: paket olmadan renkli, numaralı, işaretli satırları, dosya başına sekmesi ve satır satır değişikliğiyle; kopyalanan yalnızca koddur.

## v4.24

### v4.24.0 — 2026-12-24

Collapsible, Scroll Area, Resizable Panels ve Aspect Ratio.

**Yeni**

- [GlassCollapsible](https://liquidglasskit.vercel.app/tr/docs/collapsible.md): Collapsible sayfanın bir parçasını gösterir ya da kaldırır: altındaki kendi yüksekliği kadar açılırken oku dönen düz bir satır. `GlassReadMore` uzun bir metni birkaç satırdan sonra keser; gerisi için bir butonu vardır.
- [GlassScrollArea](https://liquidglasskit.vercel.app/tr/docs/scroll-area.md): Scroll Area tarayıcının kendi kaydırmasıyla kayan ama her tarayıcıda aynı görünen bir kutudur: işaretçinin altında kalınlaşan ince bir tutamak ve yalnızca devamı olan yerde solan kenarlar. Bir şerit hizalanarak durabilir ve iki ucunda cam butonlar taşıyabilir.
- [GlassResizablePanels](https://liquidglasskit.vercel.app/tr/docs/resizable-panels.md): Resizable Panels bir yeri iki ya da daha çok panel arasında böler; aralarında sürüklenen bir çizgi ve üstünde, işaretçinin altında kabaran küçük bir cam kapsül vardır. Paneller kapanıverir, başkalarını tutar ve `storageKey` ile hatırlanır.
- [GlassAspectRatio](https://liquidglasskit.vercel.app/tr/docs/aspect-ratio.md): Aspect Ratio bir resmin, videonun ya da haritanın biçimini o gelmeden korur; buzlu camdan bir şeridin üstünde bir yazısı olabilir. `GlassImage` bir skeleton'ın, bir rengin ya da resmin minik bir kopyasının ardında bekler ve gelmezse bunu söyler.

## v4.23

### v4.23.0 — 2026-12-24

Progress Circle, Top Loading Bar, Status Dot, Stat ve Number Ticker.

**Yeni**

- [GlassProgressCircle](https://liquidglasskit.vercel.app/tr/docs/progress-circle.md): Progress Circle, yuvarlağa bükülmüş Progress'tir: berrak bir cam tüpte dolan bir halka, ortasında dönerek değişen değer. Bir yazı satırındaki 20 px'ten iç içe birkaç halkaya kadar gider ve dolunca bir onay işareti bırakır.
- [GlassTopLoadingBar](https://liquidglasskit.vercel.app/tr/docs/top-loading-bar.md): Top Loading Bar, bir sayfa yoldayken pencerenin üstündeki ince çizgidir: aceleyle yola çıkar, bekleyiş uzadıkça yavaşlar, sayfa gelince sona koşar; ucunda bir cam boncuk vardır. Onu herhangi bir router'dan başlat ya da ona bir promise ver.
- [GlassStatusDot](https://liquidglasskit.vercel.app/tr/docs/status-dot.md): Status Dot bir şeyin durumunu bir nokta ve bir sözcükle söyler. Şu anda süren şey için içinden bir halka büyür; `shapes` ile her tonun kendi biçimi olur.
- [GlassStat](https://liquidglasskit.vercel.app/tr/docs/stat.md): Stat önemli tek bir sayıdır: basamakları gittiği yöne döner, ok yukarı mı aşağı mı olduğunu, renk bunun iyi olup olmadığını söyler. Bir grup, yerine göre bir ila dört yan yana durur.
- [GlassNumberTicker](https://liquidglasskit.vercel.app/tr/docs/number-ticker.md): Number Ticker görünüre gelirken her basamağı kendi tamburunda dönerek yukarı sayar; ya da gün, saat, dakika ve saniye hücrelerinde bir zamana doğru geri sayar.

## v4.22

### v4.22.0 — 2026-12-24

Toolbar, Action Bar ve Table of Contents.

**Yeni**

- [GlassToolbar](https://liquidglasskit.vercel.app/tr/docs/toolbar.md): Toolbar bir düzenleyicinin araçlarını tek sıraya koyar ve yerini ölçer: sığmayanlar, en düşük `priority`'den başlayarak, her biri sözcüğü ve tuşlarıyla üç noktanın arkasındaki bir menüye katlanır.
- [GlassActionBar](https://liquidglasskit.vercel.app/tr/docs/action-bar.md): Action Bar kaç şeyin seçili olduğunu ve onlarla ne yapılabileceğini, pencerenin dibinden çıkan camdan bir hapta söyler. Escape ya da çarpısı onları bırakır; sayfanın sonunda son satırın altında durur.
- [GlassTableOfContents](https://liquidglasskit.vercel.app/tr/docs/table-of-contents.md): Table of Contents uzun bir sayfanın başlıklarını bulur ve okumayı izler: mavi bir çubuk, görünen başlıkların üstünde kayar ve uzar. Telefonda, listeye açılan yüzen bir cam haptır.

## v4.21

### v4.21.0 — 2026-12-24

Navbar, Sidebar ve Navigation Menu.

**Yeni**

- [GlassNavbar](https://liquidglasskit.vercel.app/tr/docs/navbar.md): Navbar bir sitenin adını, bağlantılarını ve eylemlerini, sayfanın altından kaydığı, yüzen tek bir cam hapa koyar. Sayfa kayınca küçülür ve daha çok buzlanır; telefonda bağlantıları tepeden gelen bir panelde açılır.
- [GlassSidebar](https://liquidglasskit.vercel.app/tr/docs/sidebar.md): Sidebar bir uygulamanın yan tarafındaki gezinmedir: gruplar, sayılar, alt bağlantılar ve seçtiğin sayfaya kayan bir vurgu. Yerini koruyan ikonlardan bir şeride katlanır, telefonda bir paneldir. Parçaları shadcn/ui'dakilerin adlarını taşır.
- [GlassNavigationMenu](https://liquidglasskit.vercel.app/tr/docs/navigation-menu.md): Navigation Menu bir sitenin bağlantılarının ardına camdan bir panel koyar: çubuk boyunca ilerle, tek bir yüzey seninle gelir, sonraki panele kayar ve onun boyutunu alır. Tek başına ya da bir Navbar içinde durur ve script olmadan da çalışır.

## v4.20

### v4.20.0 — 2026-12-24

Lightbox, Floating Window ve Compare Slider.

**Yeni**

- [GlassLightbox](https://liquidglasskit.vercel.app/tr/docs/lightbox.md): Lightbox bir resmi yakından bakman için sayfadan alır: küçük resmin kendisi uçar, sayfa kararır. Sonraki için kaydır, iki parmakla, tekerlekle ya da çift basışla yakınlaştır, geri koymak için aşağı çek.
- [GlassFloatingWindow](https://liquidglasskit.vercel.app/tr/docs/floating-window.md): Floating Window, sen çalışırken sayfanın üstünde durur. Fırlat, süzülür ya da `snap` ile en yakın köşeye gider; kenarlarından çek, bir hapa katla; `storageKey` nerede olduğunu hatırlar.
- [GlassCompareSlider](https://liquidglasskit.vercel.app/tr/docs/compare-slider.md): Compare Slider bir resmin iki halini üst üste koyar ve bir çizgiyle ayırır; çizgiyi berrak camdan yuvarlak bir mercek hareket ettirir ve ikisini de büker. Her yerinden sürükle ya da `follow` ile yalnızca işaret et.

## v4.19

### v4.19.0 — 2026-12-24

Hover Card, Popconfirm ve Tour.

**Yeni**

- [GlassHoverCard](https://liquidglasskit.vercel.app/tr/docs/hover-card.md): Hover Card, bir bağlantının ardında ne olduğunu ona gitmeden gösterir. Onu paylaşan bağlantılar arasında kart yolculuk eder ve yeni içeriğinin boyutunu alır.
- [GlassPopconfirm](https://liquidglasskit.vercel.app/tr/docs/popconfirm.md): Popconfirm "Bu satır silinsin mi?" sorusunu tam butona basılan yerde sorar: buton soruya dönüşerek yayılır. Promise döndürürsen bekler; başarısız olursa bunu söyler ve yerinde kalır.
- [GlassTour](https://liquidglasskit.vercel.app/tr/docs/tour.md): Tour insanlara yeni bir ekranı gezdirir: kararan sayfadaki pencere bir şeyden ötekine gider, cam kart her birinin ne işe yaradığını söyler. `storageKey` ile kendini bir kez gösterir.

## v4.18

### v4.18.0 — 2026-12-24

Filters, Editable Text ve Signature Pad.

**Yeni**

- [GlassFilters](https://liquidglasskit.vercel.app/tr/docs/filters.md): Filters bir listeyi senin kurduğun koşullarla daraltır: bir alan seç, chip'inin içinden ona uyan bir cam açılsın. Chip'ler cümle gibi okunur ve her parçası basılınca değişir.
- [GlassEditableText](https://liquidglasskit.vercel.app/tr/docs/editable-text.md): Editable Text durduğu yerde alana dönüşen yazıdır: bir başlığa bas, Input'un camı tek bir harfi oynatmadan çevresine gelsin. Bir Promise döndür, spinner gösterir; başarısız olursa eski yazı geri gelir ve nedenini söyler.
- [GlassSignaturePad](https://liquidglasskit.vercel.app/tr/docs/signature-pad.md): Signature Pad, üstüne imza atılan bir camdır: mürekkep elinin hızını izler, Undo son çizgiyi geriye sarar, form da mürekkebe göre kesilmiş siyah bir resim alır. Çizemeyen, adını yazar.

## v4.17

### v4.17.0 — 2026-12-24

Native Select, Time Picker, Choice Card ve Knob.

**Yeni**

- [GlassNativeSelect](https://liquidglasskit.vercel.app/tr/docs/native-select.md): Native Select, tarayıcının kendi seçim kutusudur, kitin camıyla: telefon kendi tekerleğini açar, form hiçbir script çalışmadan işler. `variant="soft"` tablonun her satırına bir tane koyar.
- [GlassTimePicker](https://liquidglasskit.vercel.app/tr/docs/time-picker.md): Time Picker bir formdaki saattir: parça parça yazılır ya da alanın içinden şişerek çıkan, sıradaki saatte açık bir listeden seçilir. `variant="columns"` her saat için saatleri ve dakikaları yan yana koyar.
- [GlassChoiceCard](https://liquidglasskit.vercel.app/tr/docs/choice-card.md): Choice Card, açıklama isteyen bir seçenektir: bir ad, birkaç sözcük, bir fiyat ya da resim, köşesinde bir radio ya da checkbox. Kartın her yerine basılabilir; mavi kenar bir önceki karttan ona geçer.
- [GlassKnob](https://liquidglasskit.vercel.app/tr/docs/knob.md): Knob, döndürülen bir değerdir: döndükçe dolan bir halkada berrak camdan bir disk. Yukarı aşağı ya da çevresinde sürükle; verdiğin `marks` değerlerine oturur, çift basış başladığı yere döner.

## v4.16

### v4.16.0 — 2026-12-24

Password Input, Phone Input, OTP Input ve Tags Input.

**Yeni**

- [GlassPasswordInput](https://liquidglasskit.vercel.app/tr/docs/password-input.md): Password Input cam bir alanda bir paroladır: göze bas, noktaları birbiri ardına harfe dönüşür. `strength` altına bir gösterge, `rules` karşılandıkça işaretlenen bir liste koyar.
- [GlassPhoneInput](https://liquidglasskit.vercel.app/tr/docs/phone-input.md): Phone Input her ülkeden telefon numarası alır: bayraklı bir düğme listeyi açar, numara orada yazıldığı gibi gruplanır, yapıştırılan +… kendi ülkesini getirir. Numaranın var olup olmadığını değil, uzunluğunu denetler.
- [GlassOtpInput](https://liquidglasskit.vercel.app/tr/docs/otp-input.md): OTP Input tek kullanımlık kodu cam hücrelerde alır: her rakam düşerken ışıklı kenar ilerler, bir yapıştırma ya da telefon hepsini doldurur, doğru kod üzerlerinden bir ışık gönderir.
- [GlassTagsInput](https://liquidglasskit.vercel.app/tr/docs/tags-input.md): Tags Input yazıldıkça sözcükleri, yapıştırılınca bir listeyi çiplere dönüştürür. Bir çipe bas, durduğu yerde içine yaz; zaten orada olan sözcük ikinci kez alınmaz, çipi başını sallar. Gerisini `validate`, `max` ve `suggestions` yapar.

**Düzeltildi**

- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Uzun bir liste en başında değil, seçili seçenek görünecek şekilde açılır.

## v4.15

### v4.15.0 — 2026-12-24

Rich Text Editor ve Emoji Picker.

**Yeni**

- [GlassRichTextEditor](https://liquidglasskit.vercel.app/tr/docs/rich-text-editor.md): Rich Text Editor başlıkları, listeleri, alıntıları ve bağlantıları olan bir metindir; camdan bir alanda ya da sayfanın kendisinde. Birkaç sözcük seç, araçları üzerlerinde belirsin; Markdown yazdıkça biçim alır, değer de temiz HTML'dir.
- [GlassEmojiPicker](https://liquidglasskit.vercel.app/tr/docs/emoji-picker.md): Emoji Picker bütün emojileri bir butondan kabaran bir panelde sunar; bir sözcükle ya da türüyle bulunurlar, en sık aldıkların başta durur. GlassReactionBar bunların altısıdır: tek bir cam hapta, imlecin altında bir dock'un simgeleri gibi büyürler.

## v4.14

### v4.14.0 — 2026-12-24

Toggle, Toggle Group, Split Button, Floating Action Button ve Copy Button.

**Yeni**

- [GlassToggle](https://liquidglasskit.vercel.app/tr/docs/toggle.md): Toggle, basılı kalan bir butondur. Renkli cam onu bastığın yerden kaplar, ikonunun içi dolar; bir sonraki basış rengi kendi noktasından geri alır.
- [GlassToggleGroup](https://liquidglasskit.vercel.app/tr/docs/toggle-group.md): Toggle Group, birbirine ait toggle'ları tek bir cam gövdede tutar: biri, hiçbiri ya da `multiple` ile birkaçı. Yan yana basılı duran ikisi tek bir şekilde birleşir.
- [GlassSplitButton](https://liquidglasskit.vercel.app/tr/docs/split-button.md): Split Button alışılmış eylemi yapar; çeşitlerini ise bir okun ardında bütün gövdesinden çıkarır. `remember` ile orada seçtiğin butonun yerine geçer.
- [GlassFloatingActionButton](https://liquidglasskit.vercel.app/tr/docs/floating-action-button.md): Floating Action Button ekranın tek ana eylemidir ve onun üstünde bir köşede durur. Birkaç eylem, camından damlalar olarak ayrılır ve sözcüklerine açılır; kendi sözcüğü sayfa aşağı kaydırılırken katlanır.
- [GlassCopyButton](https://liquidglasskit.vercel.app/tr/docs/copy-button.md): Copy Button bir metni kopyalar ve bunu kendi üstünde söyler; kopyalayamadıysa onu söyler. Sayfada camdır, başka bir yüzeyin içinde sakin bir dolgu, bir cümlede ise metnin kendisi.

**Düzeltildi**

- [GlassButtonGroup](https://liquidglasskit.vercel.app/tr/docs/button-group.md): Berrak bir grup artık Button gibi tam 32, 40 ya da 48 px yüksekliğinde: ince çizgisi iç boşluğuna dahil.

## v4.13

### v4.13.0 — 2026-12-24

Sortable List ve Kanban.

**Yeni**

- [GlassSortableList](https://liquidglasskit.vercel.app/tr/docs/sortable-list.md): Sortable List satırları elle sıraya koyar: birini al, diğerleri yer açarken camdan bir levha olarak yükselsin; aşağı doğru bir listede, yan yana ya da bir ızgarada. `GlassSortableGroup` satırların bir listeden diğerine geçmesini sağlar; hepsi klavyeyle de yapılır.
- [GlassKanban](https://liquidglasskit.vercel.app/tr/docs/kanban.md): Kanban, Sortable List üstünde, sütunlarda kartlardan bir pano: kart ondan cam olarak ayrılır, gittikçe eğilir; üstünde olduğu sütun yer açar ve onu şimdiden sayar. Sütunlar katlanır, taşınabilir ve telefonda birer birer ilerler.

## v4.12

### v4.12.0 — 2026-12-24

Command, Context Menu ve Menubar.

**Yeni**

- [GlassCommand](https://liquidglasskit.vercel.app/tr/docs/command.md): Command, ⌘K'nin altındaki bütün uygulamadır: imleci alanında hazır bir cam yukarıdan iner, birkaç harf komutu bulur, Enter çalıştırır. Komutların, yazdıkça getirilen kendi sayfaları olabilir; palet sayfanın içinde de durabilir.
- [GlassContextMenu](https://liquidglasskit.vercel.app/tr/docs/context-menu.md): Context Menu, sağ tuşla bastığın ya da basılı tuttuğun noktadan, Menu ile aynı yayla büyür; içinde Menu'nün kendi öğeleri, seçenekleri ve alt menüleri durur.
- [GlassMenubar](https://liquidglasskit.vercel.app/tr/docs/menubar.md): Menubar; File, Edit ve View'i tek bir cam gövdeye koyar: bir menü aç ve çubuk boyunca ilerle, camı seninle yol alır ve her menünün boyutuna bürünür. Sözcükler sığmayınca tek bir menüye katlanır.

**Düzeltildi**

- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): Kısayollar satırın sonunda, soluk ve bir kez durur; sağdan sola da.

## v4.11

### v4.11.0 — 2026-12-24

Chart.

**Yeni**

- [GlassChart](https://liquidglasskit.vercel.app/tr/docs/chart.md): Chart çizgiler, alanlar, çubuklar, halkalar ve sparkline'lar çizer; sade ve sakin. Birinin üstüne gel, şeffaf bir mercek çizgi boyunca en yakın noktaya gider; değerleri yanındaki küçük camda dönerek değişir.

## v4.10

### v4.10.0 — 2026-12-24

File Upload ve Image Cropper.

**Yeni**

- [GlassFileUpload](https://liquidglasskit.vercel.app/tr/docs/file-upload.md): File Upload dosyaları sayfaya alır: üstüne getirilen dosyaya doğru şişip eğilen camdan bir yuva ve her dosya için ilerlemesi, Retry'ı ve durdurma butonuyla bir satır. Yalnızca bir buton ya da tek resim için yuvarlak bir yuva olarak da var.
- [GlassImageCropper](https://liquidglasskit.vercel.app/tr/docs/image-cropper.md): Image Cropper bir resmi, kenarı altından geçeni büken berrak camdan bir çerçevenin altında kaydırır ve yakınlaştırır. Sürükleme, tekerlek, iki parmak ya da tuşlar; döndürme, aynalama, her biçimde çerçeve ve dosya için `getCropped`.

## v4.9

### v4.9.0 — 2026-12-24

Color Picker, Rating ve Tree View.

**Yeni**

- [GlassColorPicker](https://liquidglasskit.vercel.app/tr/docs/color-picker.md): Color Picker elle seçilen bir renktir; bir butondan kabaran ya da sayfada duran bir panelde: alanın, tonun ve opaklığın üzerindeki berrak cam damlaları altlarındaki rengi büyütür, bir alan da onu hex, rgb ya da hsl olarak yazar.
- [GlassRating](https://liquidglasskit.vercel.app/tr/docs/rating.md): Rating, elle verilen ya da gösterilen bir yıldız sırasıdır: yıldızlar işaretçiye kadar dolar, bastığın şişerken ötekilerin üzerinden bir ışık geçer; 4,3 puan 4,3 yıldızı doldurur.
- [GlassTreeView](https://liquidglasskit.vercel.app/tr/docs/tree-view.md): Tree View iç içe şeyler içindir, klasörler ya da bir taslak: satırlar yüksekliğiyle açılır ve düz bir vurgu, Listbox'taki gibi, seçtiğine kayar. `checkboxes` ile bütün klasörleri işaretle, açıldıkça getir, satırları başka yere sürükle ve oldukları yerde yeniden adlandır.

## v4.8

### v4.8.0 — 2026-12-24

Table ve Data Table.

**Yeni**

- [GlassTable](https://liquidglasskit.vercel.app/tr/docs/table.md): Table rakamları satırlara ve sütunlara, sade ve sakin dizer: satırlar buzlu camdan bir başlığın altından geçer, ilk sütun yerinde kalabilir ve dar bir yerde her satır bir kart olur.
- [GlassDataTable](https://liquidglasskit.vercel.app/tr/docs/data-table.md): Data Table çalışan bir Table'dır: bir sütunun adına bas, satırlar yeni yerlerine kayar; onları süz, sayfalarını çevir, birkaçını seç, camdan bir çubuk onlarla ne yapılabileceğini söyler.

## v4.7

### v4.7.0 — 2026-12-24

Calendar, Date Picker ve Date Range Picker.

**Yeni**

- [GlassCalendar](https://liquidglasskit.vercel.app/tr/docs/calendar.md): Calendar, bir cam parçasının üstünde bir ayın günleridir. Seçilen gün Tabs'ın merceği gibi yolculuk eden bir diskin üstündedir, aralık işaretçinin ardından esneyen bir banttır, başlık da ayları ve yılları açar.
- [GlassDatePicker](https://liquidglasskit.vercel.app/tr/docs/date-picker.md): Date Picker bir formdaki tarihtir: parça parça yazılır ya da Select'in listesi gibi alanın içinden şişerek çıkan bir takvimden seçilir. `withTime` saat, `presets` ise en çok istenen günleri ekler.
- [GlassDateRangePicker](https://liquidglasskit.vercel.app/tr/docs/date-range-picker.md): Date Range Picker tek bir alanda iki tarih tutar ve yan yana iki ay açar: ilk günden işaretçinin ardından bir bant esner ve son günde durulur. Telefonda takvim bir sheet içinde gelir.

## v4.6

### v4.6.0 — 2026-12-24

Combobox, Multi Select ve Listbox.

**Yeni**

- [GlassCombobox](https://liquidglasskit.vercel.app/tr/docs/combobox.md): Combobox, uzun bir listeden tek bir değer bulmak için içine yazdığın bir alandır: liste alandan şişerek çıkar, eşleşen harfler öne çıkar ve seçenekler yazdıkça getirilebilir. Bir alandan liste çıkaran parça, `GlassFieldList`, üzerine kurman için sende.
- [GlassMultiSelect](https://liquidglasskit.vercel.app/tr/docs/multi-select.md): Multi Select bir listeden birden çok değer toplar: değerler alanda çip olarak durur, satır dolunca cam bir satır büyür ve sen seçerken liste açık kalır. `max` bir sınır koyar, `summary` alanı tek satır tutar.
- [GlassListbox](https://liquidglasskit.vercel.app/tr/docs/listbox.md): Listbox, bir kenar çubuğu ya da iki bölmeli bir seçici için hep göz önünde duran bir seçenek listesidir: düz bir vurgu seçtiğin satıra kayar, `multiple` ile bir dosya listesi gibi çalışır.

## v4.5

### v4.5.0 — 2026-12-24

Skeleton, Alert, Banner ve Empty State.

**Yeni**

- [GlassSkeleton](https://liquidglasskit.vercel.app/tr/docs/skeleton.md): Skeleton yolda olanın yerini, gelecek yazı kadar yüksek satırlarla tutar. Sayfadaki bütün skeleton'ların üstünden tek bir ışık birlikte geçer; gelen, hiçbir şeyi kaydırmadan belirir.
- [GlassAlert](https://liquidglasskit.vercel.app/tr/docs/alert.md): Alert, önemli olduğu yerde duran bir mesajdır: beş tondan birinde, işareti ve eylemleriyle. Kapanınca katlanıp gider, boşluğunu da götürür; hiçbir şey zıplamaz.
- [GlassBanner](https://liquidglasskit.vercel.app/tr/docs/banner.md): Banner, sayfanın başında ya da dibinde boydan boya tek bir satırdır; sayfa, buzlu camının altından geçer. Kapatıldığını hatırlar, birkaç mesaj içinde sırayla gelir.
- [GlassEmptyState](https://liquidglasskit.vercel.app/tr/docs/empty-state.md): Empty State burada henüz bir şey olmadığını ve ne yapılabileceğini söyler: süzülen camdan bir diskte bir işaret, birkaç sözcük ve bir buton. Tabloda ya da listede aynısının camsızıdır.

## v4.4

### v4.4.0 — 2026-12-24

Field, Form, Input Group ve Number Input.

**Yeni**

- [GlassField](https://liquidglasskit.vercel.app/tr/docs/field.md): Field, kitin herhangi bir kontrolünün çevresine etiket, ipucu ve hata koyar: üstüne ya da bir ayar satırı için yanına. Hata, değer düzelene kadar kalır ve kendi yerini açar. Radio Group ve Slider, adlarını ondan almak için `label={null}` alır.
- [GlassForm](https://liquidglasskit.vercel.app/tr/docs/form.md): Form ilk yanlış alana gider, `onSubmit` çalışırken bekler ve döndürdüğü mesajları alanlarının altına koyar. Butonu genişliği değişmeden Kaydet, Kaydediliyor ve Kaydedildi der.
- [GlassInputGroup](https://liquidglasskit.vercel.app/tr/docs/input-group.md): Input Group, bir input'u ve ona ait kontrolleri Input'un camından tek bir gövdede tutar: bir Kopyala düğmesi, listesi alandan şişerek çıkan bir birim, çubuğu altında duran bir textarea.
- [GlassNumberInput](https://liquidglasskit.vercel.app/tr/docs/number-input.md): Number Input, bir sayıyı tek bir cam alandaki eksi ve artıyla adımlar; rakamı gittiği yöne döner. Yazılanı sayfanın kendi biçiminde okur: para birimi, birim, yüzde.

**İyileştirildi**

- [GlassInput](https://liquidglasskit.vercel.app/tr/docs/input.md): Kapalı bir Field'ın altında temizleme butonu da kapalı ve erimiş durur; yeniden konan bir alan da sallanmaya devam eder.
- [Switch](https://liquidglasskit.vercel.app/tr/docs/switch.md): Switch, kapalı bir Field ya da fieldset'e uyar; çevrilince çevresindeki forma haber verir.
- [RangeSlider](https://liquidglasskit.vercel.app/tr/docs/slider.md): RangeSlider ve değeri bir Field ile adlandırılabilir (`label={null}`). Kapalı bir Field ya da fieldset'e uyar, değişikliği forma bildirir, sağdan sola bir sayfada rakamlarının sırası korunur.
- [RadioGroup](https://liquidglasskit.vercel.app/tr/docs/radio-group.md): Radio Group ve Checkbox, kapalı bir Field ya da fieldset ile birlikte solar; grubu bir Field adlandırabilir (`label={null}`).
- [GlassDateReel](https://liquidglasskit.vercel.app/tr/docs/date-reel.md): Date Reel, değişikliği çevresindeki forma bildirir.

## v4.3

### v4.3.0 — 2026-12-24

Avatar, Avatar Group, Chip, Separator ve Kbd.

**Yeni**

- [GlassAvatar](https://liquidglasskit.vercel.app/tr/docs/avatar.md): Avatar bir kişiyi ya da ekibi gösterir: bir resim ya da hep kendilerine ait bir rengin üstünde baş harfler. Durum noktası ya da rozet, kenardan kesilmiş bir çentikte durur; `variant="glass"` büyük bir avatarı camdan bir çerçeveye oturtur.
- [GlassAvatarGroup](https://liquidglasskit.vercel.app/tr/docs/avatar-group.md): Avatar Group birkaç kişiyi tek sıraya dizer, her biri bir sonrakinden kesilmiş bir çentikte. Birini işaret et: sıra onun çevresinde açılır, adı bir ipucunda belirir; kalanlar bir sayıdır.
- [GlassChip](https://liquidglasskit.vercel.app/tr/docs/chip.md): Chip bir şeyi işaretleyen, bir listeyi filtreleyen ya da kaldırılabilen kısa bir sözcüktür. Filtre, onay işareti çizilirken maviyle dolar; bir GlassChipGroup içinde ötekiler gidenin yerine kayar.
- [GlassSeparator](https://liquidglasskit.vercel.app/tr/docs/separator.md): Separator iki şeyin arasında, yatay ya da dikey ince bir çizgidir; ortasında bir sözcük ya da ikon olabilir. Bir resmin üstünde `variant="glass"` onu ince, berrak camdan bir çubuğa çevirir.
- [GlassKbd](https://liquidglasskit.vercel.app/tr/docs/kbd.md): Kbd bir kısayolun tuşlarını küçük kapaklar olarak çizer: Mac'te ⌘ ⇧ K, başka yerde Ctrl Shift K, daha ilk çizimden doğru. `listen` ile gerçek tuş basılı tutulurken kapak iner.

## v4.2

### v4.2.0 — 2026-12-24

Breadcrumb, Pagination, Stepper ve Spinner.

**Yeni**

- [GlassBreadcrumb](https://liquidglasskit.vercel.app/tr/docs/breadcrumb.md): Breadcrumb, her düzey için bir bağlantıyla sayfanın nerede olduğunu söyler. Yerini ölçer: sığmayanlar, aynı bağlantıların menüsüne büyüyen üç noktaya katlanır.
- [GlassPagination](https://liquidglasskit.vercel.app/tr/docs/pagination.md): Pagination, bir listenin sayfalarını genişliği hiç değişmeyen bir sırada Tabs'ın merceğinin altına koyar. Telefonda iki okunun arasında "4 of 12" yazar.
- [GlassStepper](https://liquidglasskit.vercel.app/tr/docs/stepper.md): Stepper bir işin adımlarını gösterir: ayrıldığın adımda onay işareti kendini çizer, tüp sonrakine kadar dolar. Dikey durunca her adım içeriğini altında açar.
- [GlassSpinner](https://liquidglasskit.vercel.app/tr/docs/spinner.md): Spinner, ne kadar süreceği bilinmeyen iş içindir: yanındaki yazının renginde sekiz çizgi ya da `variant="drop"` ile bir halkanın çevresinde koşan cam bir damla.

## v4.1

### v4.1.0 — 2026-12-24

Radio Group, Textarea, Tooltip, Sheet ve Progress.

**Yeni**

- [RadioGroup](https://liquidglasskit.vercel.app/tr/docs/radio-group.md): Radio Group, birkaç seçenekten tek bir yanıttır: her biri Checkbox'ın cam kapağının altındaki yuvarlak bir yuva; önceki giderken noktası büyüyerek gelir. Tek sekme durağı vardır, ok tuşları seçer.
- [GlassTextarea](https://liquidglasskit.vercel.app/tr/docs/textarea.md): Textarea, birden çok satır için Input'un camıdır. Satırlar yazıldıkça `maxRows`'a kadar aşağı esner; Input gibi sallanır ve mesajını gösterir.
- [GlassTooltip](https://liquidglasskit.vercel.app/tr/docs/tooltip.md): Tooltip, işaretçinin altındaki kontrolden, kısayoluyla birlikte birkaç sözcük çıkarır. Bir sıra boyunca sonrakiler hemen oradadır.
- [GlassSheet](https://liquidglasskit.vercel.app/tr/docs/sheet.md): Sheet, Dialog'un panelini ekranın istediğin kenarından çeker. Sürükle, fırlat ya da `snapPoints` ile yolda duracağı yerler ver.
- [Progress](https://liquidglasskit.vercel.app/tr/docs/progress.md): Progress, berrak bir cam tüpün içindeki çubuktur. Dolgusu her yeni değere yaylanır; `indeterminate` tüpten bir renk parçası geçirir.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Card artık `slack` alıyor: duran bir sayfanın üstünde hareket ettirdiğin kart, Sheet'in paneli gibi, giderken sayfanın tek bir resminden okur.

## v4.0

### v4.0.1 — 2026-12-23

Bildirimler Card'ın çerçevesini taşıyor.

**İyileştirildi**

- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Bildirimler, Dialog ve açılan menüler gibi Card'ın çerçevesini taşıyor: eski düz çizginin yerinde kenar boyunca ışık, dışında ince koyu bir çizgi ve kenarlara yumuşakça bağlanan köşeler var. Tonu ve buzu olduğu gibi. Kendi verdiğin `optics.borderColor`, `borderWidth` ya da `borderAlpha` çizgisini yine çizer.

### v4.0.0 — 2026-12-23

Sürüm 4: her denetimde yeni bir cam, Card için iki cam ve Tab Bar.

**Yeni**

- [GlassTabBar](https://liquidglasskit.vercel.app/tr/docs/tab-bar.md): Tab Bar, bir uygulamanın ana bölümlerini taşır; her biri kısa bir sözcüğün üstünde bir ikon. Bir sekmeye basınca seçim, onu seçili renkte büyüten bir merceğe dönüşerek kalkar; iki uçtan birinin ötesine sürükleyince bütün çubuk işaretçinin peşinden esner, sonra geri yaylanır. Hareket, açık kaynak `unzoid/liquid-glass` projesinden (MIT) kitin kendi motoruna taşındı. Klavye, odak ve paneller UI SDK'dan gelir.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Card'ın iki yeni camı, sayfasında da onları deneyebileceğin bir alan var. Artık varsayılanı `frosted`; `surface="clear"` sayfayı keskin gösterip kenarında büker. `tintAmount` ne kadar sütlü olduğunu belirler, `tintColor` renklendirir; iki cam da arkasındakine uyar, yazın okunur kalır. Görünüm yeniden kopyaladığında değişir: `surface="liquid"` eski kartı korur. `unzoid/liquid-glass` projesinden (MIT) taşındı.
- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Slide to Confirm'ün topuzu artık beyaz değil, berrak cam olarak duruyor. Tutulunca eskisi gibi bir mercek; eylem çalışırken yine beyaza döner, bitince dolgunun rengini alır. `<GlassSurfaceProvider surface="liquid">` altında beyaz kalır.
- [GlassButtonGroup](https://liquidglasskit.vercel.app/tr/docs/button-group.md): Button Group artık varsayılan olarak berrak cam: beyaz olmak yerine arkasındaki sayfayı büküyor. `bg-*` sınıfı onu yine boyar, `material="tinted"` beyaz olanı geri getirir.
- Sayfanın üstüne açılanlar Card'ın çerçevesini taşıyor: Dialog ve `alert` hâli ile Select, Dropdown Menu, Popover ve Menu'nün açılan yüzeyleri. Eski düz çizginin yerinde artık kenar boyunca ışık, dışında ince koyu bir çizgi ve kenarlara yumuşakça bağlanan köşeler var. Tonları ve buzları olduğu gibi.
- Denetimlerin görünümü değişiyor: yeni cam `hybrid` artık varsayılan. Ortası buzlu, bu yüzden etiketler okunuyor; kenarı berrak ve sayfayı büküyor; ışığı imlecin olduğu yandan geliyor. Button, Action Button, clear Button Group, Tabs, Tab Bar, Search, Input ile Select, Dropdown Menu, Popover ve Menu'nün butonları, yeniden kopyaladığında bu camı giyer. Eski camı korumak için uygulamayı `<GlassSurfaceProvider surface="liquid">` ile sar; kendi `tint`, `blur` ya da `optics` değerini verdiğin bileşen zaten eski camında kalır. Üçüncü cam `frosted` kenarına kadar sütlü.
- `liquid` cam yazının üstünde okunuyor: bir Button, Action Button, clear Button Group, Tabs ya da Tab Bar'ın arkasında sayfanın yazısı varsa cam onu Card gibi örtüp bulanıklaştırıyor, yazı gidince yine berraklaşıyor. Başka her zeminde göründüğü gibi kalıyor; kendi verdiğin `tint` de korunuyor.

## v3.4

### v3.4.36 — 2026-12-23

Kaydırmanın ilk çekişi sayfanın resmini almıyor.

**İyileştirildi**

- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Sayfada o zamandan beri hiçbir şey değişmediyse bükülme, `warmSweep`'in önceden aldığı sayfa resmiyle başlıyor; bir değişiklikten sonra (tema, kaydırma, yazı, yazı tipi, odak) eskisi gibi kendi resmini alıyor. Tam topuz hareket etmeye başlarken bir resim eksiliyor. Dönüş, boyut aynıysa tuvallerini ve dokularını bir sonrakine saklıyor, pencerenin artık olmadığı boyutlar için yapılanları da bırakıyor. Her kare eskisi gibi görünüyor. Yusang-park ve ConfusedDays'in çalışmasından.

### v3.4.35 — 2026-12-23

Switch, Checkbox ve Slider WebGL2 olmadan da görünüyor.

**Düzeltildi**

- Tarayıcıda WebGL2 yoksa Switch, Checkbox ve Slider sayfada yalnızca etiketlerini bırakıyordu. Artık aynı boyut ve renklerde sade CSS bir ray, topuz ya da kutu gösteriyorlar. Kaybolan grafik bağlamı bir saniye içinde geri gelmezse de aynı görünüm devreye giriyor.

### v3.4.34 — 2026-12-23

Slide to Confirm parmakla kaydırılırken mavi çerçeve çıkmıyor.

**Düzeltildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Telefonda kaydırırken çevresinde mavi odak çerçevesi çıkıyordu. Çerçeve yine yalnız klavye için: Tab ya da bir tuşla gelince görünüyor, parmakla ya da fareyle hiç çıkmıyor.

### v3.4.33 — 2026-12-23

Action Button artık UI SDK'nın Button'ı üstünde.

**İyileştirildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Action Button basışını, meşgul durumunu ve odağını UI SDK'nın Button'ından alıyor. Görünüm ve hareket aynı; ama artık `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyuyor, kurulum komutu onları ekliyor. `type="submit"` ile, beklerken ya da bittiğinde yeniden basmak artık formu ikinci kez göndermiyor. `focusableWhenDisabled` da alıyor.

### v3.4.32 — 2026-12-23

Slide to Confirm artık UI SDK'nın Slider'ı üstünde.

**İyileştirildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Slide to Confirm klavyesini, odağını ve ARIA'sını UI SDK'nın Slider'ından alıyor: rayın üstünde görünmeyen yerel bir range input duruyor ve telefonun ekran okuyucusu onu kendi hareketleriyle oynatabiliyor. Görünüm ve hareket aynı; ama artık `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyuyor, kurulum komutu onları ekliyor. Page Up ve Page Down beşte bir oynatıyor (eskiden dörtte birdi) ve çevresindeki devre dışı bir `<fieldset>` onu da devre dışı bırakıyor. `pullPage` ya da `sweepFrom`'a kaydırmayı veriyorsan `glass-sweep.ts` dosyasını da birlikte güncelle.

### v3.4.31 — 2026-12-23

Klavye odağı Accordion, Dialog, Popover, Toast, Search ve Input içinde de görünüyor.

**Düzeltildi**

- Bir Accordion başlığına ya da Dialog, Popover, Toast, Search veya Input içindeki bir düğmeye Tab ile gelince mavi çerçeve onu gösteriyor. Tarayıcının kendi çerçevesini gizleyen sınıf bunu da gizliyordu. Tıklayınca ya da dokununca yine çerçeve çıkmıyor.

### v3.4.30 — 2026-12-23

İletişim kutusundaki düğmeler kenarlarını koruyor.

**Düzeltildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): İletişim kutusundaki ya da Popover içindeki bir düğme, arkadaki sayfada bir düğmenin üstüne geldiğinde camının bir kısmını kaybedebiliyordu. Aynı iletişim kutusundaki düğmeler hâlâ birbirine kavuşuyor. MuChuan129'a teşekkürler.

### v3.4.29 — 2026-12-23

Select: uzun listeler için arama ve gruplar.

**İyileştirildi**

- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Seçenekler `group` alır ve adının altında durur. `search` listenin üstüne, yazdıkça onu seçeneğin etiketine ya da grubunun adına göre daraltan bir alan koyar; hiçbir şey eşleşmezse `empty` görünür. Bunlar verilmezse Select eskisi gibidir. laulj'a teşekkürler.

### v3.4.28 — 2026-12-23

Switch devre dışı kalınca sürüklemeyi iptal ediyor, menü düğmesi de ölçeklenen panelde boyutunu koruyor.

**Düzeltildi**

- [Switch](https://liquidglasskit.vercel.app/tr/docs/switch.md): Sürüklerken devre dışı bırakılan Switch, bırakıldığında değerini koruyor. Yeniden etkinleştirildiğinde boşluk tuşuna ilk basışta yanıt veriyor. zy19940510'a teşekkürler.
- Ölçeklenen bir kutunun, örneğin büyüyerek açılan bir panelin içindeki Select, Dropdown Menu ya da Popover düğmesinin camı artık kendi boyutunda ve yerinde duruyor. Eskiden yanlış boyutta ve yana kaymış çiziliyor, panel yerine oturduktan sonra da öyle kalabiliyordu. HEOJUNFO'ya teşekkürler.

### v3.4.27 — 2026-12-22

Cam düğmeler ve tetikleyiciler klavye odağını yeniden gösteriyor.

**Düzeltildi**

- Bir Button'a, bir Select ya da Dropdown Menu tetikleyicisine veya cam giyen başka bir denetime Tab ile gelince mavi bir çerçeve onu gösteriyor. Cam çizildiğinde odak halkası, kutunun geri kalan dolgusuyla birlikte kayboluyordu. Halka artık bir çerçeve (outline), bu yüzden zorlanmış renkler modunda da görünüyor (#159).

### v3.4.26 — 2026-12-16

Cam, satır atlayan bir satır içi kutuyu satır satır çiziyor.

**Düzeltildi**

- Birden çok satıra yayılan bir vurgu, satır içi bir kod kutusu ya da alt kenarla çizilmiş bir bağlantı, camın altında sayfadaki gibi çiziliyor: her satır kendi parçası, uçlar kapalı, her satırın altı çizili. Eskiden bütün satırları saran tek bir kutuydu ve önceki ve sonraki sözcüklerin üstüne taşıyordu. `box-decoration-break: clone` ile her satır ayrı bir kutu. Teşekkürler HEOJUNFO.

### v3.4.25 — 2026-12-16

Uzun Select listeleri daha erken kaydırılabiliyor.

**Düzeltildi**

- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): İlk sekiz seçenek sırayla yükselmeye başlıyor. Kalan seçenekler sekizinciyle birlikte yükseliyor ve bu kısa animasyon bitince uzun listeler kaydırılabiliyor.

### v3.4.24 — 2026-12-16

Search: alanın altındaki çizgi son harfle birlikte gidiyor.

**İyileştirildi**

- [GlassSearch](https://liquidglasskit.vercel.app/tr/docs/search.md): Alanı boşaltınca altındaki çizgi hemen soluyor (200 ms, yalnız opaklık). Eskiden cam sonuçların üstüne kapanana kadar kalıyordu.

### v3.4.23 — 2026-12-14

Date Reel: hareket azaltıldığında da fare tekerleği çalışıyor.

**Düzeltildi**

- [GlassDateReel](https://liquidglasskit.vercel.app/tr/docs/date-reel.md): Hareket azaltıldığında fare tekerleği artık bir değerden diğerine doğrudan geçiyor. Küçük kaydırmalar yine birikiyor ve kaydırma durunca alan son değeri alıyor.

### v3.4.22 — 2026-12-14

Search: geç tamamlanan işlem yeni aramayı silmiyor.

**Düzeltildi**

- [GlassSearch](https://liquidglasskit.vercel.app/tr/docs/search.md): Bir sonuç seçip işlemi sürerken yeniden yazmaya başlarsanız işlem başarıyla tamamlandığında yeni metin ve sonuçları alanda kalıyor.

### v3.4.21 — 2026-12-14

Action Button: baştan başlayınca önceki sayfa değişikliği de iptal ediliyor.

**Düzeltildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): İşlem sürerken ya da dalga toplanırken `resetKey` değişirse önceki işlem başarıyla sonuçlandığında `sweep.change` artık sizi başka bir sayfaya götürmüyor.

### v3.4.20 — 2026-12-14

Slide to Confirm: devre dışı bırakılan çubukta kaydırma duruyor.

**Düzeltildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Sürüklerken ya da bir tuşa basarken çubuk devre dışı bırakılırsa tutamak `onConfirm` çağrılmadan geri dönüyor. Başlamış bir işlem ise tamamlanıyor.

### v3.4.19 — 2026-12-14

Slider: tutamak ok tuşlarıyla aynı adımları izliyor.

**Düzeltildi**

- [RangeSlider](https://liquidglasskit.vercel.app/tr/docs/slider.md): `min={1}` ve `step={2}` ile basınca ya da sürükleyince artık 1, 3, 5 diye ilerleniyor. Etiketin yanındaki sayı da kesirli adımları formun gönderdiği gibi gösteriyor.

### v3.4.13 — 2026-12-12

Telefonda framework'ler sayfanın kendi ızgarasında duruyor.

**İyileştirildi**

- [Kurulum](https://liquidglasskit.vercel.app/tr/docs/installation.md): Telefonda Kurulum sayfasındaki framework'ler artık ana sayfadaki ızgarada duruyor: React kendi satırında, diğerleri ikişer ikişer, raydan raya; çizgileri raylar kadar ince, ilk ve son çizginin raylara değdiği yerde birer perçin var. 3.4.12'nin beşli satırı onları okunmayacak kadar küçültüyordu. Geniş ekranda beşli satır duruyor, her framework artık sütununun ortasında.

**Düzeltildi**

- [GlassInput](https://liquidglasskit.vercel.app/tr/docs/input.md): İlk örnekte Subscribe, ikisinin yan yana sığmadığı her yerde alanın altına iniyor, yalnızca telefonda değil: örnek artık ekranın değil kendi genişliğine bakıyor (`@container`). Dar bir sütunda, örneğin doküman girişindeki karosunda, alan butonun yanında birkaç harfe sıkışıyordu.

### v3.4.12 — 2026-12-12

Bir butonun gölgesi çekme başlarken artık sıçramıyor.

**İyileştirildi**

- [Kurulum](https://liquidglasskit.vercel.app/tr/docs/installation.md): Telefonda Kurulum sayfasındaki framework'ler artık beşi tek satırda duruyor, logoları ve yazıları bir boy küçük; eskiden ikişer ikişer üç satır tutuyordu.

**Düzeltildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Bir butona bas, basılı tut ve sürükle: çekmenin başladığı karede gölgesi iki yanda birden büyüyor, buton tutulurken ve yerine dönerken de basamak basamak küçülüyordu. Tuval o karede esneme için daha çok yer alıyor, gölge de tuvalin kenarından önce sönüyor; kenarla birlikte o da dışarı kayıyordu. Motor artık hangi yerin yalnızca cam için olduğunu biliyor (lens'te `room`) ve gölge çekmeden önce bittiği yerde bitiyor. Button, Action Button ve Button Group; çekilmeyen buton pikseline kadar eskisi gibi çiziliyor.

### v3.4.11 — 2026-12-12

Vue, Svelte, Solid ve Angular geliyor.

**İyileştirildi**

- [Kurulum](https://liquidglasskit.vercel.app/tr/docs/installation.md): Kurulum sayfası artık kitin hangi framework'ler için olduğunu söylüyor: bugün React; Vue, Svelte, Solid ve Angular ise yakında ibaresiyle, her biri kendi logosunun altında; aynı liste doküman menüsünün başında ve ana sayfada da duruyor. Bunlar UI SDK'nın paketi olan framework'ler; camı çizen motor düz TypeScript ve hepsinde aynı kalıyor.

### v3.4.10 — 2026-12-12

Sweep'in halkası kalkmadan önce toplanıyor; beklerken sayfayı artık bükmüyor.

**İyileştirildi**

- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Bir kontrolün altından çıkan halka (`from: 'center'`: Action Button'ın `sweep`'i, bu sayfadaki Pay now butonu) artık kalkmadan önce toplanıyor; Distortion Waves'in Center dalgası gibi ve 3.4.9'dan beri kenardan gelen dalganın yaptığı gibi: çeyrek saniye boyunca sayfa kontrole doğru biraz çekiliyor ve halka kalkıyor. Girişin tamamı bu: sayfa artık iş sürerken kendi resminin içinde içe bükülmüyor, iş bitince de vurulmuyor; beklerken hiçbir şey kıpırdamıyor ve dalga iş biter bitmez başlıyor, eskiden en az bir buçuk saniye beklerdi. Dönüş bununla hafifledi: bir telefonun çalıştırdığı gibi ölçüldüğünde (işlemci altı kat yavaşlatılmış) bu sayfadaki halka, sayfanın dört beş resmi yerine iki resmini alıyor ve 24 yerine 10 kare geç geliyor. Yalnızca bir kaydırmanın önceden içe çektiği sayfa (`pullPage`, bu sitenin ana sayfasındaki gibi) bükülmesini ve vuruşunu koruyor; halkası da eskisi gibi hemen kalkıyor.

### v3.4.9 — 2026-12-12

Sweep'in dalgasının açık sayfalar için bir görünümü var.

**İyileştirildi**

- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Dalga artık Distortion Waves'in bugünkü hâlini (10 Aralık 2026 kaynağı) izliyor; o da açık zemini farklı çiziyor: açık sayfada rengi %40 daha soluk, cephesi boyunca bulanıklık daha hafif, kenarındaki çizgi ve parçacıklar beyaz yerine siyaha yakın, cephenin ardındaki beyaza yakın çekirdek de yok. Karar, dalga kalkarken sayfanın kendi rengine göre, paketin kuralıyla verilir. Koyu sayfada pikseline kadar hiçbir şey değişmedi; kendi dört rengin iki zeminde de olduğu gibi kalır. Paketin önizlemesiyle kare kare ölçüldü: iki görünümde de her karede shader'a aynı sayılar gidiyor.
- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Ekranın bir kenarından gelen dalga (`top`, `bottom`, `left`, `right`) artık kalkmadan önce toplanıyor, Distortion Waves'teki gibi: yarım saniye boyunca sayfa o kenara doğru çekiliyor, ışık orada toplanıyor, parçacıklar oraya koşuyor, sonra cephe kalkıyor. Girişin tamamı bu: sayfa artık önce içe bükülüp vurulmuyor, dalga iş biter bitmez başlıyor. Artık o kenarın tamamında, bir uçtan öbürüne toplanıp kalkıyor; eskiden bir kısmından kalkıyordu. Bir kontrolün altından çıkan halka (`center`, Action Button, Slide to Confirm) bükülmeyi ve vuruşu koruyor, eskisi gibi hemen kalkıyor.

### v3.4.8 — 2026-12-11

Slider'ın değeri tambur üzerinde dönüyor.

**İyileştirildi**

- [RangeSlider](https://liquidglasskit.vercel.app/tr/docs/slider.md): Etiketin yanındaki değer artık yalnızca değişmiyor: her basamak yeni rakama bir tambur üzerinde dönüyor; değer büyüyünce yukarı, küçülünce aşağı. Başparmak sürüklenirken dönmeyi sürdürüyor, durunca küçük bir yaylanmayla yerine oturuyor (Transitions.dev'in "Spinning counter" geçişi). Kit'in yeni bir dosyası: `glass-counter.tsx` (`GlassCounter`); Slider ile birlikte kuruluyor. Azaltılmış harekette rakam yalnızca değişiyor.
- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): İlk Tabs örneğindeki rakam da aynı şekilde dönüyor: 3.4.7'deki basamak değişiminin yerinde `GlassCounter` var. Tabs öğesi de dosyayı kuruyor.

### v3.4.7 — 2026-12-11

Rakamlar basamak basamak değişiyor.

**İyileştirildi**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): İlk Tabs örneğinde kontrolün üstündeki rakam artık kaymıyor: değişen basamaklar bulanıklaşarak yukarı çıkıyor, yenileri aşağıdan gelip küçük bir yaylanmayla yerine oturuyor; son iki basamak ötekilerden bir an sonra (Transitions.dev'in "Number pop-in" geçişi). Örnek artık `@number-flow/react` içe aktarmıyor.
- Sürüm notları filtrelerindeki sayılar da aynı şekilde değişiyor.

### v3.4.6 — 2026-12-11

Menu artık tek bir fırlayışla açılıyor: yerine doğru gidiyor, onu aşıyor ve geri geliyor.

**İyileştirildi**

- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): Menu'nün açılışı yenilendi, süresi aynı kaldı. Butonun camı eskiden tek bir yayla, önce uzun ve dar olarak menüye doğru akıyor, öğeler yerlerinde bekliyordu. Artık bir hap olarak menüye doğru fırlıyor ve şişerek ona dönüşüyor: menüye bakan kenar ile boyut kendi yaylarında gidiyor; böylece butondaki kenar gövdenin peşinden sürükleniyor, cam menüyü aşıyor (yol boyunca yaklaşık yedide bir, enine biraz) ve geri geliyor, otururken de menünün kendi köşelerini alıyor. Etiket hemen gidiyor; öğeler camın altında, olduklarından beşte bir büyük netleşip kendi boyutlarına oturuyor. Hareket, yerel bir bağlam menüsünün ekran kaydında kare kare ölçüldü ve Menu'nün kendi süresine yayıldı. Kapanırken cam kutudan kutuya butona geri küçülüyor. `MENU` içinde `lead` ve `follow` yerine yeni yaylar var (`reach`, `size`, `reachAcross`, `sizeAcross`, `contentZoom`); `/menu-lab` da bunların sürgülerini taşıyor.

### v3.4.5 — 2026-12-11

Her yerde tek sürüm; header'daki sürüm notlarını açıyor.

**İyileştirildi**

- Header'da adın altındaki sürüm, sürüm notlarına giden bir bağlantı.

**Düzeltildi**

- Doküman menüsünün altındaki "Yenilikler" satırı, en son bileşen ekleyen sürümü (v3.2) gösteriyordu; header ve footer ise güncel olanı. Artık her yer aynı değeri okuyor.

### v3.4.4 — 2026-12-11

Sayfanın resmini almak daha ucuz.

**İyileştirildi**

- Sayfanın resmi alınırken her elemanın hesaplanmış değerlerinden daha azı okunuyor: bir kutunun dört köşesi tek okumayla ve yalnız oraya bir şey çizilecekse, `display`, `position` ve dolgusu da birer kez. Telefon profilinde (işlemci altı kat yavaşlatılmış) bir hareketin betiği Search'te ve Card'da %16, Accordion'da %9 daha az sürüyor; Search ve Accordion'da daha az kare geç kalıyor. Çizilen şey piksel piksel aynı.
- Kitin WebGL bağlamları artık hiçbir şeyin çizmediği derinlik ve şablon tamponunu istemiyor: her biri için biraz daha az GPU belleği (ölçülen: Button sayfasında yaklaşık 0,6 MB, Carousel'inkinde 10 MB).

### v3.4.3 — 2026-12-11

Carousel üzerinde çalışmak için geri çekildi.

**Kaldırıldı**

- Carousel, üzerinde çalışılırken siteden, registry'den ve llms dosyalarından kaldırıldı. Adı, yanında "Yakında" yazısıyla doküman menüsünde duruyor; hazır olduğunda geri gelecek.

### v3.4.2 — 2026-12-11

Header'daki ad logodaki elle çiziliyor.

**İyileştirildi**

- Header'daki ad, OneMoreThink logosundaki elle, logodaki yerinde çiziliyor: "more think" yerine "Liquid Glass" yazıyor; altında da küçük ve gri, sürüm ve Beta sözü.

### v3.4.1 — 2026-12-11

İmleç hareket ederken cam arkasındaki sayfayı daha seyrek okuyor.

**İyileştirildi**

- Yalnız imleç hareket ederken ekrandaki her şeffaf cam, arkasındaki bir hover değişebilir diye sayfanın resmini 120 ms'de bir yeniden alıyordu: çok camlı bir sayfada farenin boş bir yerde gezinmesi saniyede yüz kadar resim demekti. Artık yalnız imlecin yakınındaki (ya da az önce yakınında olan) cam resim alıyor; diğerleri ellerindeki resmi, yani aynı sayfayı tutuyor. Bütün bileşenlerin olduğu, dört kat yavaşlatılmış bir sayfada %38 daha az resim, %19 daha az yükleme ve üçte bir daha az uzun kare; önce ve sonra karşılaştırılan ekranlar (durağan, üzerine gelinmiş, tutulmuş, açılmış) aynı.
- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Hareket eden topuz artık her karede tarayıcıya sayfayı yeniden yerleştirtmiyor: rayın kutusu kare topuzu yazmadan önce okunuyor, sonra değil.

### v3.4.0 — 2026-12-10

Sweep ve Button için düzeltmeler.

**İyileştirildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Saydam cam, çevresindeki sayfayı kenarında yansıtır. Bir komşu başka renge geçtiğinde kenar yeni renkleri tek karede, bir anda alıyordu. Artık onlara yaklaşık yarım saniyede geçiyor: eski renklerden yavaşça çıkıp yenilerine yavaşça giriyor, bir nefes gibi (`engine.ts` içinde `MIRROR.fade`, milisaniye; 0 eskisi gibi bir anda). İki küçük resim GPU'da camdan ayrı karıştırılır; camın kendisi eskisinden fazlasını okumaz, yeni bir şey göstermeyen resim de hiçbir şey başlatmaz.

**Düzeltildi**

- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Sweep ile biten bir Slide to Confirm: topuzun başarıda aldığı ışık, topuzun biraz üstünde, `data-sweep-keep` ile işaretli kutunun kenarında düz bir çizgide kesiliyordu; koyu sayfada belli oluyordu. Bükülen sayfanın resmi artık o kutunun iç boşluğu boyunca sönüyor, ışık da onunla birlikte. Çevresinde kutu olmayan bir kontrol eskisi gibi çiziliyor.
- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Üst üste duran, tek gövdeye eriyecek kadar yakın iki cam buton (bir basış ya da çekiş onları oraya getirir): üsttekinin gölgesi ikisinin arasındaki düz bir çizgide kesiliyordu. Artık her biri gölgesini o çizginin iki yanına da bütün olarak düşürüyor. Yan yana duran butonlar eskisi gibi çiziliyor.
- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Kayan bir kutunun yanındaki cam (bir listenin ya da bir slayt sütununun yanındaki buton), üzerine gelinene ya da basılana kadar kaydırmadan önce orada duranı yansıtmayı sürdürüyordu: böyle birkaç butondan biri yeni renkleri gösterirken diğerleri bekliyordu. Artık motor, neyden yapılmış olursa olsun yansıtan her camı dinliyor (bir buton, bir Select ya da menü kontrolü, bir Search alanı, bir rozet, bir mercek): her biri çevresinin resmini kutu durduğunda yeniden alıyor, kayarken almıyor; hepsi yeni renklere birlikte geçiyor.
- Camın büktüğü ve bir Sweep öncesinde sayfanın eğilirken kullandığı sayfa resmi artık bir kutunun her köşesini sayfanın yuvarladığı gibi yuvarlıyor ve tek bir gradyandan oluşan maskeyi görüyor. Yalnızca bir yanı yuvarlak bir şekil (bir kubbe, bir kâse) sayfa eğilirken hapa ya da kareye dönmüyor; kademeli bir bulanıklık da tek bir bulanık kutu yerine kendi bantlarını koruyor: ikisi de tema değiştirilirken bir Carousel üzerinde görünüyordu. Dört köşesi aynı olan ve px ile verilmiş kutular ve böyle maskesi olmayan sayfalar önceki gibi, piksel piksel aynı resmediliyor.
- Sitenin Doküman paneli: llms.txt üstündeki çizgi iki ucunda kıvrılıyordu, çünkü altındaki yuvarlak köşeli bağlantının üst kenarıydı. Artık düz bir çizgi.

## v3.2

### v3.2.13 — 2026-12-10

Checkbox: kutunun içinde başıboş piksel yok.

**Düzeltildi**

- [Checkbox](https://liquidglasskit.vercel.app/tr/docs/checkbox.md): Bazı ekranlarda ve ekran kartlarında Checkbox, işaretli olsun olmasın, kutusunun içinde, sol üst köşesine giden köşegende birkaç koyu piksel gösteriyordu. Checkbox, Switch ve Slider'ın gölgelendiricisi tam orada düz olan bir eğimin yönünü soruyordu; bunun bir cevabı yok ve bazı GPU'lar o pikseli yanlış çiziyordu. O pikseller artık oldukları gibi, düz cam olarak çiziliyor; diğer bütün pikseller aynı.

### v3.2.12 — 2026-12-10

Cam kenarlığı sayfanın çizdiği gibi, kenar kenar gösteriyor.

**Düzeltildi**

- Camın büktüğü sayfa resmi bir kutunun yalnızca üst kenarlığını okuyup dört kenara birden çiziyordu. Yalnız `border-top` verilen kutu çerçeve olarak çıkıyor, yalnız alt, sol ya da sağ kenarlığı olan (bir ayırıcı, bir ray, bir vurgu) hiç çizilmiyor, CSS üçgeni de kare oluyordu. Artık her kenar kendi kalınlığı, stili ve rengiyle çiziliyor, iki kenarın buluştuğu köşe çapraz kesiliyor. Dört kenarı aynı olan kutu eskisi gibi çiziliyor. Teşekkürler HEOJUNFO.

### v3.2.11 — 2026-12-09

Button Group: `reveal` verilen öğe sayfa yüklenirken artık kendiliğinden açılıp kapanmıyor.

**Düzeltildi**

- [GlassButtonGroup](https://liquidglasskit.vercel.app/tr/docs/button-group.md): `interpolate-size: allow-keywords` kullanan bir sayfada (bu site kullanıyor) `reveal` verilen bir öğe sayfa yüklenirken kendiliğinden kelimesine açılıp kapanıyor, yanındaki grupları da itiyordu: kelime ölçülünce genişliği `auto`dan bir sayıya geçiyor, o ayarla bu değişim bir geçiş oluyordu. Kelime artık kendi içinde `interpolate-size: numeric-only` tutuyor; kapalı bir öğe ilk çizimden itibaren kapalı kalıyor.

### v3.2.10 — 2026-12-09

Header'da artık Sürüm notları bağlantısı yok.

**Kaldırıldı**

- Sürüm notları header'daki bağlantı sırasından kaldırıldı. Doküman panelinde, telefon menüsünde, dokümanın yan menüsünde ve alt bilgide duruyor.

### v3.2.9 — 2026-12-09

Slider: lensScale basılı merceği küçültüyor.

**İyileştirildi**

- [RangeSlider](https://liquidglasskit.vercel.app/tr/docs/slider.md): `RangeSlider` artık `lensScale` alıyor: tutamak basılıyken merceğin boyutu. Varsayılan 1, her zamanki mercek; 0,57'ye kadar inen değerler dar bir araç çubuğu ya da kenar çubuğu için daha küçük bir mercek açar, bükmesi, kenarı ve gölgesi de onunla küçülür. Duran tutamak değişmez.

### v3.2.8 — 2026-12-09

Tabs: dikey örnek Türkçe sayfada Türkçe.

**Düzeltildi**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): Tabs sayfasındaki dikey örnekte araç adları ve açıklamaları Türkçe sayfada da İngilizceydi. Artık sayfanın dilini izliyorlar.

### v3.2.7 — 2026-12-09

Tabs: dikey örnek sayfada, ödeme seçici örneği kaldırıldı.

**İyileştirildi**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): Tabs sayfası dikey örneği Örnekler başlığı altında gösteriyor: merceği yukarı aşağı sürüklenen bir araç listesi.

**Kaldırıldı**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): "Kendi işaretlemen" başlığı altındaki ödeme seçici örneği Tabs sayfasından kaldırıldı. `GlassLens` aynı duruyor; onu kendi işaretlemene koymanın adımları yerinde.

### v3.2.6 — 2026-12-09

Tabs ve GlassLens dikey listede sürüklemeyi destekliyor.

**İyileştirildi**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): `GlassLens` artık `orientation="vertical"` verildiğinde, kabı `aria-orientation="vertical"` ya da `data-orientation="vertical"` taşıdığında veya seçenekleri bir sütunda dizildiğinde dikey listeleri izliyor: sürükleme dikey ekseni takip ediyor, `touch-action` `pan-x` oluyor ve `<a role="tab">` öğelerindeki tarayıcı bağlantı sürüklemesi artık sürüklemeyi iptal etmiyor. `GlassTabs`, eş merkezli köşeler ve `ArrowUp` / `ArrowDown` desteğiyle `orientation="vertical"` ekliyor.

### v3.2.5 — 2026-12-09

Cam, kapalı bir details öğesinin gizlediğini artık göstermiyor.

**Düzeltildi**

- Camın sayfadan aldığı resim, kapalı bir `<details>`'in içindekileri ve `content-visibility: hidden` olan bir öğenin içindeki her şeyi de içeriyordu: tarayıcı bunların kutularını tutuyor ama hiçbiri ekranda değil. Böyle bir yerin üzerindeki cam, bir de eğilen ya da dönen sayfa, sayfada olmayan içeriği gösteriyordu. Artık kapalı bir `<details>`'in yalnızca özeti çiziliyor; `content-visibility: hidden` olan bir öğe de içindekiler olmadan çiziliyor.

### v3.2.4 — 2026-12-08

Date Reel: örnekteki Pazartesi butonu mor.

**İyileştirildi**

- [GlassDateReel](https://liquidglasskit.vercel.app/tr/docs/date-reel.md): Date Reel örneğinde renkli Pazartesi, 09:00 butonu yeşil yerine mor.

### v3.2.3 — 2026-12-08

Date Reel: iPhone'da bantta koyu bir kare yok ve dil değişince sayfa yenilenmeden ona uyuyor.

**Düzeltildi**

- [GlassDateReel](https://liquidglasskit.vercel.app/tr/docs/date-reel.md): Date Reel sayfanın dilini bir kez, ilk kurulduğunda okuyordu: dil sayfa yenilenmeden değişince (alt bilgideki dil seçimi) ay adları ve ÖÖ/ÖS makarası (ya da makaranın olmaması) sayfa yenilenene kadar eski dilde kalıyordu. Artık `<html lang>`'ı izliyor ve dili UI SDK'ya da veriyor; aylar, saat düzeni ve ÖÖ/ÖS makarası onunla birlikte değişiyor, seçili değer korunuyor.
- [GlassDateReel](https://liquidglasskit.vercel.app/tr/docs/date-reel.md): iPhone'da parmakla döndürülen bir makara, döndüğü sürece bantta, makaranın başında koyu bir kare gösteriyordu. UI SDK, segmentin değeri her değiştiğinde metnini seçiyor; iOS da bu seçimi sayfanın stillerine bakmadan kendisi çiziyor. Artık basılarak odaklanan bir makaranın alanı tamamen saydam; iOS bunu gösterilecek bir şeyi olmayan bir alan sayıyor. Klavyeyle gelindiğinde odak halkası yerinde.

### v3.2.2 — 2026-12-08

Date Reel'in sayfası saatin her dilde ne olduğunu söylüyor: Türkçede 24 saat, ÖÖ/ÖS yok.

**Düzeltildi**

- [GlassDateReel](https://liquidglasskit.vercel.app/tr/docs/date-reel.md): Date Reel'in sayfası ÖÖ/ÖS (AM/PM) makarasından her dilde varmış gibi söz ediyordu. Makaralar sayfanın dilinin saat düzenine uyar: Türkçede saat 24'lüktür ve ÖÖ/ÖS makarası yoktur, Türkçe sayfalarda da hiç olmadı; AM/PM yalnızca İngilizce gibi 12 saat kullanan bir dilde çıkar. `hourCycle` ve `locale` açıklamaları da bunu söylüyor.

### v3.2.1 — 2026-12-08

Header'daki Bileşenler doküman girişine giden bir bağlantı, alt bilgideki logo onemorethink.dev'e gidiyor; README ve skill Input ile Date Reel'i de sayıyor.

**İyileştirildi**

- Header'daki Bileşenler artık bir panel açmıyor: set ona sığmaz oldu. Her bileşeni canlı gösteren ızgaranın bulunduğu doküman girişine giden bir bağlantı. Liste yan menüde ve telefon menüsünde duruyor.

**Düzeltildi**

- Alt bilgideki OneMoreThink logosu bu sitenin ana sayfası yerine stüdyonun kendi sitesine, onemorethink.dev'e gidiyor.
- [Yapay zekâ ajanları için](https://liquidglasskit.vercel.app/tr/docs/ai.md): Input ile Date Reel, README'deki setin tablosunda ve skill'in tablolarında (hangi ihtiyaca hangi bileşen, nereden içe aktarılır) yoktu. İkisi de artık orada.

### v3.2.0 — 2026-12-08

Date Reel: savrulunca süzülen ve bir girdiye inen makaralardan bir tarih ve saat seçici.

**Yeni**

- [GlassDateReel](https://liquidglasskit.vercel.app/tr/docs/date-reel.md): Date Reel, UI SDK'nın Date Input'u üzerinde bir tarih ve saat seçici: her segment bir makara ve input'u onun üstünde duruyor; böylece klavye, yazma ve form UI SDK'nın. Bir makarayı savur, süzülür ve bir girdiye iner; sonunun ötesine sürükle, esner ve geri gelir; bir girdiye dokun, şeride döner. Makaraların ortasından geçen şerit cam değil, düz bir dolgu. Hareketi Arc UI'ın Date reel'inde kare kare ölçüldü (`DATE_REEL`).

## v3.1

### v3.1.7 — 2026-12-07

Kurulum komutları shadcn CLI sürümünü sabitliyor; ajanlar bir örnekten yalnız bileşenin nasıl çağrıldığını alıyor.

**Düzeltildi**

- [Yapay zekâ ajanları için](https://liquidglasskit.vercel.app/tr/docs/ai.md): Her kurulum komutu `shadcn@latest` yerine `shadcn@4.24.1` çalıştırıyor; böylece ajanın çalıştırdığı CLI denetlenmiş bir sürüm. Skill, llms.txt ve registry ajanlara bir örneğin içe aktarmalarını, prop'larını ve yapısını kopyalamasını, metnini, verisini ve bağlantılarını ise kullanıcınınkilerle değiştirmesini söylüyor. İkisini de skill'in bir güvenlik taramasından bildiren 2KU77B0N3S'e teşekkürler.
- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Örnekler artık projeye bağlantı vermiyor: Card'ın takviminde iki sıradan etkinlik var, Button'ın `asChild` örneği belgelere giden bir bağlantı.

### v3.1.6 — 2026-12-07

Yeni bir sponsor: Fatih Kadir Akın.

**Yeni**

- Fatih Kadir Akın (@f) artık Liquid Glass'ın sponsoru. GitHub profil resmi ve adı Sponsorlar sayfasında Bireysel sponsorlar altında, geniş ekranlarda her doküman sayfasının yanındaki sponsor panelinde, panelin görünmediği yerde doküman sayfasının sonunda ve GitHub'daki README'de duruyor. Teşekkürler.

### v3.1.5 — 2026-12-06

Input yeniden buzlu, Search'ün alan camında; örneğinin butonu mavi ve alanında temizle düğmesi yok.

**İyileştirildi**

- [GlassInput](https://liquidglasskit.vercel.app/tr/docs/input.md): İlk örnekteki Subscribe butonu artık Apple'ın sistem mavisinde renkli cam; böylece alanın eylem çağrısı öne çıkıyor. Alanında temizle düğmesi yok (`clearable={false}`): yanında basılacak tek şey Subscribe.

**Düzeltildi**

- [GlassInput](https://liquidglasskit.vercel.app/tr/docs/input.md): Alan yeniden Search'ün alan camından (varsayılan `tint` 0.74, 3.5 px buzlanma, ince kenar çizgisi ve Card'ın gölgesi): Button'ın camında içi saydamdı ve hareketli bir arka planda yazı zor okunuyordu.

### v3.1.4 — 2026-12-06

Input, Button'ın camını aldı; mesajı göründüğünü haber veriyor ve telefonda örneğin butonu ona yer açıyor.

**İyileştirildi**

- [GlassInput](https://liquidglasskit.vercel.app/tr/docs/input.md): Alan artık Button'ın camından: yanındaki GlassButton kadar berrak ve ışık dolu (varsayılan `tint` 0.6 ve buzlanma yok; önceden Search'ün buzlu alan camıydı, 0.74 ve 3.5 px). Böylece bir alan ve butonu tek bir malzeme gibi görünüyor.
- [GlassInput](https://liquidglasskit.vercel.app/tr/docs/input.md): GlassInputError artık `onShownChange` alıyor: hap gelirken `true`, gitmeye başlarken `false` ile, aynı karede çağrılıyor. Hap süzülür ve yer kaplamaz; altındakinin ona yer açması bununla oluyor. İlk örnek bunu kullanıyor: telefonda Subscribe butonu alanın altına, ortaya iniyor ve mesaj görünürken onun yolundan aşağı kayıyor, camı da onunla birlikte.

### v3.1.3 — 2026-12-06

Ekranın bir yerine gelen toast, başka bir yerde duran toast'ları kaldırıyor.

**Düzeltildi**

- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Sayfada farklı yerlerde iki toaster varken (biri üstte, biri altta), birine gelen toast ötekinin toast'larını ekranda bırakıyordu ve ikisi aynı anda duruyordu. Artık son gelen haber baskın: bir toast gelince başka yerde duran, kendi kuyruğu olan toaster'lar temizleniyor ve toast'ları her zamanki gibi gidiyor. Aynı yerdeki yığın, kaydırarak kapatma ve zaten görünen bir toast'un güncellenmesi olduğu gibi.

### v3.1.2 — 2026-12-06

Tabs merceğindeki ve Slide to Confirm başparmağındaki ışık daha erken parlayıp daha çabuk sönüyor.

**İyileştirildi**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): Tabs merceğinin yerine otururken aldığı ışık ve Slide to Confirm başparmağının kaydırma başarıyla bitince aldığı ışık artık yaklaşık 75 ms'de en parlak hâline geliyor ve 0,7 saniye civarında sönüyor; önceden parlaması 200 ms, sönmesi 1,4 saniye kadar sürüyordu. Kendi zamanlamaları var (`engine.ts` içinde `GLOW_BRIEF`, `light(view, { brief: true })` ile istenir); bir butona basıştaki ışık olduğu gibi kaldı.

### v3.1.1 — 2026-12-06

Dialog, Apple'ın bir uyarıyı dizdiği gibi diziliyor.

**İyileştirildi**

- [GlassDialog](https://liquidglasskit.vercel.app/tr/docs/dialog.md): Panonun içi, Apple'ın İnsan Arayüzü Yönergeleri'ndeki Alerts sayfasını izliyor, çizimleri üzerinden ölçülerek: başlık ve mesaj kenardan 22 px, butonlar 14 px içeride; butonlar satırı eşit genişlikte paylaşan 48 px'lik kapsüller, ana eylem sonda; 38 px'lik köşeler de butonların köşeleriyle birlikte akıyor. Üç yanıt ya da sözcükleri satırın yarısından fazlasını isteyen iki yanıt, ana eylem en üstte ve Cancel en altta olacak biçimde alt alta diziliyor (footer'daki `stack` bunu senin seçmeni sağlıyor). Ana eylem Apple'ın mavisi; `destructive` artık ziyaretçinin yok etmeye niyetlenmediği bir şeyi yok eden yanıt için yumuşak buton üstünde Apple'ın kırmızısıyla sözcükler. Uyarı daha dar (20rem), `GlassDialogIcon` başlığın üstüne bir ikon koyuyor ve Command-Nokta panoyu Escape gibi kapatıyor. Çöp örneği artık ana eylemle onaylıyor ve "Bir daha sorma" sunuyor; yeni bir örnek de üç yanıtla soruyor.

### v3.1.0 — 2026-12-06

Input: temizle düğmesi kendi damlası olan bir alan.

**Yeni**

- [GlassInput](https://liquidglasskit.vercel.app/tr/docs/input.md): Input, UI SDK'nın Input'u üzerinde buzlu camdan bir metin alanı. İçine yazınca temizle düğmesi ucundan bir damla olarak kopar; basınca yazı gider, imleç kalır ve damla geri erir. Kontrolden geçemeyen bir değer gönderilince alan sallanır, `GlassInputError` da altında bir hap olarak belirir ve iki saniye sonra yukarı çıkıp gider: kare kare Lué Studio'nun iletişim formu. Bir Field'ın etiketini, değerin etrafında metin ya da ikon (`start`, `end`), üç boyutu ve her yerel input prop'unu alır.

## v3.0

### v3.0.22 — 2026-12-06

Sweep yalnız dalgayı oynatıyor; telefonda alt bilgi Kaynaklar'ı Doküman'ın yanına alıyor.

**İyileştirildi**

- Telefonda alt bilgi artık tek bir kenardan aşağı uzamıyor: Kaynaklar Doküman'ın yanında duruyor, Bileşenler de onların altında.

**Kaldırıldı**

- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Bant, seçilecek bir görünüm olarak şimdilik kenara kondu; ileride daha iyi hâliyle dönecek: `look`, `sweepPage`'den ve Action Button'ın `sweep`'inden kalktı; Sweep sayfasındaki örnek de artık Dalga ile Bant arasında seçtirmiyor. Ekrandan geçen şey dalga. Bant, WebGL2 olmayan yerde yine kendiliğinden oynuyor; bu sitenin tema düğmesi de onu koruyor.

### v3.0.21 — 2026-12-06

İlk sponsor: ThriveOnDev, Altın kademede.

**Yeni**

- ThriveOnDev, Liquid Glass'ın ilk sponsoru, Altın kademede. Logosu artık Sponsorlar sayfasında, geniş ekranlarda her doküman sayfasının yanındaki sponsor panelinde, panelin görünmediği yerde doküman sayfasının sonunda ve GitHub'daki README'de duruyor. Teşekkürler.

### v3.0.20 — 2026-12-05

Button Group'taki bir ikon yazısını gösteriyor; Tabs merceğindeki ışık sonuna kadar sönüyor.

**İyileştirildi**

- [GlassButtonGroup](https://liquidglasskit.vercel.app/tr/docs/button-group.md): Bir ikon öğesi yazısını gösterebiliyor: `reveal="Back"` ver; imleç altında ya da klavye odağında yazı ikonun yanına gelir, gövde ona göre büyür ve yanındaki gövdeler yer açar. Sonra yine gider. Geçiş, `glass-layer.tsx` içindeki `GlassReveal`'dır; bir Toast listesinin başlığı da artık onu kullanıyor. İlk örnekte Back ve Snooze bunu yapıyor; Archive ve Report da ikon oldukları telefonda.
- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Açık listenin üstündeki iki buton, yazısı ile simgesi arasında bir bildirim merkezindeki gibi geçiyor. Yazı ile simge butonun baş kenarında üst üste duruyor ve buton gösterdiğinin genişliğine büyüyüp küçülürken birbirinin içinden solarak değişiyor: yumuşak başlayıp yumuşak biten 320 ms içinde. Önceden butonun gösterdiği her değişimde baştan kuruluyor, bu yüzden bir anda ötekine atlıyor ve yalnızca iç boşluk hareket ediyordu.

**Düzeltildi**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): Merceğin yerine otururken aldığı yumuşak ışık artık sonuna doğru bir adımda kesilmiyor. Mercek, hareketi biter bitmez, üzerinde hâlâ ışık varken düz vurguya geri veriliyordu; artık ışık sönene kadar yerinde kalıyor.

### v3.0.19 — 2026-12-05

Slider, Switch ve Checkbox artık three.js istemiyor.

**İyileştirildi**

- [RangeSlider](https://liquidglasskit.vercel.app/tr/docs/slider.md): Slider, Switch ve Checkbox artık kitin geri kalanı gibi düz WebGL2 ile çiziliyor. Çizicileri `three` paketini istemiyor: kurulum yalnızca UI SDK'yı ekler, `three`'yi başka bir şey için kullanmayan proje onu kaldırabilir. Görüntü aynı: gölgelendirici, three.js'in eski koddan ürettiğinin satır satır korunmuş hâli; eski ve yeni çizici piksel piksel karşılaştırıldı.
- [Switch](https://liquidglasskit.vercel.app/tr/docs/switch.md): Slider gibi `three` olmadan, düz WebGL2 ile çiziliyor; görünüşü aynı.
- [Checkbox](https://liquidglasskit.vercel.app/tr/docs/checkbox.md): Slider gibi `three` olmadan, düz WebGL2 ile çiziliyor; görünüşü aynı.

### v3.0.18 — 2026-12-05

Search mavi halkasını bırakıyor, Action Button örneği mavi, Toast'ın alttaki örneği ızgaranın üstünde.

**Yeni**

- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): `SWEEP.sink` (varsayılan olarak kapalı, tek bir dönüş için `tune: { sink: 1 }`): basılan şey, dönüşü başladıktan sonra olduğu gibi bırakılmak yerine sayfayla birlikte içeri çekilir; yanındaki sayfa gibi noktaya doğru küçülür. Dönüşten önceki kaydırma çekişine dokunulmaz. Ana sayfadaki kaydırma bunu açıyor: yazısı, dönen işareti ve topuzu sayfayla birlikte içeri çekiliyor. `SWEEP.beat` (ms, varsayılan 0) iş bittikten sonra vuruşu bekletir: basılan şey önce başarısını gösterir, vuruş ve dalga onun ışığı sönerken gelir. Ana sayfa 380 ms bekliyor; kaydırması da artık dalganın önünde tutulmuyor (`under: null`): dalga onun üstünden de sayfanın üstünden geçtiği gibi geçiyor.

**İyileştirildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): İlk örneğin butonu mavi, yazısı beyaz; başarıda sayfadan geçirdiği şey de artık bant değil, aynı mavide dalga (`colors`).
- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Bir eylemin sonundaki şişme artık ışıklı: başarı yerine otururken buton, ortasında bir basışın ışığını alıyor; ışık bir an kalıp yayılarak sönüyor. Kendi kendine şişen her buton için motorun kuralı bu (GlassLayer'ın `pulse`'ı), ayarlanacak bir şey yok.
- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Kaydırma başarıyla bittiğinde topuz ışık alıyor: onay işaretiyle şiştiği anda bir basışın ışığını alıyor; daha fazla parlayamayan beyaz topuzda ışık çevresine taşıyor.
- Kendi kendine yerine oturan cam, otururken hafifçe ışık alıyor; bir seçimin ışığıyla: bir sekmeye varan Tabs merceği ve açılan Accordion öğesi. Ayarlanacak bir şey yok; menüler ve listeler zaten basıldıkları yerde ışıklanıyor.
- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Türler ve promise'ler örneği bildirimlerini ekranın altına, sonuna gönderiyor.
- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Ekranın altında mesajlar örneğinin arkasında artık renk alanları yok: sayfadaki öbür örnekler gibi, sayfanın kendi renginde, düğmeye ortalanmış ince ızgaranın üstünde duruyor.
- Dokümanlar: Hızlı anahtarı açıkken o örneğin Kod sekmesi bileşenin üstünde `tempo="quick"` gösteriyor; aynı hızı almak için yazılacak olan bu. Kapalıyken kod, dosyanın kendisi. Button sayfasında anahtar artık yok: ilk örneğinde değişen bir şey yok.

**Düzeltildi**

- [GlassSearch](https://liquidglasskit.vercel.app/tr/docs/search.md): Alan artık çevresine mavi bir halka çizmiyor. 3.0.16'nın klavye için eklediği halka her basışta da görünüyordu, çünkü bir metin alanı nasıl gelinirse gelinsin klavyeyle odaklanmış sayılır; odağın nerede olduğunu eskisi gibi imleç söylüyor.
- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): `sweep` ve `from: 'center'` verilmiş berrak bir Action Button artık bandın ortasında sayfa renginde bir hap olarak kalmıyor: halka berrak camın üstünden de sayfanın üstünden geçtiği gibi geçiyor, rengi butonda da görünüyor. Dolu bir buton eskisi gibi halkanın önünde kalıyor. Aynısı için `sweepPage` `under: null` alıyor.

### v3.0.17 — 2026-12-04

Cam GPU'dan yalnızca gösterdiği pikselleri istiyor, ilk dönüş de önceden hazırlanıyor.

**İyileştirildi**

- Her cam GPU'dan yalnızca gösterdiği pikselleri istiyor. Cam, kendisinden büyük olan tuvalinin tamamına çiziliyordu (gölgesi için bırakılan pay, ya da bir topuzun bütün rayı). Çizim artık camın kendisiyle gölgesine kadar kesiliyor ve ekrana yalnızca o kısım kopyalanıyor. Ana sayfadaki kaydırmada bu, tuvalin yaklaşık üçte biri; doküman sayfalarında, bileşene göre, beşte birinden çoğuna kadar. Bir başkasına karışan cam, damlalar ve bir düğmenin halesi eskisi gibi bütün çiziliyor; Card ve Search de öyle. Ekranda hiçbir şey değişmiyor: gezilip basılan her doküman sayfasında, bu şekilde kesilen her çizim bir kez de bütün olarak çizildi ve kesimin dışındaki her piksel boş çıktı. Bu GPU'nun işi; işlemciyi yavaşlatmak onu yavaşlatmıyor: telefonda ne kazandırdığı telefonda görülür.
- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Sayfanın bükülmesi (`pullPage`, `sweepPage`, bir toast'ın gelişi) yalnızca göründüğü yere çiziliyor. Kaydırma daha yeni tutulmuşken bükülme hiçbir şeyi pikselin beşte biri kadar bile oynatmaz; buna rağmen her karede bütün ekran boş bir resimle dolduruluyordu: o kareler artık çizilmiyor, öbürleri de bükülmenin vardığı yere kadar kesiliyor. Görünmediği yerde shader artık sayfanın resmini okumuyor. İlk dönüşün ihtiyaç duydukları (bükülmenin shader'ı ve sayfa resmi, dalganın shader'ları) sayfa boştayken önceden hazırlanıyor: `warmSweep()`; `pullPage` onu, çağrılmasından `SWEEP.warm` ms sonra kendisi çağırır. Altı kat yavaşlatılmış bir telefonda ana sayfadaki kaydırmanın ilk çekişi iki kez, 67 ile 83 ms arasında duruyordu; ortasında on shader derleniyordu. Artık hiç derlemiyor ve iki duruşun her biri tek bir kaçan kare. Kare kare hiçbir şey değişmiyor: eski shader ile yenisi, karşılaştırılan her karede aynı pikselleri verdi; bir kaydırmanın çekişi, bir toast'ın gelişi ve tema düğmesi de bunların arasında.

### v3.0.16 — 2026-12-04

Action Button başarısızlığı söylüyor, Search odağını gösteriyor, yazılar kontrastını tutturuyor.

**İyileştirildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Yeni `errorLabel`: başarısız bir eylemden sonra bir sonraki basışa dek etiketin yerini alır, ekran okuyucular da duyar. Başarısız örnek bunu kullanıyor; bir hata artık sessizce geçmiyor.

**Düzeltildi**

- [GlassSearch](https://liquidglasskit.vercel.app/tr/docs/search.md): Alan, klavyeyle gelindiğinde bir odak halkası gösteriyor. Şimdiye dek odağın nerede olduğunu yalnızca imleç söylüyordu.
- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): 360px'ten dar bir telefonda ilk örnek küçük boyu kullanıyor: dört büyük bölümü iki yandan kesiliyordu.
- 4.5:1'in az altında kalan yazılar artık onu geçiyor: koyu temada kod yorumları, üstüne gelinen ya da açık olan satırdaki Yeni, İyileştirildi ve Düzeltildi etiketleri, soluk yüzeydeki silik yazılar ve açık sahnedeki örneklerin gri açıklamaları. Sweep örneğinin başarı etiketi yeşilin üstünde koyu, Toast örneğindeki hata mesajı da nasıl düzeleceğini söylüyor.
- Site: başlıkta bulunduğun bölüm yalnız renkle değil kalınlıkla da belli; satır içi kod telefonda sürüm notlarının dışına taşmak yerine alt satıra geçiyor; uzun bir içindekiler listesi kendi sütununda kayıyor; doküman girişinde de her örneğin altındaki ad artık örneğin üstüne binmiyor.

### v3.0.14 — 2026-12-04

Tema düğmesi daha az kare kaçırarak dönüyor.

**İyileştirildi**

- Başlıktaki tema düğmesi renkleri, sayfanın tamamının stilini ikinci kez hesaplatmadan değiştiriyor. Tema değişirken bütün geçişleri bir stil sayfasıyla durduruyordu; dönüşün iki karesi sonra o stil sayfasının kaldırılması, tarayıcıya sayfadaki her öğenin stilini yeniden hesaplatıyordu: belgeler ana sayfasında yaklaşık 5.700 öğe, altı kat yavaşlatılmış bir telefonda yaklaşık 100 ms. Değişimin başlattığı geçişler artık başladıkları anda, bir kare çizilmeden bitiriliyor. Orada renk değişimi her basışta 3 yerine 2 kare kaçırıyor (iki dilde de); açılış sayfası gibi daha hafif sayfalarda eskisi kadar kare kaçırıyor, renklerin değiştiği kare ise bir iki yenileme süresi uzayabiliyor. Ekranda, kare kare, hiçbir şey değişmiyor.

### v3.0.13 — 2026-12-04

Slide to Confirm: topuz hareket ederken GPU'ya rayın yalnızca camın okuduğu kısmı gidiyor.

**İyileştirildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Topuz hareket ederken cam, rayın resminden GPU'ya yalnızca okuyabildiği kısmı gönderiyor: topuzun altında kalanı, büktüğü ve bulanıklaştırdığı yere kadar. Şimdiye dek her karede resmin tamamı gidiyordu. Altı kat yavaşlatılmış bir telefonda ana sayfadaki kaydırma çekilirken gönderilen resim, aynı sayıda yüklemede, yaklaşık 212 MB'tan 82 MB'a indi. Ekranda, kare kare, hiçbir şey değişmiyor; öbür camların hepsi eskisi gibi çiziliyor: motor bunu yalnızca isteyen cam için yapıyor, kaydırmanın artık yaptığı gibi.

### v3.0.12 — 2026-12-04

Checkbox işareti kaldırılınca artık arkasında beyaz bir nokta bırakmıyor.

**Düzeltildi**

- [Checkbox](https://liquidglasskit.vercel.app/tr/docs/checkbox.md): İşareti kaldırılan kutu, onay işaretinin başladığı yerde artık küçük beyaz bir nokta tutmuyor: işaret kutunun kırpmasının içinde çiziliyor, söndükten sonra hiç çizilmiyor. Düzeltme için Axyl1410'a teşekkürler.

### v3.0.11 — 2026-12-04

Sweep: sayfanın göstermediğine bakılmıyor.

**İyileştirildi**

- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Sweep, dönüş başlarken ve yeni sayfa geldiğinde sayfanın kendi view transition adlarını ararken artık görüntülenmeyen bir öğenin içine girmiyor: adı ne olursa olsun, içindeki hiçbir şey geçişte yer almıyor, ama tarayıcı ekran dururken oradaki her öğenin stilini tek tek hesaplamak zorunda kalıyordu. Telefonda bunlar dokümanların kenar çubuğu ve içindekiler tablosu. Telefonda ana sayfadan dokümanlara dönerken 2.173 stil sorgusundan 340'ı kalktı; Sweep'in ad araması eskisinin beşte biri ile yarısı arasında bir sürede bitiyor (altı kat yavaşlatılmış bir telefonda, profiler açıkken yaklaşık 15 ms'den 3–6 ms'ye). Donmuş karenin tamamı birkaç yüz milisaniye olduğundan bu, onun gürültüsü içinde kalıyor. Ekranda, kare kare, hiçbir şey değişmiyor.

### v3.0.10 — 2026-12-04

Slide to Confirm: topuz hareket ederken her karede rayın tek resmi.

**İyileştirildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Berrak topuz ışıldayan bir etiketin üstünde hareket ederken cam, her karede rayın iki yerine tek bir resmini alıyor. Işık bandı o resme elle çiziliyor, aydınlık etiketin bir resminden kesilerek; aydınlık etiketin o resmi her karede yeniden alınıyordu, oysa aydınlık etiket hiç değişmiyor, üstünden yalnızca bant geçiyor. Artık bir kez alınıp saklanıyor; yalnızca etiketin boyu, yazısı, rengi ya da yazı tipi, sayfanın dili veya tema değiştiğinde ya da bir yazı tipi yüklendiğinde yeniden alınıyor. Altı kat yavaşlatılmış bir telefonda ana sayfadaki kaydırma çekilirken alınan resimler yaklaşık 185'ten 110'a indi. Ekranda, kare kare, hiçbir şey değişmiyor.

### v3.0.9 — 2026-12-04

Emil Kowalski'nin sürelerinde bir Hızlı seçeneği, olan her sayfada seçilebiliyor; tuşlar hareketi atlıyor, ikinci parmak hiçbir şeyi değiştirmiyor.

**İyileştirildi**

- [GlassPopover](https://liquidglasskit.vercel.app/tr/docs/popover.md): Bir `tempo` prop'u: `quick` aynı hareketi Emil Kowalski'nin süreleriyle oynuyor, `default` (verilmezse) her camın yapıldığı hızla. Select, Dropdown Menu, Popover, Menu ve Search 250 ms'de açılıp 200 ms'de kapanıyor; Accordion'ın kartı 300 ms'de açılıp 250 ms'de kapanıyor; Button ve Button Group'ta değişen bir etiket güçlü bir ease-out ile 250 ms'de geliyor. `setGlassTempo('quick')` bunu bütün sayfa için ayarlıyor, tek bir bileşendeki prop onu geçiyor. Bu sayfaların her birinde önizlemenin üstünde Varsayılan / Hızlı seçimi var. Dialog ve Action Button'da seçim yok: varsayılan olarak Emil Kowalski'nin yolunda kalıyorlar (dialog'un ease-out çıkışı; action button'ın etiketi ve onay işareti güçlü bir ease-out ile 250 ms'de geliyor, başarıdan sonraki şişkinliği de o kadar kısa sürüyor).
- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): `sweep` artık `sweepPage` gibi `tune` da alıyor: yalnız o butonun çevirişi için `SWEEP` sayıları. Örnek, bandı butonun altından (`look: 'band'`, `from: 'center'`) kitin ayarlarıyla, paleti turuncuya çevrilmiş olarak oynatıyor.
- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): Cam varsayılan olarak Popover'ın süresinde açılıp kapanıyor: basıştan yaklaşık 590 ms sonra yerinde, kapatmadan 420 ms sonra içeride (`MENU.open` 0.94, `close` 0.56; Glass HQ'nin 0.42 ve 0.32'si yaklaşık 260 ve 240 ms sürüyordu, öbür yüzeylerin hepsinden hızlı).
- Select, Dropdown Menu, Popover ve Menu klavyeyle (Enter, Space, bir ok, Escape, Enter ile yapılan bir seçim) anında açılıp kapanıyor: bir tuşa günde defalarca basılır ve hareket onu yalnızca yavaş hissettirir. İmleç bütün hareketi koruyor. Oklarla listede gezerken vurgu, arkasında bir geçiş olmadan, odakla aynı karede.
- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): Ok tuşuyla seçilince mercek, oraya yolculuk etmek yerine anında yeni seçenekte. Basma ve sürükleme yolculuğu koruyor. Seçeneklerin üstündeki ikinci bir parmak artık merceği oynatmıyor, ilkinin yerine seçim yapmıyor.
- [GlassSearch](https://liquidglasskit.vercel.app/tr/docs/search.md): Alan açıkken yeni bir sonuç sayısını anında alıyor: yazarken artık her tuşta kaymıyor. Boy motorun karesinde yazılıyor; cam ondan hiç bir kare geride kalmıyor. Sonuçlar sona varınca artık sayfayı kaydırmıyor.
- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Fırlatma da onaylıyor: başparmak hâlâ ms başına 0,6 px ya da daha hızlı ileri giderken yolun yarısını geçip bırakınca, sona kadar sürüklenmiş gibi onaylıyor. İkinci bir parmak artık başparmağı yakalamıyor, kalkınca da sürüklemeyi bitirmiyor.
- [Switch](https://liquidglasskit.vercel.app/tr/docs/switch.md): Fırlatma, topuz hangi taraftaysa onu çeviriyor; tarayıcının kaydırma sandığı bir dokunuş hiçbir şeyi çevirmiyor. İkinci bir parmak artık sürüklemeyi baştan başlatmıyor.
- [Switch](https://liquidglasskit.vercel.app/tr/docs/switch.md): Dokümanlarda ön izlemelerin üstündeki Hız seçimi de bu switch: Hızlı açıkken turuncu.
- [RangeSlider](https://liquidglasskit.vercel.app/tr/docs/slider.md): Slider'ın üstünde başlayan dikey bir kaydırma yeniden sayfayı kaydırıyor ve değeri bulduğu gibi bırakıyor. İkinci bir parmak artık değeri zıplatmıyor.
- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Azaltılmış harekette değişim zıplamak yerine 150 ms'de saydamlaşarak geliyor, yükleme simgesi durmak yerine yavaşça yanıp sönüyor.
- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): Alt menü kendi ortasından değil, onu açan öğeden büyüyor ve 100 ms'de çıkıyor (girişte 150).
- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Kaydırılarak atılan bir bildirim, bir an durup yeniden hızlanmak yerine parmağın hızıyla devam ediyor (ease-in değil, çekmece eğrisi).
- Açılan bir yüzey, listesinin yerini, boyunu, kesimini ve netliğini kalıtılmayan özellikler olarak listenin kendisine yazıyor: hareketinin bir karesi yalnızca listeyi yeniden stilliyor, içindeki her öğeyi ve etiketi değil. Kitin camı dokununca artık gri yanıp sönmüyor; Popover, Dialog ve Toast'ın düğmeleri azaltılmış harekette küçülmüyor.

**Düzeltildi**

- [GlassDialog](https://liquidglasskit.vercel.app/tr/docs/dialog.md): Panel artık ease-in yerine güçlü bir ease-out ile çıkıyor; kapatmaya anında karşılık veriyor. Süre yine 150 ms.

### v3.0.7 — 2026-12-03

Toast: listenin başlığının arkasındaki buzun kenarı yok.

**İyileştirildi**

- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Açık bir listenin başlığının altındaki satır, sayfayı artık uçları yuvarlak bir hap biçiminde buzlamıyor; o hap adın arkasında bir kart gibi duruyordu. Buz artık kademeli: satırın iki yanında 40 px (ekranın kenarını hiç geçmeden: orada kesiliyor), üstünde 50 px dışarıda hiçten başlıyor; yanlardan 143 px, üstten 120 px içeride bildirimlerin bulanıklığının (`blur`) iki katına varıyor ve satırın 40 px altında, ilk bildirimin altında bitiyor. Bunu, her biri bir öncekinden daha bulanık dört backdrop blur katmanı yapıyor; böylece keskin bir sayfanın üstünde bulanık bir sayfa belirmiyor, sayfa yavaş yavaş yumuşuyor. Ad ve butonlar yerinde kalıyor, ad bildirimlerin camının tonunu alıyor. Satır artık kendi camını çizmiyor: liste açıkken bir tuval ve onun sayfa resimleri eksik.
- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Sayfa bir bildirim için içe bükülürken, bildirimin duracağı yerin etrafındaki bulanıklık halkası daha geniş: 16 yerine 40 px bulanıklık (`ARRIVE.haze`, gelişin geri kalanıyla birlikte lab'de ayarlandı). Bu yalnız bildirimin: Sweep'in bükülmesi, ana sayfadaki kaydırma ve tema düğmesi 16'da kalıyor.

### v3.0.6 — 2026-12-03

Sweep: dönüş yeni sayfaya daha az yük bindiriyor.

**İyileştirildi**

- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Sweep sayfayı döndürürken sayfanın kendi view transition adları artık öğe öğe kapatılıyor: ad taşıyan öğeler dönüş başlarken ve yeni sayfa geldiğinde bulunup `data-sweep-unnamed` ile işaretleniyor. Önceden bunu her öğeye yazılan bir kural yapıyordu ve bedelini, tarayıcı yeni sayfayı ekrana koymak için ekranı dondururken yeni sayfanınki de dahil her öğenin stili ödüyordu. Altı kat yavaşlatılmış bir telefonda, vuruşla dalga arasında ekranın durduğu kare yaklaşık 80 ms kısaldı. Ekranda, kare kare, hiçbir şey değişmiyor.
- Ana sayfadaki kaydırıcı doküman ana sayfasını açtığında, sweep sayfayı döndürürken yalnızca ekrandaki karoların demoları kuruluyor; diğerleri dalga bitip tarayıcı boşa çıkınca yukarıdan aşağı birer birer, ya da görünüme bir ekran yaklaştıkları anda geliyor, hiçbiri üstündeki karolardan önce değil. Önceden bütün demolar view transition'ın içinde kuruluyordu ve yeni sayfa yerleşirken dalga kare atlıyordu. Altı kat yavaşlatılmış bir telefonda vuruşla dalga arasında ekranın durduğu süre yaklaşık %60 kısaldı ve dalga artık hiç geç kare vermeden akıyor (önceden 16-20). Sayfa başka bir yoldan açıldığında bütün demolar eskisi gibi hemen kuruluyor.

### v3.0.5 — 2026-12-03

Ana sayfa: kaydırma arkasında renk sürüklemiyor.

**İyileştirildi**

- Ana sayfadaki kaydırma artık topuzunun ardında mavi bir dolgu sürüklemiyor: ray çıplak kalıyor, cam üzerinden geçtiği yazıyı büküyor. Bu, Slide to Confirm'ün `fill={false}` ayarı; başarı anı rengini yine alıyor.

### v3.0.4 — 2026-12-03

Sweep: sayfa bir dalganın ardında dönüyor.

**İyileştirildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Cam bir butonun içinde değişen yazı ya da ikon artık Action Button'daki gibi değişiyor: düz yazı harf harf, her harf bulanıklıktan ve karanlıktan çıkarak geliyor; ikon tek parça halinde yumuşak bir bulanıklıktan yükseliyor. Button ve Button Group bunu kendiliğinden yapıyor (Kaydet → Kaydedildi için senin bir şey yapman gerekmiyor); baştan beri orada olan şey için ve hareketi azalt açıkken hiçbir şey oynamıyor. Bu, `glass-layer.tsx` içindeki `GlassSwap`; cam içinde değişen kendi etiketin için dışa açık.
- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Sayfa vurulduktan sonra ekrandan geçen şey artık bir dalga: cephesi boyunca sayfayı büküyor ve bulandırıyor, önüne parçacıklar saçıyor, rengini ekranın kenarlarında bırakıyor; yeni sayfa hemen ardında canlı duruyor. Bu, Jakub Antalik'in Distortion Waves'i (libraries.dev/waves, MIT); zaman çizelgesi ve shader'ı `glass-wave-model.ts` ve `glass-wave-renderer.ts` olarak olduğu gibi kite alındı. Her `sweepPage` çağrısı onu oynatıyor (`from` hangi kenar ya da `center` olursa olsun, senin `colors` renklerinle); Action Button'ın `sweep`'i ve bu sitenin ana sayfasındaki kaydırma da öyle. Ondan önceki bükülme ve vuruş eskisi gibi. Dalganın kendi sayıları `SWEEP.wave` içine yazılır. Önceki bant yerinde duruyor; kitin paletiyle, Mono ile ya da kendi renklerinle: bir çağrıda `look: 'band'` (bütün uygulama için `SWEEP.look`, Action Button'ın `sweep`'inde de var); Sweep sayfasındaki örnek ikisini de oynatıyor. WebGL2 olmayan yerde kendiliğinden oynuyor. Bu sitenin tema düğmesi bandı koruyor. Sweep sayfasının başındaki örnek artık `sweep` verilmiş bir Action Button: dalga butonun altından açılıyor, buton da başarısı gelirken kabarıp yeşile dönüyor.

### v3.0.3 — 2026-12-03

Slide to Confirm: son kendiliğinden onaylar.

**Düzeltildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Rayın sonuna kadar götürülen topuz artık orada onaylanıyor; parmağın kalkmasını beklemiyor. Bazı cihazlarda sona varan dokunuş bırakıldığını hiç bildirmiyor, kaydırma da (bu sitenin ana sayfasındaki dahil) onaylanmadan sonda kalıyordu. `threshold` geçildikten sonra bırakmak eskisi gibi onaylar. Ray artık parmağın altında sonunun ötesine uzamıyor.

### v3.0.2 — 2026-12-03

Ana sayfa: dönüşü eskisi gibi hareket ediyor.

**İyileştirildi**

- Ana sayfadaki kaydırmanın bittiği halka yine 3.0.0'daki gibi hareket ediyor: ekranın kenarlarında daha dar ve daha çabuk giden bir renk, bant ve dalga kitteki gibi. Kitin kendi paletini koruyor.

**Düzeltildi**

- Sweep: bir kaydırmadan açılan halka artık kaydırmanın rayının şeklini renginin dışında bırakmıyor. Ray o sırada tutamağın çevresine toplanmış olduğu için halka yalnızca tutamağın altından çıkıyor.

### v3.0.1 — 2026-12-03

Ana sayfa: dönüşü kitin kendi renklerinde.

**İyileştirildi**

- Ana sayfadaki kaydırmanın bittiği halka artık sayfanın kendi dört rengiyle değil, kitin kendi paletiyle çiziliyor. Rengi ekranın kenarlarından daha içeri giriyor ve orada daha uzun kalıyor, bandı daha dar ve daha parlak, kaydırmadan yayılan dalga da daha uzun sürüyor.

### v3.0.0 — 2026-12-03

Sweep: sayfa bir renk bandının ardında dönüyor.

**Yeni**

- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Sweep bu sitenin ana sayfasındaki dönüş; artık senin: `glass-sweep.ts` içindeki `sweepPage()`. İş sürerken sayfa içe bükülür, iş bitince bir vuruşla daha da içe oturur; ekrandan bir renk bandı geçer ve sıradaki sayfa onun ardında durur. Bandın nereden geleceğini (`from`: ekranın bir kenarı ya da `center`, kontrolün altından açılan bir halka) ve renklerini (`colors`: kendi dört rengin ya da kitin paleti) sen seçersin; tek bir çağrı için ya da `SWEEP` üzerinde bütün uygulama için. Sayfa bandın geldiği yere doğru bükülür: bükülme ile ışık aynı yerden gelir. Renk verilen bant, ardında iz bırakan bir cephedir: önde soluk bir çizgi, hemen ardında en parlak renk, geldiği yere doğru koyulaşan bir iz ve içinde ışık noktaları; dört renk izin gerisinden önüne doğru okunur (koyu, canlı, açık, soluk), `SWEEP.wake = 0` ise onu paletinki gibi bir tepe yapar. Doküman sayfasında ikisi de denenebiliyor: bir kenar seç, altı renk takımından biriyle başla ya da dört rengin her birini değiştir, oynat ve çağrıyı kopyala. `pullPage()`, bir Slide to Confirm daha çekilirken sayfanın bükülmeye başlamasını sağlar. Basılan şey, dönüş bitene kadar ikinci bir basış almaz. Paket istemez, kendi CSS'ini getirir; hareketi azalt açıkken, WebGL ya da görünüm geçişi yokken hiçbir şey oynatmaz.
- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Tek bir dönüş ötekilerden farklı olabilir: `sweepPage` `tune` alır; `SWEEP` sayılarından dilediğin, yalnızca o çağrı için. Bunlardan ikisi böyle bir dönüş içindir ve varsayılan olarak kapalıdır: `soft`, eski sayfanın tepe boyunca kesilmek yerine bandın altında yenisine karışmasını sağlar; `dusk`, sayfa bükülürken onu biraz karartır. Beklerken sonuna kadar içe giren bir bükülme (`hold`, `strike`'tan küçük değilse) giderken yumuşar ve bandı da gücüne ulaştırır. Bükülme ne kadar uzağa varırsa varsın `data-sweep-above` ile işaretli şeyin altında kalır (`above`).

**İyileştirildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Action Button artık `sweep` alıyor; ekrandaki her şeyi değiştiren tek eylem için (Yayınla, Öde, Giriş yap). Eylem sürerken sayfa bandın geleceği yere doğru içe bükülür, buton da bu sırada bekleme etiketini ve döner simgesini gösterir; başarıyla birlikte ekrandan bir renk bandı geçer ve onun ardında buton yerine oturmuş, sayfa da sıradaki sayfa olmuştur. Bu, butondan çağrılan Sweep'tir: `onAction` iştir, `sweep.change` sayfayı çeviren şeydir, `from` ve `colors` Sweep'teki gibidir. Dönüşün oynayamadığı yerde buton eskisi gibi davranır. Sayfanın bükülmesi artık dışarıda bıraktığı kontrolü izliyor; böylece sayfa bükülürken etiketi uzayan bir butonun üstü hiç örtülmüyor.
- Bu sitenin ana sayfası da onunla dönüyor. Kaydırma çekilirken sayfayı tümüyle değil beşte bir oranında içe çeker; böylece bükülmenin gidecek yeri kalır. Kaydırma bitince, bittiği yerden dört sıcak renkte bir halka açılır ve geçerken rengini bir an ekranın kenarlarında bırakır. Bu, o tek çağrıya `from: 'center'`, `colors` ve kendine ait üç sayı (`edge`, `tones`, `linger`) verilmiş Sweep'tir. Stilleri de sitenin stil dosyasından kitin dosyasına taşındı.
- Bu sitenin tema düğmesi temayı bir bandın ardında çeviriyor: glimm'in "Toggle the theme" demosu (glimm.dev, MIT); Sweep onu o demonun sayılarıyla ve iki paletiyle oynatıyor, biri koyuya, biri açığa giderken. Hareketi azalt açıkken tema eskisi gibi hemen değişir.

**Düzeltildi**

- [sweepPage](https://liquidglasskit.vercel.app/tr/docs/sweep.md): Dar ve uzun bir ekranda, kenara yakın bir kontrole göre ortalanan bant bir çizgi boyunca genişlik değiştiriyordu; artık kesintisiz ilerliyor. İlk kez çizilen bir simge, içe bükülen sayfanın resminde eksik kalıyordu (Sweep'te ve bir bildirimin gelişinde); simge hazır olur olmaz resim yeniden alınıyor.

## v2.4

### v2.4.8 — 2026-12-03

Toast: sağ üstte, altta da aynı yığın.

**İyileştirildi**

- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Bildirimler artık ekranın sağ üstünden geliyor: `GlassToaster`, aksini söylemedikçe `side="top"` ve `align="end"` ile durur (önceden alt kenarın ortasındaydı; `side="bottom" align="center"` onu orada tutar).
- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Ekranın altındaki yığın artık üstteki gibi görünüyor: en yeni bildirim üstte, arkasındakiler onun altından 10 px taşıyor; önceden üstünden taşıyorlardı. Yığın yerinin üstüne oturuyor: en yeni bildirimi altındakiler yukarı kaldırıyor ve hiçbir şey kenardaki boşluğa taşmıyor. Açılınca liste de başlığının altında aşağı doğru okunuyor: önce en yenisi, altında ötekiler. Başlık, bildirimler gelip giderken listeyi izliyor ve liste temizlenirken olduğu yerde kalıyor; giden bildirim yerini koruyor, Daha az göster de yığına doğru, aşağı bakan bir oka katlanıyor.
- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Açık listenin başlığı artık arkasındaki sayfayı buzlayan bir satırın üstünde duruyor; bulanıklık, bildirimlerin ve Dialog panosunun bulanıklığı (10,25 px, `blur` ile ayarlanır): 44 px boyunda, uçları yuvarlak bir satır ve camdan başka hiçbir şey taşımıyor; ton yok, çizgi yok, bükme yok, ışık yok, gölge yok. Listenin adı, sayfanın tonunda, yazının ve rengin üstünde okunuyor.
- Başlığın üstündeki Çocukları kurtar bandı artık yalnızca ana sayfada duruyor; doküman, sürüm notları ve sponsorlar sayfası başlıkla başlıyor.

**Düzeltildi**

- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): `interpolate-size: allow-keywords` kullanan bir sayfada (bu site kullanıyor) en yeni bildirimin arkasındakiler onun boyunda ölçülüyordu: tek satırlık bir bildirim gelince arkasındaki iki satırlık bildirimler açık listede onun boyuna kesiliyor, yazıları kenara yapışıyordu; uzun bir bildirimin arkasındaki kısa bildirim de fazla uzun duruyordu. UI SDK bir bildirimi, boyunu bir an için `auto` yaparak ölçüyor; o ayarla bildirimin boyu `auto`ya doğru bir geçişe başlıyor ve okunan değer geçişin başladığı boy oluyordu. Yığın artık kendi içinde `interpolate-size: numeric-only` tutuyor; her bildirim kendi boyunda ölçülüyor.

### v2.4.7 — 2026-12-03

Ana sayfa: bandın ardında eski sayfadan bir şey kalmıyor.

**Yeni**

- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): `glass-gather.ts` içindeki yalın bükülme `leanPage` artık daha ileri gidebiliyor ve dalga da çıkarabiliyor. `lean()` 2'ye kadar değer alıyor (1, bir bildirimin sayfayı çektiği kadardır); `ripple(along, strength)` ise dalganın tepesini senin yerleştirmeni sağlıyor: noktadan ne kadar uzakta olduğunu alanın payı olarak, bir de gücünü veriyorsun. Bildirimin kendi bükülmesi olduğu gibi duruyor.

**İyileştirildi**

- Dönüşün sayıları elle yeniden ayarlandı. Kaydırma sayfayı içe çekiyor, çekişin sonuna doğru ve kaydırmanın çevresinde yumuşayarak; kaydırma bitince de sayfa artık yerinde durmuyor: beklediği bir buçuk saniye boyunca bükülmeyi sürdürüyor, doküman hazır olunca bir vuruşla daha da içe oturuyor (saniyenin altıda biri) ve bant gelirken kaydırmadan çıkan bir dalga ana sayfanın içinden geçiyor. Bant 1,7 saniyede geçerken sayfa 1,2 saniyede bırakılıyor. Bant daha geniş ve daha parlak; uçları ortasının daha gerisinden geliyor.

**Düzeltildi**

- Bant geçtikten sonra ana sayfanın yazısı dokümanın üstünde yarım saniye kadar kalabiliyor, düzelerek soluyordu. Dönüş, bandın ön kenarı ekrandan çıkınca bitiyor; sayfanın bükülmesi ise ana sayfanın bir resmi ve sayfa bırakılana kadar tutuluyordu: dokümanı ondan yalnızca dönüşün kesimi koruyordu. Sayfa, bandın geçişinden uzun sürede bırakıldığında görünüyordu; şimdi öyle bırakılıyor. Bükülme artık dönüşle birlikte bitiyor: bant geçtiğinde, dönüşü erken bitiren bir basışta, kaydırmada ya da tuşta ve doküman geç geldiğinde.

### v2.4.6 — 2026-12-03

Slide to Confirm: etiket ışıldıyor.

**İyileştirildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Kaydırmanın etiketi artık soluk duruyor ve üzerinden iki saniyede bir soldan sağa bir ışık bandı geçiyor (motion-primitives'in Text Shimmer'ı, varsayılan değerleriyle: açık sayfada açık griden siyaha, koyu sayfada griden beyaza). Etiket dururken de, topuz sürüklenirken de ışıldıyor: berrak cam, üstünden geçtiği etiketle birlikte bandı da büküyor; topuzun arkasında dolgu ikisini de örtüyor ve etiket orada eskisi gibi dolgunun üstünde yazıyor. Ray topuzun çevresine çekilince ışıltı duruyor; hata yazısında, devre dışı kaydırmada, kaydırma görünür değilken ve hareketi azalt açıkken çalışmıyor (etiket o zaman eskisi gibi düz). Referans, yazıya kırpılmış bir geçişi kaydırıyor; tarayıcı bunu her karede yeniden boyuyor. Burada aydınlık etiket, bant biçiminde bir maskenin altında duruyor ve ikisi birbirine karşı hareket ediyor; yalnızca iki transform canlanıyor, tarayıcı bunu hiçbir şeyi yeniden boyamadan yürütebiliyor. Camın ray resmi maskeyi göremediği için bant o resme elle çiziliyor; cam etiketin üstünde berrak tutulduğu sürece resim her karede yeniden alınıyor. Yeni bağımlılık yok. `shimmer={false}` etiketi düz bırakır.

### v2.4.5 — 2026-12-03

Toast: bildirim telefonda sayfayı artık genişletmiyor.

**Düzeltildi**

- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): iPhone'da bir bildirim, durduğu sürece sayfayı ekrandan geniş yapıyordu: bildirim olması gerekenden geniş çıkıyor, sayfanın içe büküldüğü resim de altındaki sayfadan birkaç piksel kayık duruyordu. Bildirimin camı, yana doğru büyüyen camlar gibi tuvalinin genişliğini 128 px'lik adımlarda tutuyordu ve yedekte kalan sütunlar ekranın sağ kenarını aşıyordu (375 px genişliğindeki bir ekranda 17 px). iOS bunu, görüntü alanına sabitlenmiş bir şeyden gelse bile sayfanın genişliğine sayıyor. Bildirimin genişliği değişmiyor; tuvali artık ondan 8 px ötede bitiyor (GlassLayer'ın `slack` değeri böyle camlar için `fixedWidth` alıyor), çizilecek alan da o kadar küçüldü. Yığın artık kendi yerleşimi de (`contain: layout`): boyundan biraz büyük konan ya da yana kaydırılıp atılan bir bildirim de sayfanın genişliğine katılmıyor.

### v2.4.4 — 2026-12-03

Toast: bildirim durduğu yerde gidiyor.

**İyileştirildi**

- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Kapatılan bildirim artık solarken küçülmüyor. Çarpısına basılan bir bildirimin yaptığı gibi durduğu yerde gidiyor: saniyenin yedide biri içinde yazısı bulanıklaşarak kayboluyor (10 px; daha ilk karede bunun beşte biri), cam da boyunun %103'üne büyürken soluyor; cam daha gitmeden sayfa arkasında net görünüyor. Köşedeki çarpı o ilk karede kayboluyor. Her bildirim böyle gidiyor: köşesinden ya da butonlarından biriyle kapatılan, kendiliğinden giden, listeyle birlikte temizlenen; kaydırılan da yana giderken aynı biçimde. Hareketi azalt açıksa yalnızca soluyor.

### v2.4.3 — 2026-12-02

Ana sayfa: kaydırma çekilirken sayfa bükülmeye başlıyor.

**İyileştirildi**

- Ana sayfa artık bükülmek için kaydırmanın sona varmasını beklemiyor. Topuz çekildikçe sayfa kaydırmaya doğru toplanıyor, topuz ilerledikçe daha çok; erken bırakılırsa topuzla birlikte geri dönüyor. Rayın sonunda dönüş, bükülmeyi kaydırmanın bıraktığı yerden devralıyor. Bir çekiş için sayfanın tek resmi alınıyor, topuz ilk kıpırdadığında. Kaydırma artık o resmin dışında: hiç görünmeden sürekli dönen döner simgesi, sayfa dokümanı beklerken resmi 120 ms'de bir yeniden aldırıyordu.

### v2.4.2 — 2026-12-02

Sponsorlar: bir sayfa ve dokümanda onlara ayrılan yer.

**Yeni**

- Liquid Glass artık GitHub Sponsors üzerinden desteklenebiliyor ve site bir sponsorun nerede durduğunu söylüyor. Yeni Sponsorlar sayfası üç kademeyi (Platin, Altın, Gümüş), her birinin ne aldığını ve kimde olduğunu listeliyor; her doküman sayfasının yanında geniş ekranlarda bir sponsor paneli duruyor, sayfa da sponsorların logoları ve kiti kimin yaptığını söyleyen bir satırla bitiyor. Depoda bir Sponsor düğmesi (`.github/FUNDING.yml`) ve README'de bir Sponsors bölümü var.

### v2.4.1 — 2026-12-02

Ana sayfa: kaydırma, sayfayı bir bandın arkasında çeviriyor.

**Yeni**

- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Toast ile gelen sayfa efekti `glass-gather.ts`'e ikinci bir giriş eklendi. `leanPage(point)` yalnızca toplanmadır, ardından dalga gelmez; çağıranın söylediği kadar süre ve söylediği kadar içeride tutulur (`lean(0…1)`, `still()`, `end()`): kendisinden istenen bir şeyi bekleyen sayfa için. Hem o hem `gatherPage`, `keep` alır: sayfa etrafında toplanırken olduğu gibi, canlı bırakılan bir eleman; yani basılan şey, cam olduğunda (cam, sayfanın hiçbir resminde yoktur).

**İyileştirildi**

- Ana sayfadaki kaydırmayı sona götürmek artık sayfayı değiştirmek yerine çeviriyor. Doküman yüklenirken sayfa kaydırmaya doğru toplanıyor; sonra ekranın üstünden bir renk bandı iniyor ve doküman onun arkasında duruyor, ana sayfa hâlâ bandın önünde. Değişim bir görünüm geçişi (View Transitions API): iki sayfa da tarayıcının kendi resmi, eskisi bandın önünde kalan kısma kesiliyor ve bandın ön kenarı ekrandan çıkar çıkmaz doküman basışları alıyor. Bir basış, bir kaydırma ya da bir tuş geçişi hemen bitiriyor. Hareket glimm'in (glimm.dev, MIT), kendi sayılarıyla; bandın altındaki dalgası alınmadı, çünkü tarayıcının tuttuğu bir resim bükülemez. Azaltılmış harekette, WebGL yokken ya da görünüm geçişi olmayan bir tarayıcıda sayfa eskisi gibi dönüyor.

### v2.4.0 — 2026-12-02

Toast.

**Yeni**

- [GlassToaster](https://liquidglasskit.vercel.app/tr/docs/toast.md): Toast: sayfaya gelen haber. Bildirimin duracağı yerin etrafındaki sayfa saniyenin üçte biri boyunca ona doğru içe bükülür, bildirim oradan Dialog'un panosunun yükseldiği yayla çıkar ve sayfa kendini bırakırken dışarı bir dalga yayılır. Bildirimler en yenisinin arkasında yığılır; yığına basınca, bir bildirim merkezindeki gibi iki cam butonlu bir başlığın altında listeye açılır: Daha az göster ve Temizle'ye açılan bir çarpı. Cam parmağı izlerken kaydırılarak gönderilirler; türlerinin ikonunu, bir eylemi ve köşede bir kapatma düğmesini taşır. Bükülme glimm'in sayfa efektinden taşındı ve sayfanın bir resmini hareket ettirir; yani WebGL2 olan her yerde çalışır. `gather={false}` sayfayı yerinde bırakır. Kuyruk, zamanlayıcılar, kaydırma, klavye ve duyurular UI SDK'dan gelir.

## v2.3

### v2.3.8 — 2026-12-02

Select, Dropdown Menu, Popover ve Menu: sayfa kayarken sayfanın resmi çekilmiyor.

**Düzeltildi**

- Açılan bir kontrolün camı (Select, Dropdown Menu, Popover, Menu, Button Group'un menüsü) sayfa kayarken artık sayfanın resmini yeniden çekmiyor. 2.3.3 bunu söylüyordu, ama bu cam kaydırma sürdükçe arkasındakinin resmini her 120 ms'de bir yeniden çekiyordu; oysa sayfayla birlikte gidiyor ve arkasında hiçbir şey değişmiyor. Artık kaydırma boyunca hiç çekmiyor, kaydırma bitince bir tane çekiyor; sayfadaki öbür camlarla aynı sırada, teker teker. Sayfanın başka bir yerinde kendi içinde kayan bir kutu için değişen bir şey yok.

### v2.3.7 — 2026-12-02

Bütün bir ekran kurmak üzerine bir sayfa, örneklerde Hugeicons ve her şeyi getiren bir kurulum.

**Yeni**

- [Ekran kurmak](https://liquidglasskit.vercel.app/tr/docs/layout.md): Hiçbir bileşen sayfasının anlatmadığı durum için yeni bir sayfa, Ekran kurmak: bir editörde ya da bir panoda aynı anda pek çok kontrol. Camın nereye konduğunu (panellere değil, kontrollere), her satıra tek boy verilmesini (40 ya da 48 px ve onu veren `size`), araç çubuğu eylemlerinde ikon kullanmayı, tek bir boşluk ölçeğini (ve cam butonların neden 8 px ayrı durduğunu) söylüyor; Select, Dropdown Menu, Menu, Popover ve Dialog'u birer satırda ayırıyor. İyi ve kötü kurulmuş birer araç çubuğu gösteriyor ve bitirmeden önce bakılacak bir listeyle bitiyor: her satırda bir hata ve düzeltmesi. Skill sayfayı kaynak olarak taşıyor, `llms.txt` ona yönlendiriyor; bütün bir arayüz istenen asistan önce onu okuyor.

**İyileştirildi**

- Örnekler ve site artık lucide-react yerine Hugeicons kullanıyor: ikon `<HugeiconsIcon icon={PlayIcon} />` diye yazılıyor, `@hugeicons/react` ve `@hugeicons/core-free-icons` paketlerinden. Kitin kendisi hâlâ ikon getirmiyor ve satır içi her SVG'yi alıyor; bir örneği kopyalarsan artık bu iki paketi ister.

**Düzeltildi**

- [Kurulum](https://liquidglasskit.vercel.app/tr/docs/installation.md): Her şeyi kuran komut (`/r/liquid-glass.json`) artık gerçekten her şeyi kuruyor: kaydırıcıyı, anahtarı ve onay kutusunu, bir de kendi dosyasından içe aktarılan bileşenleri (Select, Dropdown Menu, Popover, Menu, Search, Dialog, Accordion) dışarıda bırakıyordu. Öğe artık bileşen listesinden kuruluyor; yeni gelen kendiliğinden katılıyor.

### v2.3.6 — 2026-12-02

Tabs: etiketin rengi merceğin biçimine kesiliyor.

**İyileştirildi**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): Etiketin rengi artık zamanla değil, merceğin kenarında değişiyor. Mercek bir etiketin neresini örtüyorsa orası, cam berrakken de, seçili renkte; geri kalanı kendi renginde okunuyor: merceğin yarısına geldiği etiket, camın kenarından bölünmüş iki renkte. Önceden merceğin ayrıldığı etiket 0,2 saniyede soluyor, berrak merceğin altındaki etiketler seçili olmayan renklerinde kalıyordu. GlassLens'i kendi işaretlemende kullanırken de aynısı geçerli; yeter ki seçili renk zeminde en az etiketin kendi rengi kadar okunsun. Koyu zemindeki beyaz hapın koyu etiketi, berrak camın altında eskisi gibi kendi renginde kalıyor.

### v2.3.5 — 2026-12-01

Card: açık camda çizgi yok, koyu camda beyaz bir kenar.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Card'ın kenarı yeniden ayarlandı. Açık camda çizgi kalktı: %8'lik, 0.5 px siyah çizgi artık yok, kartı sayfadan yalnız gölgesi ayırıyor. Koyu camdaki çizgi belirginleşti: %8 ve 0.5 px yerine %45 beyaz ve yaklaşık 1 px; en dış kenarında da silik, koyu bir dış çizgi var. Ton, buz ve gölge olduğu gibi. `optics.borderAlpha` kendi çizgini kurar, ikisinde de.

### v2.3.4 — 2026-12-01

Accordion: karta açılan haplar.

**İyileştirildi**

- [GlassAccordion](https://liquidglasskit.vercel.app/tr/docs/accordion.md): Accordion artık her biri bir karta genişleyen cam haplardan bir liste: hap 0,45 saniyede eni ve boyuyla büyür, diğerleri yer açar, etiketi çekilir ve içerik yükselerek gelir. `GlassAccordionPrevious` ve `GlassAccordionNext` kartı kapatmadan karttan karta geçer, `GlassAccordionClose` ya da Escape kartı hapına geri verir, odak da kartı izler. Öğeler artık `GlassAccordionList` içine girer. Hareket ve davranış Chánh Đại'nin Apple Accordion'ından (MIT) alındı; UI SDK'nın accordion'u ve kitin motoru üzerinde.
- [GlassAccordion](https://liquidglasskit.vercel.app/tr/docs/accordion.md): Ayrılan karolardan blok hâlâ burada: `variant="tiles"`. Başka hiçbir şeyi değişmedi: elindeki accordion'u olduğu gibi tutmak için bu prop'u ekle.

### v2.3.3 — 2026-12-01

Accordion telefonda akıcı çalışıyor.

**İyileştirildi**

- Kendi ışığı olmayan cam (Card, Dialog'un camı, Accordion'un karoları) hiç göstermediği bir yansıma için artık çevresinin resmini çekmiyor. Her ölçüldüğünde bir tane çekiyordu: sayfa boşuna dolaşılıyordu.
- Sayfayı kaydırmak artık üzerindeki camlara sayfanın resmini baştan çektirmiyor. Berrak cam (Button, Dialog, Select, Dropdown Menu, Popover, Menu, Search, Button Group) sayfa kaydığı sürece her 120 ms'de arkasındakinin yeni bir resmini çekiyordu; oysa sayfayla birlikte gidiyor ve arkasında hiçbir şey değişmiyor. Artık sayfa kayarken hiç çekmiyor, kaydırma bitince bir kez çekiyor, camlar sırayla; sayfanın başka bir yerinde kayan bir kutu (bir kod bloğu) ise düğmenin camını hiç ilgilendirmiyor.
- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Bir host'un boyutuna kendi yayını yazanlar için: GlassLayer'ın `slack` değeri `{ x, y }` de alıyor, yalnızca tek yönde giden cam için o yönde pay; motorda da `drive(step)` var: yayını her karenin başında adımlıyor, cam da host'unun o karedeki haliyle çiziliyor.

**Düzeltildi**

- [GlassAccordion](https://liquidglasskit.vercel.app/tr/docs/accordion.md): Accordion artık orta sınıf bir telefonda takılmıyor. Her dokunuşta bütün karolar arkalarındaki sayfanın resmini aynı anda baştan çekiyordu, durduktan sonra bunu birkaç kez daha yapıyorlardı, cevabı daha çok satıra sarılan karo da resminin dışına yolun ortasında çıkıp bir tane daha çekiyordu. Artık karolar hareket ederken hiç resim çekilmiyor: karo elindeki resimden okuyor; resimdeki pay yalnızca üstte ve altta, öncekinin iki katı; yakındaki yapışkan bir başlık artık sayfa kaymış sayılmıyor; bütün karolar durunca da yeni resimlerini sırayla, tek tek çekiyorlar. Karonun tuvali her karede değil, adım adım büyüyor; accordion'un yanından kaydırıp geçmek de hiçbir şey çizdirmiyor. Telefon boyutunda bir sayfada, işlemci altı kat yavaşlatılmışken dört aç-kapa 84 sayfa resminden 16'ya (hepsi hareket bittikten sonra), 34 ms'den geç gelen kare sayısı da 11'den 1'e indi. Hareket ve görünüm değişmedi.
- [GlassAccordion](https://liquidglasskit.vercel.app/tr/docs/accordion.md): Karonun camı, karonun değiştiği karede çiziliyor. Yaylar kendi döngülerinde, cam çizildikten sonra çalışıyordu; cam da bir önceki karenin yüksekliğini ve köşelerini gösteriyordu: bir an için açılan karosundan kısa, kapanan karosundan uzun kalıyordu. Artık motorun karesinde, o çizmeden önce çalışıyorlar.

### v2.3.2 — 2026-12-01

Tabs: cam bastığın yerde açılıyor.

**İyileştirildi**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): Başka bir seçeneğe basılı tuttuğunda cam orada, imlecin altında beliriyor: bastığın noktadan, baştan berrak olarak büyüyor; seçili vurgu da o sırada soluyor. Bırakınca yeni seçim olarak oturuyor; önce sürüklersen imleci izliyor. Yarıda kesilen basışta cam büyüdüğü noktaya geri çekiliyor ve vurgu geri geliyor. Önceden cam, basılan yerden uzakta, seçili seçeneğin üstünde açılıyordu. Hızlı tıklamada mercek yine yolculuk ediyor; GlassLens aynısını kendi seçeneklerinde de yapıyor, alt alta dizilmiş olsalar bile.

### v2.3.1 — 2026-12-01

Accordion takılmadan açılıyor.

**İyileştirildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): GlassLayer `slack` ve `except` alıyor. `slack` (px), duran bir sayfanın üstünde taşıdığın ya da boyutunu değiştirdiğin cam için: sayfanın resmi o kadar geniş çekiliyor ve cam içinde kaldığı sürece ondan okuyor. `except`, camın büktüğü şeyin dışında bırakılan öğelerin CSS seçicisi; yanında hareket eden camlar için.

**Düzeltildi**

- [GlassAccordion](https://liquidglasskit.vercel.app/tr/docs/accordion.md): Accordion artık açılıp kapanırken takılmıyor. Her karo, yayın her karesinde arkasındaki bütün sayfanın resmini baştan çekiyordu; dört karo birden. Artık karo o resmi bir kez, kendinden biraz geniş çekiyor ve hareket ederken ondan okuyor; yenisini yalnızca durduğunda ya da resmin dışına çıktığında çekiyor. Hareket ve görünüm değişmedi.

### v2.3.0 — 2026-12-01

Accordion.

**Yeni**

- [GlassAccordion](https://liquidglasskit.vercel.app/tr/docs/accordion.md): Accordion: biri açılsın diye ayrılan cam karolardan bir blok. Karo komşularından 10 px uzaklaşır, köşeleri ve ona bakan köşeler yuvarlanır; boyu kendini biraz aşan bir yayla açılır, kapanırken o kadar altına çöker, cevap da bulanıktan netleşir. Karolar Dialog'un panosunun camını taşır. Tek ya da birkaç öğe açık olabilir; `bounce={false}` yalnızca oturan bir boy içindir, `hiddenUntilFound` ile sayfada bul bir cevabı açabilir. Açık öğeler, klavye, başlıklar ve ARIA UI SDK'dan gelir.

**İyileştirildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Button sayfasındaki örnek `tint` değerini beş adımda gösteriyor: 0, 0.25, 0.5, 0.75 ve 1; her biri kendi düz renkli diskinin üstünde. Eskiden yalnızca iki ucu gösteriyordu.
- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Köşeleri farklı olan bir cam artık her birini ayrı tutuyor. Cam dört köşe için de sol üst köşeyi alıyordu; artık bir Card üzerindeki `rounded-t-3xl` ya da köşe köşe verilen herhangi bir yarıçap yazıldığı gibi çiziliyor.
- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Card'ın camı açık sayfada daha beyaz: tonu %60 yerine %85 örtüyor; böylece kartın üstündeki, arkasındaki her rengin üstünde okunuyor. Koyu kart %62 grisini koruyor; verdiğin `tint` yine ikisine de uygulanıyor.

**Düzeltildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Berrak camın `tint`'i, cam bir resmin üstünde dururken de onu kenarına kadar örtüyor. Bir fotoğrafın ya da renkli bir bloğun üstünde kenar, camın altındakini komşu sanıp tint'in üstüne yansıtıyordu; yalnızca orta tint'li görünüyordu. Kenar artık camın üstünde durduğu şeyden farklı olanı yansıtıyor: yanındaki komşu eskisi gibi görünür, düz bir sayfadaki cam değişmedi.

## v2.2

### v2.2.2 — 2026-12-01

Button Group bir araç çubuğu oldu, Dialog da soru sorabiliyor.

**İyileştirildi**

- [GlassButtonGroup](https://liquidglasskit.vercel.app/tr/docs/button-group.md): Button Group artık UI SDK üstünde bir araç çubuğu. Tab onda bir kez durur: en son odaklanan öğede. Ok tuşları öğeler arasında gezer (dikey grupta yukarı ve aşağı), Home ve End uçlara gider. İç içe gruplar bu tek Tab durağını paylaşır. Devre dışı bir öğe ok tuşlarıyla erişilebilir kalır ve basılınca bir şey yapmaz; gruptaki `disabled` aynısını hepsi için yapar, `loop={false}` ok tuşlarının başa dönmesini durdurur. Cam değişmedi. Button Group artık `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar: kurulum komutu onları ekler.
- [GlassDialog](https://liquidglasskit.vercel.app/tr/docs/dialog.md): Dialog artık bir uyarı dialog'u olabiliyor. `GlassDialog` üzerindeki `alert`, yanıtlanması gereken bir soru içindir: dışarı basmak onu kapatmaz, odak ilk Close parçasında başlar ve ekran okuyucular bir `alertdialog` duyar. `createConfirm()` soruyu koddan sorar, `if (await ask()) remove()`; bir Close parçasındaki `variant="destructive"` de silen yanıtı kırmızıya boyar. Pano ve camı aynı.

**Düzeltildi**

- [GlassButtonGroup](https://liquidglasskit.vercel.app/tr/docs/button-group.md): Yatay grubun ayracı yeniden çiziliyor. Boyu, kendi yüksekliği olmayan bir satırın payıydı ve sıfıra iniyordu; artık her boyutta bir öğenin yarısı kadar.

### v2.2.1 — 2026-11-30

Card için yeni bir cam, sayfanın üstüne açılan her şey için bir başkası.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Card'ın varsayılan camı yenilendi; labda Glisse'in camının (MIT) yanında ayarlandı. Ton daha hafif: açık sayfada %60 beyaz, koyu sayfada %62 koyu gri (rgb(40 40 40)); eskiden %70 beyaz ve siyahtı. Buz 5 yerine 3 px, arkadan görünen 1.5 kat daha canlı, kenardaki büküm de kartın yarısına kadar uzanmak yerine kenarın yanında kalıyor. 1.3 px beyaz çizginin yerini %8'lik, 0.5 px bir çizgi aldı; açık camda siyah, koyu camda beyaz. `tint` ve `blur` hâlâ kendi değerini kurar; verdiğin `tint` iki temaya da uygulanır.
- [GlassDialog](https://liquidglasskit.vercel.app/tr/docs/dialog.md): Sayfanın üstüne açılan her şey artık tek bir cam taşıyor; yazı dolu bir sayfanın üstünde ayarlandı: Dialog'un panosu, Select'in listesi, Dropdown Menu, Popover ve alt menüleriyle Menu. 5 yerine 10 px buz arkadaki satırları geride bırakır, yüzeydeki yazı okunur; keskin sayfanın %11'i yine de içinden görünür. Ton %60; açık sayfada beyaz, koyu sayfada siyah. Arkadan görünen 1.5 kat daha canlı, büküm de kenarın hemen yanında kalır. Kenardaki çizgi 0.3 px: açık camda %8 siyah, koyu camda %79 beyaz. Bu yüzeyleri açan kontroller Button'ın camını korur; `GlassDialogContent` üzerindeki `tint`, `blur` ve `optics` hâlâ kendi değerini kurar.
- [GlassSearch](https://liquidglasskit.vercel.app/tr/docs/search.md): Search'ün kenarı artık bir butonunki gibi: kenarın hemen içine, kenar ışığının altına çizdiği soluk beyaz çizgi kalktı; kenarındaki ışık bir Button'daki kadar ince. En dış kenardaki koyu ince çizgi duruyor.
- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): `GlassOptics`'e üçüncü bir büküm geldi, `bendMode: 'bezel'`: ışığın yuvarlak bir pahtan geçerken büküldüğü gibi kenardan dümdüz içeri, Glisse'in kendi formülüyle (github.com/0kzh/glisse, MIT). O zaman `bendDepth` pahın genişliğinin camın yarısına oranı, `refraction` ne kadar büküldüğüdür; `zoom` ve `rimShine` da onunla gelir. Camın yarısı kadar geniş bir pah bir mercek yapar. Hiçbir bileşen onu varsayılan olarak kullanmaz. `optics.dark.tintColor` koyu cama kendi ton rengini verir.

### v2.2.0 — 2026-11-30

Dialog.

**Yeni**

- [GlassDialog](https://liquidglasskit.vercel.app/tr/docs/dialog.md): Dialog: bütün sayfanın üstüne yükselen bir cam pano. Sayfa kararıp bekler; pano ekranın ortasında Card'ın buzlu camıyla yükselir, boyunu biraz aşıp yerine oturur ve geldiğinden hızlı geri çekilir. Başlık, açıklama, alt satır ve Close parçalarıyla, geçerli olduklarında onu kapatan formlarla (`method="dialog"`), onu bir çerçevenin içinde tutan `inline` ile ve bir menü öğesinden ya da koddan açmak için bir controller ile gelir. Etkisiz sayfa, odak tuzağı, Escape, dışarı basma ve ARIA UI SDK'dan gelir.

## v2.1

### v2.1.2 — 2026-11-28

Search: alan, sonuçları kapalıyken bunu söylüyor.

**Düzeltildi**

- [GlassSearch](https://liquidglasskit.vercel.app/tr/docs/search.md): Alan, ekran okuyuculara sonuçlarının her zaman açık olduğunu söylüyordu (`aria-expanded="true"`); boşken de, Escape alanı boşalttıktan sonra da. Artık camı izliyor: sonuçlar görünürken `true`, alan üzerlerine kapanınca `false`.

### v2.1.1 — 2026-11-28

Search: bulunacak başka şeylerle bir örnek.

**İyileştirildi**

- [GlassSearch](https://liquidglasskit.vercel.app/tr/docs/search.md): Örnek başka bir içerikte arıyor: kişiler sahabeler (Bilal ibn Rabah, Muadh ibn Jabal, Musab ibn Umayr, Umar ibn al-Khattab), uygulamalar Calendar, Maps ve Notes'un yanında Quran, Prayer times ve Qibla; dosyalar ve eylemler de onlara uyuyor.

### v2.1.0 — 2026-11-28

Search: birkaç katmanda arayan tek alan.

**Yeni**

- [GlassSearch](https://liquidglasskit.vercel.app/tr/docs/search.md): Search (`GlassSearch`): aynı anda birkaç katmanda arayan arama alanı. Odak ya da imleç altında boş kalınca ucunu geri çeker ve katmanlarını büyüyen, yayılan ve birbirinden kopan bir damla dizisi olarak salar; yazınca damlalar geri erir, en iyi eşleşme yazıyı tamamlar ve alan aşağı doğru sonuçlarına büyür, cevap veren katmanlar da çip olarak dizilir. Bir katman sonradan cevap verebilir (`search`); sonuçları geldiklerinde listeye katılır. Davranış UI SDK'nın Command'ından gelir.

**İyileştirildi**

- `GlassLayer` bir sıra damla çizer: birden fazla `data-glass-drop` çocuğu varsa gövdenin ucundan zincir hâlinde ayrılır, her biri kendi öğesinin durduğu yere gider (en fazla dört); her öğeye damlasının nerede olduğunu da söyler (`--glass-drop-x`, `--glass-drop-size`, `--glass-drop-out`), böylece içeriği camla birlikte gider. `restHeight`, büyüyen camı durduğu hâlin yüksekliğindeymiş gibi gölgelendirir; kenarı, bükmesi ve gölgesi aynı boyda kalır. `optics.outlineAlpha` (`outlineColor` ve `outlineWidth` ile) berrak camın en dış kenarına, kenar çizgisinin dışına ince bir çizgi çizer.

## v2.0

### v2.0.9 — 2026-11-28

Daha kısa bir ana sayfa: camı kaydır, doküman açılsın.

**İyileştirildi**

- Ana sayfada artık tek bir cam var: hero'daki Slide to Confirm sayfanın çağrısı, kaydırınca doküman açılıyor. Bileşenler altında bir isim satırı, her biri kendi sayfasına gidiyor; canlı kutular doküman girişine taşındı.

### v2.0.8 — 2026-11-28

Site haritası sayfaları, yalnızca sayfaları listeliyor.

**Düzeltildi**

- Site haritası sürüm notlarının çapalarını ve filtrelerini, bir de Markdown dosyalarını listeliyordu; arama motorları bunları aynı sayfanın kopyası olarak okuyordu. Artık her sayfa için tek adres var.

### v2.0.7 — 2026-11-28

Her sayfa kendi adresinde açılıyor, yolda yönlendirme yok.

**Düzeltildi**

- /docs/button gibi bir sayfa açılmadan önce tarayıcıyı /docs/button/ adresine gönderiyordu. Artık olduğu yerde açılıyor; eski bir onemorethink.dev bağlantısı iki adım yerine tek adımda varıyor.
- Var olmayan bir adres ana sayfayı gösteriyordu. Artık "Sayfa bulunamadı" sayfasını gösteriyor.

### v2.0.6 — 2026-11-28

Arama motorları siteyi yeni adresinde buluyor.

**İyileştirildi**

- Her sayfa paylaşıldığında hangi adreste durduğunu söylüyor; ana sayfa da arama motorlarına sitenin adını, anlattığı kodu ve yayıncısını bildiriyor.

### v2.0.5 — 2026-11-27

Site liquidglass.onemorethink.dev adresine taşındı.

**İyileştirildi**

- Dokümanlar, kurulum komutları, registry ve llms dosyaları artık liquidglass.onemorethink.dev adresini kullanıyor. Dokümanların, registry'nin ve llms dosyalarının eski onemorethink.dev adresleri buradaki aynı sayfaya yönleniyor; onemorethink.dev'in kendisi artık OneMoreThink sayfası.
- Başlıkta ad artık yazıyla duruyor: "Liquid" ince, "Glass" kalın. Çizilmiş logo altbilgide kalıyor.

**Kaldırıldı**

- Marka sayfası kaldırıldı; adresi ana sayfaya yönleniyor.

### v2.0.4 — 2026-11-25

Card: arkasındaki sıralar kenardan kenara uzanıyor.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Card örneğinde renk sıraları sahnenin bir yanından öbür yanına, yanlarda boşluk olmadan uzanıyor ve iki uçta kademeli bulanıklık yerine bir SVG maskeyle beliriyor.

### v2.0.3 — 2026-11-25

Card: her karede boyanan, yüklenen ve kopyalanan çok daha az.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Card, camının altında atmadığı bir gölge için yer tutuyordu (gölgesi CSS): tuvalinin yarıya yakını boştu ve yine de her karede boyanıyor, yükleniyor, gölgelendiriliyor ve kopyalanıyordu. Gölge atmayan cam artık gölge için yer tutmuyor. Giden satırların hepsi boştu.
- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Baştan sona buzlu cam, sayfayı hiçbir zaman tam boyutta okumaz: her okuma birkaç mip seviyesi yukarıdandır. Sayfa artık baştan o kadar küçük boyanıyor (piksellerin dörtte biri ya da on altıda biri); boyanacak, yüklenecek ve mipmap'i kurulacak o kadar az şey kalıyor. Bu en çok telefonda fark eder. Çift yoğunluklu ekranda 176 px'lik canlı bir kart her karede sayfanın 256.000 pikselini GPU'ya yolluyordu, şimdi 11.000. Tam resimle karşılaştırıldığında cam 255 üzerinden en çok 3 seviye farklı.

### v2.0.2 — 2026-11-25

Motor daha az iş yapıyor: boştayken hiç, çizerken GPU'ya çok daha az.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Card'ın buzlanması, camın her pikseli için sayfadan 32 okuma demek; GPU'nun onun için yaptığı işin çoğu bu. Büyük buzlu camda (tuvali yaklaşık 0,3 megapiksel ve üstü, yani çoğunlukla yüksek yoğunluklu ekranlarda) buzlanma artık önce yarı ya da üçte bir boyutunda bir resme hesaplanıyor ve cam onu okuyor; kenar boyunca yine tam hesaplanıyor. Tek bir GPU'da ölçüldüğünde bu, 0,36 megapiksellik kartta yaklaşık beşte bir, 1,9 megapiksellik kartta dörtte üç daha az GPU süresi. İki resim arasındaki fark 255 üzerinden en çok 5 seviye; daha küçük kartlar eskisiyle birebir aynı çiziliyor.
- Motor, tuvaldekinin aynısı çıkacak bir kare için GPU'dan hiçbir şey istemiyor, yalnızca değişen uniform'ları gönderiyor ve sayfanın yeni resmini her seferinde yeni bir doku ayırtmak yerine elindeki dokuya yazıyor. Bu resimlerin boyandığı tuvaller boyuta göre saklanıyor; artık sırayla her cam için yeniden boyutlanmıyor.
- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Açılan bir yüzeyin kontrolü, sayfa altından kayarken sayfanın resmini bir Button gibi koruyor; kaydırmanın her karesinde sayfayı yeniden boyamıyor. Herhangi bir cam için sayfa okunurken camın dışında kalanlar da artık daha erken eleniyor.

**Düzeltildi**

- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): Kapalı duran bir Menu ya da Popover, sayfada olduğu sürece her karede motordan yeni bir kare istiyordu: döngü hiç durmuyor, hiçbir şey kıpırdamazken tarayıcı her seferinde baştan sona bir kare işliyordu. Artık yerine oturduğunu bir kez söylüyor ve sayfa yeniden duruyor.
- [GlassBadge](https://liquidglasskit.vercel.app/tr/docs/badge.md): Camı çizildikten sonra Badge düz CSS görünümünü gizler, ama o görünümdeki kayan yazı görünmeden çalışmaya devam ediyordu. Ana iş parçacığında çalıştığı için, sayfadaki başka herhangi bir şeyin her karesinde tarayıcı sayfanın bütün katmanlarını yeniden hesaplıyordu: Badge olan her sayfada kare başına birkaç milisaniye. Gizlenen kayan yazı artık duruyor; WebGL2 yoksa eskisi gibi çalışıyor.
- [RangeSlider](https://liquidglasskit.vercel.app/tr/docs/slider.md): Slider, Switch ve Checkbox tek bir WebGL tuvalini paylaşır; bu tuval her kontrol çizilmeden önce onun boyutuna getiriliyordu: ekranda farklı boyutlarda kontroller varken her kontrol her karede yeni bir çizim arabelleği alıyordu, böyle bir sayfadaki açık ara en pahalı çağrı buydu. Tuval artık yalnızca büyüyor ve her kontrol onun bir köşesine çiziliyor.
- Site, README ve giriş sayfası bütün bileşenleri tek bir WebGL2 gölgelendiricisinin çizdiğini söylüyordu. Slider, Switch ve Checkbox ise three.js üzerine kurulu kendi çizicisiyle çiziliyor; cümle artık "WebGL2 ile çizilen React bileşenleri" ve giriş sayfası o çizicinin hangi bileşenleri çizdiğini söylüyor.

### v2.0.1 — 2026-11-25

Button: bütün prop'ların yan yana durduğu bir örnek.

**İyileştirildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Örnekler bölümü tek bir örnekle bu sayfaya geri geldi, "Bütün prop'lar yan yana": her prop için bir satır (`material`, `tint`, `size`, `icon`, `pull`), farklı renklerde berrak ve renkli butonlar yan yana, birini çekince birbirine kaynaşacak kadar yakın.

### v2.0.0 — 2026-11-24

Butonlar birbirine yaklaşınca kaynaşıyor.

**İyileştirildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Kohezyon: birbirine yaklaşan iki buton, iki damla sıvı gibi tek gövdede kaynaşıyor (Liquid Glass Studio'daki kaynaşma, MIT). Erime girince birbirine bakan kenarlar dışa doğru uzanıyor, daha da yaklaşınca aralarında bir köprü oluşuyor, ayrılırken köprü incelip kopuyor. Onları neyin yaklaştırdığı fark etmiyor: çekiş, şişme ya da yerleşim. Her cam kendi tuvalini koruyor ve köprünün kendi yarısını çiziyor; köprü boyunca ikisi kenar eğimini, bükülmeyi, rengi ve gölgeyi paylaşıyor, bu yüzden buluştukları çizgi görünmüyor. Birleşince birini basılı tut, basışın ışığının bir kısmı ötekine de akar (varsayılan olarak azı; `COHESION` içinde `light`). Görmek için "Basılı tutup çek" örneğindeki yuvarlak butonu geniş olana doğru çek. Motor bunu her buton için yapıyor (`engine.ts` içinde `COHESION`); kart, menü ya da mercek asla kaynaşmıyor.

**Düzeltildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Şeffaf camın kenarı, çevresinin arada bir çekilen bir resmini yansıtır. Bu resim, bir komşu hâlâ basışın ışığıyla yanarken (ya da şişmişken) çekilirse, o ışık söndükten sonra da kenarda kalabiliyordu; imleç camın üzerine geri gelene kadar. Sayfada bir şey hareket ederken ya da yanarken cam artık elindeki resmi koruyor ve her şey durunca hemen yenisini çekiyor.

## v1.7

### v1.7.4 — 2026-11-24

Safari'de Menu açılırken mor çizgi yok.

**Düzeltildi**

- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): Menu: iPhone'da Safari'de liste netleşirken bir iki kare boyunca listenin sağ kenarında ince, mor bir çizgi görünebiliyordu. Liste bir bulanıklıktan çıkıyor; bu sırada listeden henüz küçük olan cam onu kendi şekline kesiyor. WebKit böyle kesilmiş bir listede bir buçuk pikselden küçük bir bulanıklığı o çizgiyle çiziyor. Bulanıklık artık hiçe incelmek yerine iki cihaz pikselinde bitiyor. `over` ile açılan Dropdown Menu da listesini aynı yolla getiriyor; onun bulanıklığı da artık orada bitiyor.

### v1.7.3 — 2026-11-24

Buton grubundan açılan Menu ve camın kontrolünden ayrıldığı yerde çizgi yok.

**İyileştirildi**

- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): Menu artık bir buton grubundan açılabiliyor: `GlassMenuTrigger asChild` tetikleyiciyi bir GlassButtonGroup öğesine koyar ve menüye doğru bütün grubun camı büyür. Button Group örneğindeki üç nokta artık bir Menu.
- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): Menu sayfası ve açılış sayfasındaki karosu artık doğrudan menü butonuyla açılıyor: alt menülü bir menüye doğru büyüyen üç nokta. Dört yana açılan dört buton aşağıya, "Her yana" bölümüne taşındı.
- Select, Dropdown Menu, Popover ve Menu: kapanırken içerik camın önünde, daha çabuk saydamlaşıyor. Popover ve kontrolün üzerinde açılan Dropdown Menu bunu 0,24 sn yerine 0,12 sn'de, Select ve Dropdown Menu içeriği artık cam neredeyse geri girene kadar tutmuyor, 0,07 sn'de söndürüyor; Menu de artık camın küçülmesini beklemiyor, içeriği 0,12 sn'de gidiyor.
- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): Menu: camı yeniden düğme olduğu anda düğme, üzerine gelinmiş gibi bir kez şişip bırakıyor; Select, Dropdown Menu ve Popover zaten böyle yapıyordu.
- Dokümantasyon: son bileşen eklendiğinden beri değişen bir bileşenin adının yanında, kenar çubuğunda ve kendi sayfasında artık Güncellendi yazıyor.

**Düzeltildi**

- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): Menu, Select, Dropdown Menu ve Popover: cam kontrolünden çıkarken ya da geri dönerken, kontrolün kenarında camın üzerinde ince, koyu bir çizgi görünebiliyor ve kontrolün kendi kutusu camın geri kalanından açık görünebiliyordu. Cam orada iki tuvalle çiziliyor, kontrolünkü ve yüzeyinki; ikisi kontrolün kenarında buluşuyor. İkisi de aynı çizgiden kesildiği için o çizgi boyunca ikisi de yarım çiziliyor ve sayfa aradan görünüyordu; basışın ışığı da yalnız kontrol tarafını yakıyordu. Kontrolün tuvali artık yüzeyinkinin bir piksel altına uzanıyor ve yüzeyinki de aynı ışığı alıyor.

### v1.7.2 — 2026-11-24

Bir şey açan kontroller: basılı tut, çekiştir, bırak.

**İyileştirildi**

- Select, Dropdown Menu, Popover ve Menu: yüzeyi açan kontrol artık bir buton gibi basılı tutulabiliyor. Basılı tuttuğunda kapalı kalır: şişer, ışıklanır; sürüklersen her buton gibi imlecin peşinden gelir ve esner (`engine.ts` içindeki `PULL`). Yüzey, kontrolün üzerinde bıraktığında açılır ve açılış, çekişin camı o an getirdiği yerden başlar. Kontrolün uzağında bırakırsan hiçbir şey açılmaz. Önceden fareyle basmak menüyü ya da listeyi hemen açıyordu, yani basılı tutacak bir şey yoktu. Açık bir kontrole basmak onu yine hemen kapatır; dokunma ve klavye eskisi gibidir. Kontrole basıp bir öğeye sürükleyerek bırakıp seçmek artık yok.
- Basış ışığı artık motorda duran tek bir kurala bağlı. Buton, basışın parlamasıyla ışıklanır (`engine.ts` içindeki `GLOW`): ışık basışın indiği yerde yanar, hızlı bir tıklamada bile bir an kalır, sonra yayılarak söner; Space ve Enter onu ortadan başlatır. Button, Action Button ve Button Group artık bu ışığı alıyor; Select, Dropdown Menu, Popover ve Menu kontrolleri zaten alıyordu. Yüzey ise yalnızca 1.7.1'in yumuşak ışığıyla (`LIGHT`) ışıklanır: basışın indiği yerde, basılı tutulduğu sürece. Card ve bir kontrolün açtığı liste ya da menü böyledir. Seçenek tutan yüzey ayrıca, içinde basılan seçeneğin çevresinde camın içinde kalan geniş, yumuşak bir ışıkla yanar: Select, Dropdown Menu ve Popover listelerinde bu vardı; Menu, alt menüleri ve satırlı kartlar da artık motordan alıyor. Bir kontrolün açtığı her yüzeyde yumuşak ışık artık yüzeyin kendisinden ölçülüyor, yani bastığın yere düşüyor; önceden kontrolden ölçülüyor ve çoğu zaman ıskalıyordu. Menu'yü açan basış butonunu yakar ve ışık orada söner, menünün üzerine yayılmaz. Bir cam motora buton olduğunu söyler (`button: true`); geri kalan her şey yüzeydir.
- Çekilen cam artık esnemesini kendisi çiziyor. Önceden bütün görüntü butonla birlikte geriliyordu: yuvarlak uçlar ovalleşiyor, camın içinden görünen de onunla uzuyordu. Artık cam, uçları yuvarlak bir hap olarak kalır, çekişin yaptığı kadar uzun ve ince; arkasında gerçekten ne varsa onu büker, arkadaki de yerinde durur. Yuvarlak buton kısa bir hapa dönüşür. Button, Action Button, Button Group ile Select, Dropdown Menu, Popover ve Menu kontrolleri böyle çalışır. Etiket yine butonla birlikte esner. Çekişin bir karesi eskisi kadar tutar (ölçüldü: iki durumda da 0,5–0,7 ms).

### v1.7.1 — 2026-11-24

Cam, basıldığı yerde ışıklanıyor.

**İyileştirildi**

- Cam artık basıldığı yerde içten ışıklanıyor. Bir kontrole bastığında ışık bastığın yerde yanar ve basılı tuttuğun sürece orada kalır; Space ve Enter camın ortasını yakar. Bırakınca söner. Işık hiçbir şeyi izlemez; yalnızca üzerinde duran imleç de hiçbir şeyi yakmaz. Işık, camın üzerine bindirilen beyazdır: bastığın yerde en güçlüdür, yarıçapının ucunda biter ve camın dışına taşmaz. Button, Action Button, Button Group, Badge, Slide to Confirm, Card, Slider, Switch ve Checkbox bu ışığı alır; Tabs merceği de basılı tutulurken. Select, Dropdown Menu, Popover ve Menu de bu ışığı alır ve bunun üstüne kendi ışıklarını korur: birini açan basış onu bastığın yerde yakar. İlk üçünde bu ışık yüzey açılırken onunla birlikte genişler; Menu'de olduğu yerde kalır ve söner. Sayıları `engine.ts` içindeki `LIGHT` sabitindedir; oradaki `on: false` ışığı kapatır. Işık, Glass HQ'nun liquid-glass kütüphanesindekidir (MIT).

### v1.7.0 — 2026-11-24

Menu.

**Yeni**

- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): Menu: butonunun büyüyerek dönüştüğü menü. Butonun kendi camı menünün durduğu yere (alta, üste ya da yana) akar; menüye bakan kenar önden gider. Kapanış aynı yolu geri gider; yarı yolda geri çevrilen kapanış bulunduğu yerden devam eder. Alt menüler, onay ve seçim öğeleri, etiketli gruplar ve kısayollarla gelir. Klavye, harfle arama, odak, konumlandırma ve ARIA UI SDK'dan gelir. Hareket, Glass HQ'nun liquid-glass kütüphanesindekidir (MIT); kitin kendi motoruna taşındı.

**İyileştirildi**

- [GlassMenu](https://liquidglasskit.vercel.app/tr/docs/menu.md): `GlassPopup`'a üçüncü bir açılış geldi: `useGlassPopup({ opening: 'grow' })`, kontrolün camını açtığı yüzeye, yüzey nerede duruyorsa oraya doğru büyütür. Tek yay üzerinde tek şekil; etiket gittikten sonra tek bir tuval çizer, arkadaki sayfa da her açılışta bir kez okunur. Sayıları `engine.ts` içindeki `MENU` sabitindedir. Select, Dropdown Menu ve Popover kendi hareketlerini korur.

## v1.6

### v1.6.13 — 2026-11-24

Yansımalar: daha yumuşak, daha güçlü, kenara daha yakın.

**İyileştirildi**

- Şeffaf camın kenarının komşularından yansıttığı görüntü yeniden ayarlandı. Komşu artık kenarın hemen içinde daha güçlü görünüyor; kendi resmi gibi değil, renginin yumuşak bir ışığı olarak. Bu ışık daha sığ (yaklaşık yarı derinlikte) ve içeri doğru eşit biçimde sönüyor. Kenar da daha yakına bakıyor: komşunun görünmesi için daha yakın olması gerekiyor. Değerler `engine.ts` içindeki `MIRROR` sabitinde.

### v1.6.12 — 2026-11-24

Butonlar: basılı tut, çekiştir.

**İyileştirildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Button ve GlassLayer'a yeni bir `pull` prop'u geldi. Camı basılı tutup uzağa sürükleyen imleç onu peşinden çeker: cam bir lastik bantla biraz gelir, çekiş yönünde uzar, karşı yönde incelir; bırakınca jöle gibi yerine yaylanır. Küçük cam (72 px'e kadar) basıldığı noktadan itibaren imleci izler, daha büyüğü imleç kenarını geçince. Butonlar içindir ve hepsinde varsayılan olarak açıktır: Button, Action Button ve Button Group (Button ya da GlassLayer üzerindeki `pull={false}` birini yerinde tutar). Başka hiçbir cam çekilmez. İşi motor yapar; sayıları `engine.ts` içindeki `PULL` sabitindedir, oradaki `on: false` hepsini kapatır. Hareket, Glass HQ'nun liquid-glass kütüphanesindekinin (MIT) kit motoruna aktarılmış hâli.

### v1.6.11 — 2026-11-24

Dropdown Menu: ikonlar yazıyla birlikte geri geliyor, liste camın içinde kalıyor.

**İyileştirildi**

- [GlassDropdownMenu](https://liquidglasskit.vercel.app/tr/docs/dropdown-menu.md): Yüzeyi açan basışın ışığı, bütün açılır yüzeylerde kenarından çok daha hafif bir parıltıyla taşıyor.
- [GlassDropdownMenu](https://liquidglasskit.vercel.app/tr/docs/dropdown-menu.md): `over` ile içerik, yüzey geri girerken onu artık boş ve beyaz bırakmıyor: camla birlikte küçülüyor ve 0,24 sn içinde, neredeyse sonuna kadar soluyor.

**Düzeltildi**

- [GlassDropdownMenu](https://liquidglasskit.vercel.app/tr/docs/dropdown-menu.md): `over` ile kontroldeki ikon (Button Group'un üç noktası, yazının yanındaki ikon) artık harflerle birlikte, aynı bulanıklıktan ve karanlıktan geri geliyor; onlardan önce kendi başına belirmiyor.
- [GlassDropdownMenu](https://liquidglasskit.vercel.app/tr/docs/dropdown-menu.md): `over` ile yüzey henüz yuvarlakken listenin köşeleri artık kesilmiyor: liste cama sığana dek biraz daha küçük kalıyor.

### v1.6.10 — 2026-11-24

Action Button: birleşmeden sonra uç tam.

**Düzeltildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): İmleç butonun üstündeyken, damla gövdeye karıştıktan hemen sonra butonun ucu birkaç kare boyunca düz bir çizgiyle kesiliyordu: birleşmeyi karşılayan şişme, henüz tam erimemiş damlayı camın tuvalinin kenarından dışarı itiyordu. Şişme artık ikisi tek gövde olana dek bekliyor, tuval de cam ne zaman dışına taşsa ona yer açıyor.

### v1.6.9 — 2026-11-24

Action Button: eylem bitince karşılık veriyor.

**İyileştirildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Eylem başarıyla bittiği anda cam, üstüne gelinip basılmış gibi şişiyor. Yeni etiket ve onay işareti yerine gelene dek şişik kalıyor, bir an bekliyor, sonra yerine oturuyor. Etiket ve onay işareti de şişerken onunla birlikte esniyor (boyuna, enine olduğundan biraz daha fazla), cam beklerken yeniden düz duruyor. GlassLayer'a bunun için yeni bir `pulse` prop'u geldi: değeri değişince cam bir kez karşılık verir (`pulseHold` ne kadar şişik kalacağını belirler), `scale: var(--glass-bend, 1)` verilen içerik de onu izler.
- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Cam, damla gövdeye karışırken ve yeniden ayrılırken de imlecin altındaki gibi bir kez şişiyor.
- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Birleşik hâlde döner simge ve onay işareti, bir butondaki ikon gibi etiketin yanında duruyor: yazının hemen ardında, kendi taraflarında etiket tarafındakinden biraz daha az boşlukla (büyük boyda 24 px'e karşı 20 px). Birleşik buton da bu kadar daralıyor.

**Düzeltildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Damla gövdeye karışırken butonun ucu artık bir anlığına gövdeden uzun olup geri küçülmüyor: köprü yalnızca damla ile gövde arasındaki çukuru dolduruyor.
- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Harf harf değişen etiketin bulanıklığı artık yazının çevresinde bir kutu gibi kesilmiyor: her yanında yer var ve yumuşakça sönüyor.

### v1.6.8 — 2026-11-23

Popover ve Dropdown Menu: daha yumuşak kapanış.

**İyileştirildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Durum değişirken etiket artık harf harf değişiyor; her harf bulanıklıktan ve karanlıktan çıkıyor. Düz metin olmayan etiketler eskisi gibi tek parça yükseliyor.
- [GlassPopover](https://liquidglasskit.vercel.app/tr/docs/popover.md): Kapanış artık açılışın tersine oynatılması değil. Önce içerik soluyor, ardından yüzey butona geri girip yaklaşırken yavaşlıyor; sonda savrulma ve parlama yok, butonun yazısı da harf harf geri geliyor. Bir Close parçasına basmak artık yüzeyi basılan yerden aydınlatıyor ve ışık yüzeyle birlikte butona giriyor.
- [GlassPopover](https://liquidglasskit.vercel.app/tr/docs/popover.md): Popover artık butonunun çevresine açılıyor ve yerine aşağıdan çıkıyor. `GlassPopoverContent` üzerinde `over="edge"` butonun kenarından açılışı geri getirir; `GlassPopover` üzerindeki yeni `from` prop'u da yönü seçiyor: `from="top"` yukarıdan inişi geri getirir.
- [GlassDropdownMenu](https://liquidglasskit.vercel.app/tr/docs/dropdown-menu.md): `over="center"` ile menü de aynı yumuşak hareketle kapanıyor ve butonun yazısı harf harf geri geliyor. `over="edge"` yeni: menü butonun kendi kenarından büyür. Yeni `from` prop'u yukarıdan mı (varsayılan) aşağıdan mı geleceğini seçiyor.

**Düzeltildi**

- [GlassDropdownMenu](https://liquidglasskit.vercel.app/tr/docs/dropdown-menu.md): Yumuşak kapanış artık durarak bitiyor: yüzey geri girdikten sonra buton bir anlığına şişip inmiyor. En çok küçük butonda görünüyordu, örneğin bir Button Group'un üç noktasında. Popover da aynı şekilde kapanıyor.

**Kaldırıldı**

- Bileşen sayfalarında Örnekler bölümlerinin yerinde duran alan, başlığıyla birlikte kaldırıldı. Sayfalar artık yalnızca var olanı gösteriyor.

### v1.6.7 — 2026-11-23

Action Button: birleşmeden sonra seğirme yok.

**Düzeltildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): İmleç butonun üstündeyken, damla gövdeye karıştıktan hemen sonra butonun ucu artık bir anlığına dışarı çıkıp geri dönmüyor.

### v1.6.6 — 2026-11-23

Marka sayfası.

**Yeni**

- Yeni Marka sayfası (alt bilgide) logoyu ve sembolünü SVG ve PNG olarak, güvenli alanı ve en küçük boyutları, logonun sitenin renkleri üstündeki hâlini, paleti, yazı tiplerini ve logoyla yapılmaması gerekenleri bir arada sunuyor.

### v1.6.5 — 2026-11-23

Site onemorethink.dev adresine taşındı.

**İyileştirildi**

- Dokümanlar, kurulum komutları, registry ve llms dosyaları artık onemorethink.dev adresini kullanıyor. Eski adres aynı sayfaya yönlendiriyor.

### v1.6.4 — 2026-11-23

Yeni logo.

**İyileştirildi**

- Üst bilgi, telefon menüsü ve alt bilgi artık yazılı ad yerine yeni logoyu taşıyor, tarayıcı sekmesinde de logonun eli görünüyor.

### v1.6.3 — 2026-11-23

Dropdown Menu: butonunun çevresinde açılabiliyor.

**Yeni**

- [GlassDropdownMenu](https://liquidglasskit.vercel.app/tr/docs/dropdown-menu.md): `over="center"` ile buton ya da Button Group menüye dönüşüyor ve menü, Popover'ın açıldığı gibi çevresine oturuyor. Örnekler artık bunu kullanıyor. Bu prop verilmezse açılış değişmiyor.

### v1.6.2 — 2026-11-23

Popover: içerik ve cam tek parça hareket ediyor.

**İyileştirildi**

- [GlassPopover](https://liquidglasskit.vercel.app/tr/docs/popover.md): İçerik artık camın genişliğini ve yüksekliğini izliyor; cam hâlâ hareket ederken içinde durmak yerine onun salınımına katılıyor. Netleşirken kademeli olarak beliriyor ve kapanış daha hızlı.

### v1.6.1 — 2026-11-23

Select ve Dropdown Menu: açılırken kontrolün arkasında kare çıkmıyor.

**Düzeltildi**

- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Select açılırken kontrolün çevresinde artık silik bir kare görünmüyor. Liste şişerken kontrolün camı ile listenin camı, kontrolün kutusu boyunca birleşen iki ayrı canvas; bunlar bir piksel, kontrol hover'dan hâlâ şişkinken daha da fazla üst üste biniyordu ve oradaki gölge iki kez çiziliyordu. Artık tek bir çizgide birleşiyor ve aynı uzayda çiziliyorlar.
- [GlassDropdownMenu](https://liquidglasskit.vercel.app/tr/docs/dropdown-menu.md): Aynı kare Dropdown Menu'den ve menü açan Button Group'tan da kalktı.

### v1.6.0 — 2026-11-23

Popover.

**Yeni**

- [GlassPopover](https://liquidglasskit.vercel.app/tr/docs/popover.md): Popover: butonun bulunduğu yerde yayılarak dönüştüğü küçük yüzey. Butonun kenarından büyür, kendi ağırlığıyla hafifçe savrulur ve yerine oturur, içerik içeride netleşir. Buton, kart ve ışık Select'inkidir. Konumlandırma, odak, Escape ve ARIA UI SDK'dan gelir.

**İyileştirildi**

- [GlassPopover](https://liquidglasskit.vercel.app/tr/docs/popover.md): `GlassPopup`'a ikinci bir açılış geldi: `useGlassPopup({ opening: 'morph' })`, kendi menün için herhangi bir kontrolü açtığı yüzeye dönüştürür. Popover bunun üstüne kurulu; Select ve Dropdown Menu esnemelerini korur.
- [GlassPopover](https://liquidglasskit.vercel.app/tr/docs/popover.md): Popover kendi kapanışına tepki veriyor: yüzey geri girerken buton şişiyor, parlıyor ve yerine oturmadan önce ters yöne savruluyor. Işık etiketi ve içeriği de etkiliyor.

## v1.5

### v1.5.12 — 2026-11-23

Action Button: baştan başlarken sıçramıyor.

**İyileştirildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Yeni `resetKey` prop'u, değeri her değiştiğinde butonu boşta durumuna döndürüyor: damla yeniden ayrılıyor, etiket eski hâline dönüşüyor; başarıdan sonra da, eylemin ortasında da (o eylemin sonucu artık butona yansımıyor). Önizlemedeki "Start over" bunu kullanıyor; eskiden butonu baştan kuruyordu ve buton ilk biçimine birden atlıyordu.

### v1.5.11 — 2026-11-23

Slide to Confirm: tik rayı bekliyor, topuz da onu karşılıyor.

**İyileştirildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Başarı artık `onConfirm` ne kadar çabuk sonuçlanırsa sonuçlansın, ray topuzun çevresine oturduktan sonra görünüyor: cam rengini o zaman alıyor, ikon da o zaman tike dönüşüyor; ray hâlâ hareket ederken değil. Tik belirirken topuz, bir butonun imleç altında şiştiği yaylarla büyüyüp yerine oturuyor. Dolgusuz rayda (`fill={false}`) sona oturan topuz, mercek yarı buzlanana dek berrak camdaki ikon rengini koruyor; ikon böylece koyu camda koyu kalmıyor.

### v1.5.10 — 2026-11-23

Slide to Confirm artık alarmla tanıtılıyor.

**İyileştirildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Alarm (kendi saatin, bir Snooze butonu ve topuzu onu yansıtan dolgusuz bir ray) artık sayfanın başındaki önizleme ve bileşenin ana sayfadaki kutusu. Dolgulu ve beklemeli kısa "Send" rayı Örnekler'e taşındı.

**Düzeltildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Topuzun gölgesi artık yanlardan kesilmiyor: cam, her boyutta gölgenin tamamına yer bırakıyor. Tema değiştikten sonra topuz renklerini yeniden okuyor; tutulan topuzun içinden artık eski temanın zemini görünmüyor.

**Kaldırıldı**

- Üst bilgide logonun yanındaki sürüm rozeti. Sürüm, alt bilgide ve sürüm notlarında durmaya devam ediyor.

### v1.5.9 — 2026-11-23

Slide to Confirm: ayna artık isteğe bağlı, ray da dolgusuz olabiliyor.

**İyileştirildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Topuzun kenarı artık sen istemedikçe rayın çevresindeki sayfayı yansıtmıyor: yeni `mirror` prop'u bunu açar; topuz tutulurken renkli bir komşu kendisine bakan kenarı aydınlatır, içindeki ikon da ışıldar. `fill={false}` rayı dolgusuz bırakır; topuzun arkasında dolgu olmaz. Yeni bir örnek ikisini birlikte gösteriyor: kendi saatini gösteren bir alarm, düz turuncu bir Snooze butonu ve topuzu onu yansıtan dolgusuz bir ray.
- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Örnekler bölümü bu sayfada geri geldi; tek örneği alarm. Tam genişlikte ödeme ve renkli dolgu örnekleri kaldırıldı.

**Düzeltildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): `onConfirm` hemen sonuçlandığında ikon artık tikten önce kaybolup geri gelmiyor. Başarı topuz sona oturur oturmaz başlıyor ve özel bir `icon` doğrudan tike dönüşüyor: küçülüp bulanıklaşarak sönerken tik aynı yolla, tersinden geliyor.

### v1.5.8 — 2026-11-23

Şeffaf rozet çevresini yansıtır.

**İyileştirildi**

- [GlassBadge](https://liquidglasskit.vercel.app/tr/docs/badge.md): Şeffaf rozet (`tint` 0.6 ya da altı) artık şeffaf butonlar gibi çevresini kenarında yansıtıyor; kendi renginde bir rozet eskisi gibi görünür. İlk örnek artık köşesinde tek bir turuncu rozet olan sade çerçeveli bir kart.

### v1.5.7 — 2026-11-23

Şeffaf cam çevresini yansıtır.

**İyileştirildi**

- Şeffaf camın kenarı artık çevresini yansıtıyor. Camın oturduğu yüzeyden farklı renkte bir komşu, kendisine bakan kenarda görünür: şeffaf bir kontrolün üstündeki turuncu buton, kontrolün üst kenarını turuncu aydınlatır; komşunun en yakın olduğu yerde en derin, yanlara doğru incelen yumuşak bir hilal olarak. Renkli cam ve dururken buzlu olan mercekler (Tabs merceği, Slide to Confirm topuzu) şeffaflaşana dek hiçbir şey yansıtmaz. Motor bunun için her şeffaf camın çevresindeki sayfanın küçük bir resmini çeker, o da yalnız cam yeniden ölçüldüğünde: dururken, kaydırırken ya da imleç gezerken fazladan hiçbir şey çalışmaz. `optics.mirror` yansımayı ölçekler; 0 kapatır.
- [GlassButtonGroup](https://liquidglasskit.vercel.app/tr/docs/button-group.md): İlk örnekte Snooze ayrı duruyor ve şeffaf camdan: arkasındaki ızgarayı büküyor, kenarı da iki yanındaki beyaz camı yansıtıyor.

**Düzeltildi**

- Her camın uzak tarafında taşıdığı mavi kenar kalktı. Sayfadaki hiçbir şeyden gelmeyen sabit bir renkti ve en çok koyu sayfada göze batıyordu. Kenar ışığının o tarafı artık düz beyaz; şeffaf camda rengini camın çevresinden alıyor.

### v1.5.6 — 2026-11-23

Liste kaç kez açılırsa açılsın, tek kare döngüsü.

**Düzeltildi**

- Select, Dropdown Menu ya da Button Group üzerindeki menüyü açıp kapatmak artık sayfayı yavaşlatmıyor. Liste kontrolüne her geri döndüğünde motor, çalışan döngünün yanında ikinci bir kare döngüsü başlatıyordu. Camın hiç durmadığı bir sayfada (bir Badge) bu döngüler hiç bitmiyor, her açıp kapatma her karenin işini artırıyordu: etkileşimler yavaşlıyor, fanlar hızlanıyordu. Motor artık onu ne uyandırırsa uyandırsın tek döngüde kalıyor.

### v1.5.5 — 2026-11-23

Telefonda tek kart.

**Düzeltildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): İlk örnek, iki kartın yan yana sığmadığı yerde tek kart gösteriyor; kart iki renk şeridinin ortasında duruyor. Telefonda kartlar eskiden alt alta diziliyor, şeritler aralarındaki boşluktan geçiyordu.

### v1.5.4 — 2026-11-23

Seçim, kendi yerini aydınlatıyor.

**İyileştirildi**

- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Bir seçenek seçmek artık yalnızca o seçeneğin çevresindeki camı aydınlatıyor; ışık listeyle birlikte gidiyor: butona geri dönen liste artık baştan sona parlamıyor. Listeyi kapatmak için butona basmak yalnızca butonu aydınlatıyor. Dropdown Menu da aynısını alıyor.

### v1.5.3 — 2026-11-23

Basış, cama ışık salıyor.

**İyileştirildi**

- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Butona basmak, basılan noktadan camın içine ışık salıyor. Işık üstüne bir şey boyamıyor: camın kendi rengini parlatıyor; ışık o noktanın çevresindeki camı, listenin yakın ucu dahil, eşit aydınlatıyor, butonun dışına taşmıyor ama açık listenin kenarından biraz dışarı yansıyor, yayılıp sönüyor. Klavyeyle açılınca butonun ortasından başlıyor. Listeyi açan basışın ışığı listeyle birlikte büyüyor: bütün listeyi kaplayıp sönüyor. Önceki ışık sönmeden gelen basışlar üst üste biniyor; bastıkça daha çok parlıyor. Bir seçenek seçmek, listeyi basılan yerde daha sönük aydınlatıyor. Dropdown Menu da aynısını yapıyor. Liste artık baştan sona tek bir yüzey: butondan, kartın camını ve kartın gölgesini taşıyarak çıkıyor; eskiden butonun camı, boyun koptuktan sonra karta dönüşüyordu.
- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Liste daha hızlı kapanıyor; butonla liste arasındaki köprü daha ince. Dropdown Menu da aynısını alıyor.

### v1.5.2 — 2026-11-22

Her karede daha hafif.

**İyileştirildi**

- Kaydırma artık çok daha ucuz. Sayfayla birlikte kayan şeffaf cam, arkasındakinin resmini her karede baştan okumak yerine saklıyor; yapışkan ya da sabit bir öğe ona ulaşınca yeniden okuyor. Sayfa kayarken arkadakini bir betik oynatıyorsa (paralaks), Card ya da GlassLayer üzerindeki `live` camı onunla aynı adımda tutuyor.
- Her bileşen için kare başına daha az iş, görüntü aynı: ekrandakiyle birebir aynı çıkacak kare çizilmiyor, camdan uzakta gezen imleç onu yeniden çizdirmiyor, camın dışındaki pikseller gölgelendiriciden erken çıkıyor, boş ön katman artık yüklenmiyor, üstüne gelme ya da durum değişimi aynı çıkan resmi yeniden yüklemiyor, renkler bir kez çözülüyor.

**Düzeltildi**

- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Açılış artık takılmıyor. Camın arkasındaki sayfa her karede değil, açılış başına bir kez yükleniyor; açılır yüzey sayfayı kendi her stil yazısından sonra değil, kare başına bir kez ölçüyor; liste gelirken renklerini ve ölçülerini baştan okumuyor. Çizim döngüsü de hareket bitince duruyor; eskiden saniyelerce sürüyordu. Kapanış da hafifledi: buton yerine otururken sayfayı yirmi kadar kez yüklüyordu, artık hareket bitince bir kez yüklüyor. Dropdown Menu da aynısını alıyor.
- Slider, Switch ve Checkbox artık dinleniyor. Çizim döngüleri sayfa açık kaldıkça her karede çalışıyordu, three.js'in kendi kare döngüsü de onunla birlikte; ikisi de artık hiçbir şey kıpırdamadığında duruyor, bir basışta, bir tuşta, tema değişiminde ya da ışıklarını değiştiren bir imleçte yeniden başlıyor. Kontrolden uzakta gezen imleç onu yeniden çizdirmiyor.

### v1.5.1 — 2026-11-22

Davranış UI SDK'dan.

**İyileştirildi**

- Button, Tabs, Slider, Switch ve Checkbox artık davranışını (klavye, odak, formlar, ARIA) Select ve Dropdown Menu gibi UI SDK'dan alıyor. Görünüm ve hareket aynı; ama artık `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyuyorlar, kurulum komutu onları ekliyor.
- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): `onClick`'ten bir Promise döndürürsen buton, o sonuçlanana kadar beklemede kalıyor: ikinci basış yok, ekran okuyuculara da bildiriliyor.
- Tabs, Slider, Switch ve Checkbox bir `name` alıyor ve çevrelerindeki formla birlikte gönderiliyor.

### v1.5.0 — 2026-11-22

Button Group ve Dropdown Menu.

**Yeni**

- [GlassDropdownMenu](https://liquidglasskit.vercel.app/tr/docs/dropdown-menu.md): Dropdown Menu: Select'in esnemesiyle, butonundan tek bir cam gövde olarak şişen eylem listesi. Bir Button Group'u onunla sar; liste bütün grubun içinden, onun renginde dökülür. Klavye, odak ve ARIA UI SDK'dan gelir.
- [GlassButtonGroup](https://liquidglasskit.vercel.app/tr/docs/button-group.md): Button Group: ilişkili eylemler tek bir cam gövdeyi paylaşır; yan yana ya da üst üste, ayraç ve metinle; bazılarını ayırmak için grupları iç içe koy. Button'ın camını taşır; sen boyamadıkça beyaz renkli camdır, üç boyutta.

**İyileştirildi**

- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Buton artık Button gibi imleç altında şişiyor ve basınca büyüyor. Boyun kopmadan önce daha yavaş inceliyor; kopuş artık butonu ya da listeyi yerinden savurmuyor. Köprü artık küçük bir kontrolün uzak kenarında çıkıntı oluşturmuyor; küçük kontroller kendi dar köprüsünü alıyor. Etiket camla birlikte sallanıyor; liste içeri döndüğünde buton, üstüne gelinmiş gibi şişip bırakıyor.

**Düzeltildi**

- Kare başına daha az iş. Fareyi oynatmak artık görünen her camın dokularını her karede yeniden yüklemiyor: yalnızca ışık yeniden hesaplanıyor. `live` bir Card arkasındaki sayfayı 120 Hz bir ekranın her karesinde değil, saniyede yaklaşık 60 kez okuyor ve görüntü aynıysa yüklemeyi atlıyor. Görünüm değişmedi.

## v1.4

### v1.4.2 — 2026-11-22

Slide to Confirm'e kısa ve şişko bir boyut geldi.

**İyileştirildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Yeni `xl` boyutu: dar genişlikler için 96 px ray ve 88 px topuz.

### v1.4.1 — 2026-11-22

Select, Button ve Card camını giydi.

**İyileştirildi**

- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Buton artık Button'ın camını taşıyor. Açık listede Card'ın buzlu camı var; kendi ışığı yok, kenarda ince bir çizgi, altında yumuşak bir gölge var. Aralarındaki esneme korunuyor. GlassPopup da aynı görünümü aldı.

### v1.4.0 — 2026-11-22

Select: butonundan esneyerek çıkan liste.

**Yeni**

- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Select: liste butonun tamamından tek bir cam gövde olarak şişer, aralarında bir boyun esneyip kopar ve kapanış aynı hareketi tersine oynatır. Klavye, odak ve ARIA UI SDK'dan gelir.
- [GlassSelect](https://liquidglasskit.vercel.app/tr/docs/select.md): Arkasındaki yapı taşı GlassPopup: aynı esnemeyi kendi menüne ya da popover'ına koy.

## v1.3

### v1.3.12 — 2026-11-22

Örnekler şimdilik kaldırıldı.

**Kaldırıldı**

- Bileşen sayfalarındaki Örnekler bölümleri şimdilik kaldırıldı; yerlerinde ince bir ızgaralı sade bir alan duruyor.

### v1.3.11 — 2026-11-22

Logo artık LiquidGlass Interfaces yazıyor.

**İyileştirildi**

- Üst ve alt bilgideki logoya "Liquid" gibi ince yazılmış "Interfaces" eklendi.

### v1.3.10 — 2026-11-19

Açık renkli rozette koyu yazı.

**Düzeltildi**

- [GlassBadge](https://liquidglasskit.vercel.app/tr/docs/badge.md): Rozete verilen `text-*` sınıfı artık yerleşik beyazı her zaman ezer. Açık renkli rozette koyu yazı önceden beyaz kalıyordu: örneklerdeki Live rozeti beyaz üstüne beyazdı.

### v1.3.9 — 2026-11-19

glass- öneki olmadan, daha kısa URL'ler.

**İyileştirildi**

- Bileşen sayfaları ve registry öğeleri `glass-` önekini bıraktı: `/docs/button`, `/r/button.json`. Eski adresler yönlendirilir.
- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): İkonlu örnek artık kendi rengi olmayan sade merceği kullanıyor.

### v1.3.8 — 2026-11-19

Slider, Switch ve Checkbox'ta kendi rengin.

**İyileştirildi**

- [RangeSlider](https://liquidglasskit.vercel.app/tr/docs/slider.md): Rayın dolu kısmı için `color` prop'u. Örnekler artık yalnızca birkaç renkte kaydırıcı.
- [Switch](https://liquidglasskit.vercel.app/tr/docs/switch.md): Açıkken rayın rengi için `color` prop'u. Örnekler artık yalnızca birkaç renkte anahtar.
- [Checkbox](https://liquidglasskit.vercel.app/tr/docs/checkbox.md): İşaretliyken kutunun rengi için `color` prop'u. Örnekler artık yalnızca birkaç renkte onay kutusu.

### v1.3.7 — 2026-11-19

Daha çok renkte rozetler.

**İyileştirildi**

- [GlassBadge](https://liquidglasskit.vercel.app/tr/docs/badge.md): Üç örnek daha: altı renkli bir palet, bir ürünün üstünde gül rengi indirim rozeti ve bir dock öğesinin üstünde turuncu rozet.

### v1.3.6 — 2026-11-19

Cam ince çizgileri görür.

**İyileştirildi**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Play örneği tamamen şeffaf (`tint={0}`): içinden yalnızca bükülen ızgara görünür.

**Düzeltildi**

- Berrak cam artık arkasındaki 1 piksellik çizgileri (ayraçlar, ızgara çizgileri) de büker. Bunlar görüntüye girmiyordu; ince bir ızgaranın üstünde cam dolu görünüyordu.

### v1.3.5 — 2026-11-19

Bütün camlarda tek ışık.

**İyileştirildi**

- Kenar ışığı artık Tabs, Badge, Slider, Switch ve Checkbox'ta da Button'daki gibi imlece doğru yatar. Card ışıksız kalır.

### v1.3.4 — 2026-11-19

Card'dan yapılmış widget'lar.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Bildirim örneğinin yerine yeni bir örnek: düz CSS'ten durağan bir duvar kâğıdının üstünde bir hareket halkası, bir pil listesi ve çalan parça kartı. Telefona sığacak şekilde küçülür.

### v1.3.3 — 2026-11-19

Daha fazla örnek; yenilik artık yalnız yeni bileşen demek.

**İyileştirildi**

- Örneklerde artık gradyan yok. Zeminler düz renk ve sade DOM: örtünün altında diskler, köşeli butonların arkasında yatay çizgiler, Button sayfasında hücre hücre çizilen ızgara, rozetlerin arkasında düz karolar ve bantlar, Card satırlarında kademeli kenar bulanıklığı.
- [GlassBadge](https://liquidglasskit.vercel.app/tr/docs/badge.md): Üç örnek: kendi renklerin, renkli bir zeminde daha berrak cam (`tint`, `speed`, daha geniş rozet) ve bir etiketin yanında satır içi rozet.
- [RangeSlider](https://liquidglasskit.vercel.app/tr/docs/slider.md): Dört boyut, `min`, `max` ve `step` ile kendi aralığı, ikonlar ve dururken berrak cam için örnekler.
- [Switch](https://liquidglasskit.vercel.app/tr/docs/switch.md): Örnekler: devre dışı bir anahtar içeren ayar listesi, üç boyut ve iki yandaki etiket.
- [Checkbox](https://liquidglasskit.vercel.app/tr/docs/checkbox.md): Örnekler: açıklamalı bir seçim listesi, üç boyutta iki biçim ve devre dışı bir kutu.
- Sürümler artık iki katmanlı. Bir sürüm (v1.3) bileşen eklediğinde duyurulur; ardından gelen düzeltme ve iyileştirmeler onun alt sürümleridir (v1.3.1, v1.3.2…) ve sürüm notlarında onun altında katlanır. Site sürümü gösterir, Yeni etiketi yalnız son sürümün bileşenlerini işaretler, Güncellendi etiketi kalktı.

### v1.3.2 — 2026-11-19

Rakamlar yeni değerine kayarak geçiyor.

**İyileştirildi**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): Tabs örneklerinde kontrolün üstündeki rakam, yer değiştirmek yerine NumberFlow ile yeni değerine kayıyor. Örnekler artık `@number-flow/react` içe aktarıyor; bileşenin kendisi hâlâ paket istemiyor.
- Değişiklik günlüğü filtrelerindeki sayılar, filtre değiştikçe animasyonla güncelleniyor.

### v1.3.1 — 2026-11-19

Daha büyük, daha anlaşılır örnekler.

**İyileştirildi**

- Button, Action Button, Tabs, Badge, Slide to Confirm ve Card örnekleri bileşeni daha büyük ve kendi sahnesinde gösteriyor; etrafında kutu yok. Berrak camın arkasında yalnız düz CSS ve yazı var: görsel yok, SVG yok.

### v1.3.0 — 2026-11-19

Slider, Switch ve Checkbox geri döndü.

**Yeni**

- [RangeSlider](https://liquidglasskit.vercel.app/tr/docs/slider.md): İlk önizlemelerdeki aralık kaydırıcısı: basılı tutunca geniş bir merceğe açılan cam hap.
- [Switch](https://liquidglasskit.vercel.app/tr/docs/switch.md): İlk önizlemelerdeki anahtar: topuzu rayı geçerken berrak cama şişer.
- [Checkbox](https://liquidglasskit.vercel.app/tr/docs/checkbox.md): İlk önizlemelerdeki onay kutusu: hep berrak bir cam kapağın altında.

## v1.2

### v1.2.2 — 2026-11-19

Card'ın altında daha yumuşak, daha derin bir gölge.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Örnekte renk sıraları iki uca yaklaştıkça kademeli olarak bulanıklaşıyor ve gölge artık kesilmiyor.
- Sayfa başlıkları, ana sayfa başlıkları ve logo yazısı Cal Sans ile yazılıyor.

**Düzeltildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Card'ın gölgesi iki yumuşak katman (16.5 px ve 26.4 px aşağıda, her biri %8 siyah); her kart boyutunda aynı.

**Kaldırıldı**

- Bileşen kutularındaki, doküman sayfalarındaki ve üst menüdeki numara ve fiil etiketleri ("01 · Bas").

### v1.2.1 — 2026-11-19

Tabs için düz bir duran hap.

**Düzeltildi**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): Duran hapın gölgesi yok, sade bir shadcn sekmesi gibi; örnekler ilk hallerine döndü.

### v1.2.0 — 2026-11-19

Card radyal kenarına geri dönüyor.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Card'ın camı yeniden ilk kartınki: kenar arkada kalanı merkeze doğru, derin ve geniş çeker; 5 px buz bükülmüş görüntüyü bulanıklaştırır; üstünde %70 ton (açık sayfada beyaz, koyu sayfada siyah) ve 1.3 px beyaz bir çizgi var. WebGL camla çizildiği için artık Safari'de, Firefox'ta ve telefonlarda da aynı görünür. `tint`, `blur` ve `optics` hâlâ bunun üstüne yazar.

## v1.1

### v1.1.4 — 2026-11-19

Slide to Confirm için cam bir tutamaç.

**İyileştirildi**

- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Tutamaç artık yalnızca hareket ederken değil, her hâlde Button'la aynı camla çiziliyor: beklerken okla, yüklenirken dönen simgeyle buzlu beyaz cam; başarınca tikle, dolgunun renginde cam. WebGL2 yoksa ya da hareket azaltılmışsa düz beyaz bir disk olarak kalır.

### v1.1.3 — 2026-11-18

Card için yeni bir görünüm.

**Yeni**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): GlassOptics: `dark`, koyu cama kendi tonunu ve kenar çizgisini verir.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): Card'ın varsayılan camı yenilendi: daha hafif 3.5 px buz ve daha canlı renk, açık sayfada %68 beyaz, koyu sayfada %79 siyah ton, kenarda kıl inceliğinde beyaz bir çizgi ve hafif renk ayrışmalı daha sıkı bir bükülme. Yüzde ışık ya da gölge yok. `tint`, `blur` ve `optics` hâlâ bunun üstüne yazar.

### v1.1.2 — 2026-11-18

Dokümanda kısa adlar ve klavyeyle, ekran okuyucuyla, telefonla çalışan, shadcn/ui üstüne kurulu bir site.

**İyileştirildi**

- Doküman artık Button, Action Button, Tabs, Badge, Slide to Confirm ve Card diyor. Site zaten Liquid Glass; ön ek kodda kalıyor (`GlassButton`).
- Site arayüzü, sitenin kendi görünümüyle shadcn/ui: header menüleri, telefon menüsü, Önizleme / Kod ve paket yöneticisi sekmeleri, sürüm filtreleri ve prop tabloları.

**Düzeltildi**

- Klavye: açık bir header menüsünden Tab içine girer, sekmeler ok tuşlarına yanıt verir; telefon menüsü odağı içinde tutar ve kapanınca geri verir.
- Ekran okuyucular: yalnız bulunduğun sayfa "geçerli" diye okunur, Türkçe sayfalardaki bölgelerin adı Türkçe ve kopyalayınca "Kopyalandı" denir.
- Küçük gri metinler, sürüm etiketleri ve kod yorumları iki temada da 4.5:1 kontrasta ulaşıyor.
- Telefonda: kurulum komutu sonunu gizlemek yerine alt satıra iniyor, sürüm filtreleri ikinci satıra geçiyor ve bileşen seçici iOS'ta sayfayı yakınlaştırmıyor.
- Hareketi azalt açıkken oklar kaymıyor; açılır oklar dönmeden yön değiştiriyor.

### v1.1.1 — 2026-11-18

Sekme merceği seçeneklerinin köşelerini alıyor.

**Düzeltildi**

- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): GlassLens köşelerini vurgudan alıyor: dikdörtgen seçeneklere (`rounded-lg`) hap yerine köşeleri yuvarlatılmış dikdörtgen bir mercek geliyor; köşeler mercek şiştikçe büyüyor, farklı boyuttaki seçenekler arasında boyutla birlikte geçiyor. GlassTabs hap olarak kalıyor.

### v1.1.0 — 2026-11-18

GlassCard geri döndü, 64 px cam buton ve daha sade bir site.

**Yeni**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): GlassCard: içeriğini tutan buzlu cam kart. 0.x kartındaki gibi yüzü arkasında kalanı bulanıklaştırır (`blur`, 5 px) ve tonlar (`tint`, %60), kenarı onu büker; imlecin altında büyümez. Ortak motorun üstüne yeniden kuruldu; WebGL2 olan her tarayıcıda çalışır.

**İyileştirildi**

- [GlassCard](https://liquidglasskit.vercel.app/tr/docs/card.md): GlassLayer: `blur` berrak camın gösterdiğini buzlar, `swell={false}` camı imlecin altında sabit tutar. GlassCard ikisini de kullanır; diğer camların görünümü değişmedi.
- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): `size="xl"`: sayfanın asıl eylemi için 64 px cam buton.
- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Berrak cam örneği artık sade bir ızgaranın ortasında büyük bir buton, başka bir şey yok: ilk gördüğün, kenarında bükülen çizgiler.
- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): Köşeli örnek artık mavi ızgara yerine ince çapraz çizgilerin üstünde; sitenin tek ızgarası Press demosunda kalıyor.
- Ana sayfa yeniden sade: nötr sahneler, ışık efekti yok; renk yalnız camın büktüğü demoların içinde.
- Dil seçimi alt bilgiye taşındı; üst bar yalnız gezinmeye yarayanları tutuyor.
- Sürüm notları: filtreler her türde kaç değişiklik olduğunu gösteriyor; kenar çubuğundaki etiket artık bir şey anlatıyor (bu sürüm hattı için Yeni, son sürüm için Güncel).

**Düzeltildi**

- Telefonda menü, barın altında ince bir şerit olarak açılıyordu; artık yine tüm ekranı kaplıyor. Bileşen sayfalarındaki yenilikler satırı telefona sığıyor; tablet genişliğinde sürüm etiketi artık menünün altında kalmıyor.
- Sürüm notlarındaki sürüm numaraları ve tarihler daha kolay okunuyor.

## v1.0

### v1.0.1 — 2026-11-18

Eylem damlasında ortalanmış ok.

**Düzeltildi**

- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Ok, damlanın tam ortasında (optik olarak ortalı) duruyor.

### v1.0.0 — 2026-11-18

Her biri tek fiilli beş bileşen; hepsini bağımlılıksız tek bir WebGL2 motoru çiziyor.

**Yeni**

- [GlassButton](https://liquidglasskit.vercel.app/tr/docs/button.md): İmlecin altında şişen, şeffaf ya da renkli cam buton.
- [GlassActionButton](https://liquidglasskit.vercel.app/tr/docs/action-button.md): Basınca ok damlası gövdeye eriyen asenkron eylem butonu.
- [GlassTabs](https://liquidglasskit.vercel.app/tr/docs/tabs.md): Seçim, seçenekler arasında bir mercek olarak kayar (GlassLens dahil).
- [GlassBadge](https://liquidglasskit.vercel.app/tr/docs/badge.md): Yazısı camın içinden akan rozet.
- [GlassSlideToConfirm](https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm.md): Tek bir bilinçli eylem için cam tutamağı sona kadar sürükle.
- [Kurulum](https://liquidglasskit.vercel.app/tr/docs/installation.md): shadcn kaydı: tek komut birebir dosyaları components/liquid-glass/ içine kopyalar.
- [Yapay zekâ ajanları için](https://liquidglasskit.vercel.app/tr/docs/ai.md): Aynı dokümandan üretilen llms.txt, her sayfanın Markdown hâli ve bir ajan skill'i.
- Sürüm notlarıyla birlikte iki dilli (İngilizce ve Türkçe) doküman.

**İyileştirildi**

- Motor ortak: tek WebGL2 bağlamı tüm cam yüzeyleri çizer, hiçbir şey kıpırdamıyorsa uyur.

**Kaldırıldı**

- 0.x önizlemelerindeki GlassCard, kaydırıcı ve form kontrolleri. Kit artık beş bileşen.

## v0.3

### v0.3.0 — 2026-11-01

Tarayıcı desteği notları ve telefonda daha hafif bir GlassCard.

**İyileştirildi**

- GlassCard mobilde daha az kare çizer ve hangi tarayıcıların camı gördüğünü belgeler.

## v0.2

### v0.2.3 — 2026-10-30

Canlı hava durumu ve takvim kartları.

**Yeni**

- Cam kartın arkasında hava durumu ve GitHub takvimi örnekleri.

**İyileştirildi**

- Kart gölgesi ve temaya göre sabit renk tonu.

### v0.2.2 — 2026-10-30

Cam kartlar varsayılan olarak durağan.

**İyileştirildi**

- Kartlar üzerine gelinene dek durağan; yalnız arkadaki renk hapları döner.

### v0.2.1 — 2026-10-30

Kenar ışığı imleci izler.

**İyileştirildi**

- Kart kenarı imlecin yönüne doğru aydınlanır.

**Düzeltildi**

- Kenar ışığındaki mavi sekme kaldırıldı.

### v0.2.0 — 2026-10-30

Canlı sayfayı kıran cam.

**Yeni**

- Canlı DOM kırılmalı GlassCard: arkadaki sayfa merceğe boyanır.

## v0.1

### v0.1.0 — 2026-10-30

İlk önizleme.

**Yeni**

- Sıvı cam kaydırıcı ve bir dizi cam form kontrolü.
- Cloudflare Pages üzerinde yayın.
