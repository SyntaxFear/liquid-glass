// A ready prompt for every component, for any coding agent. What is particular to a component is one
// sentence, its task below; everything else (the install command, how it is called, what it is not for)
// is read off its page in content.ts, so a prompt can never say something else than the docs.
// Not for the browser: it imports content.ts. A page gets its own prompt through site-data.ts, and
// scripts/ai-files.ts writes them all as files (/prompts/<component>.md).
import { needsOf, nothing, read } from '../../scripts/shown.ts'
import { SHADCN_VERSION, SITE_ORIGIN, installCommand, localizedPath, needsCommand, type L, type Locale } from '../site/i18n.ts'
import { AGENT_NAME } from './agents.ts'
import { CATALOG, REGISTRY, pageBySlug, type DocPage } from './content.ts'
import { langOf } from './lang.ts'
import { SCREENS } from './screens.ts'

/** What a person would ask for, with everything in it that an agent would otherwise have to guess: [English, Turkish]. */
const TASKS: Record<string, [en: string, tr: string]> = {
  // Buttons and tools
  button: ['Add a "Get started" glass button to the hero of my home page that links to my sign-up page.', 'Ana sayfamın üst bölümüne, kayıt sayfama giden bir "Başla" cam butonu ekle.'],
  'action-button': ['Add a Deploy button that shows "Deploying" while my deploy function runs and "Deployed" with a check once it is done.', 'Dağıtım fonksiyonum çalışırken "Dağıtılıyor", bitince onay işaretiyle "Dağıtıldı" diyen bir Dağıt butonu ekle.'],
  'slide-to-confirm': ['Put a "Slide to pay" control at the end of my checkout that runs my payment, and lets people try again if it fails.', 'Ödeme sayfamın sonuna, ödememi çalıştıran ve başarısız olursa yeniden denemeye izin veren bir "Ödemek için kaydır" kontrolü koy.'],
  'button-group': ['Put Reply, Archive and Delete for the open message into one group of glass icon buttons, each with a name for screen readers.', 'Açık iletinin Yanıtla, Arşivle ve Sil eylemlerini tek bir cam ikon butonu grubunda topla; her birinin ekran okuyucular için adı olsun.'],
  toggle: ['Add a Mute button to my call screen that stays pressed while the microphone is off.', 'Arama ekranıma, mikrofon kapalıyken basılı kalan bir Sessiz butonu ekle.'],
  'toggle-group': ['Add bold, italic and underline toggles over my text field, where any of them can be on together.', 'Metin alanımın üstüne kalın, italik ve altı çizili düğmeleri ekle; birkaçı aynı anda açık olabilsin.'],
  'split-button': ['Turn my Send button into one with a list behind a chevron: Send later and Send quietly.', 'Gönder butonumu, okunun arkasında Sonra gönder ve Sessiz gönder seçenekleri olan bir butona dönüştür.'],
  'copy-button': ['Add a button that copies the invite link and says so on itself, or says that it could not.', 'Davet bağlantısını kopyalayan ve bunu, ya da kopyalayamadığını, kendi üzerinde söyleyen bir buton ekle.'],
  'floating-action-button': ['Add a floating plus button to the corner of my notes screen that opens into New note, Photo and Voice memo.', 'Notlar ekranımın köşesine, Yeni not, Fotoğraf ve Sesli not olarak açılan yüzen bir artı butonu ekle.'],
  toolbar: ['Give my editor one toolbar with undo and redo, text styles, alignment and insert tools, that folds what does not fit into a menu.', 'Editörüme geri al ve yinele, yazı stilleri, hizalama ve ekleme araçları olan, sığmayanı bir menüye katlayan tek bir araç çubuğu ver.'],
  'action-bar': ['When rows of my list are ticked, show a bar at the foot of the window with how many, and Move, Export and Delete.', 'Listemin satırları işaretlenince pencerenin altında kaç tane olduğunu ve Taşı, Dışa aktar, Sil eylemlerini gösteren bir çubuk çıkar.'],
  // Finding one's way
  navbar: ['Build the top bar of my site: my logo, links to my pages with the current one marked, and a Sign in button; on a phone the links go into a menu.', 'Sitemin üst çubuğunu kur: logom, bulunduğum sayfası işaretli sayfa bağlantılarım ve bir Giriş yap butonu; telefonda bağlantılar bir menüye girsin.'],
  'navigation-menu': ['Give my site a menu where Products and Resources open panels of links with an icon and a line of text each, and Pricing is a plain link.', 'Siteme bir menü ver: Ürünler ve Kaynaklar, her biri ikonlu ve birer satır açıklamalı bağlantı panelleri açsın; Fiyatlar düz bir bağlantı olsun.'],
  sidebar: ['Build the sidebar of my app from my routes, in groups, with the current page marked; it folds to icons and is a sheet on a phone.', 'Uygulamamın kenar çubuğunu rotalarımdan, gruplar hâlinde ve bulunulan sayfa işaretli olarak kur; ikonlara katlansın, telefonda bir çekmece olsun.'],
  'tab-bar': ['Add a floating tab bar with Home, Search, Library and Profile to the phone layout of my app.', 'Uygulamamın telefon düzenine Ana sayfa, Ara, Kitaplık ve Profil olan yüzen bir sekme çubuğu ekle.'],
  tabs: ['Add Day, Week and Month tabs that switch the range of my chart.', 'Grafiğimin aralığını değiştiren Gün, Hafta ve Ay sekmeleri ekle.'],
  breadcrumb: ['Show where the open folder is: a link for each folder above it and its own name last, with my router\'s links.', 'Açık klasörün nerede olduğunu göster: üstündeki her klasör için, yönlendiricimin bağlantılarıyla birer bağlantı, en sonda kendi adı.'],
  'table-of-contents': ['Add a table of contents beside my articles that follows the heading being read.', 'Yazılarımın yanına, okunan başlığı izleyen bir içindekiler listesi ekle.'],
  pagination: ['Page my list of orders, 20 on a page, with real links so that a page can be shared.', 'Sipariş listemi sayfa başına 20 olacak şekilde sayfala; bir sayfa paylaşılabilsin diye gerçek bağlantılar kullan.'],
  stepper: ['Split my checkout into Address, Delivery and Payment, where Next checks the step before it goes on.', 'Ödeme akışımı Adres, Teslimat ve Ödeme adımlarına böl; İleri, devam etmeden önce adımı denetlesin.'],
  command: ['Add a command palette under ⌘K with going to each page, creating a project and switching the theme.', '⌘K altında her sayfaya gitmeyi, proje oluşturmayı ve temayı değiştirmeyi sunan bir komut paleti ekle.'],
  search: ['Add one search field that looks in my projects, files and people at once, each from its own request.', 'Projelerimde, dosyalarımda ve kişilerde aynı anda, her biri kendi isteğiyle arayan tek bir arama alanı ekle.'],
  // Forms and fields
  form: ['Build my sign-up form with name, email and password, where an email that is taken is said under its field.', 'Ad, e-posta ve parola alanlı kayıt formumu kur; kullanılan bir e-posta kendi alanının altında söylensin.'],
  field: ['Give every control on my settings page a label, a hint and an error message that are tied to it.', 'Ayarlar sayfamdaki her kontrole, ona bağlı bir etiket, ipucu ve hata iletisi ver.'],
  input: ['Add an email field to my newsletter section that can be cleared and says when the address is not valid.', 'Bülten bölümüme, temizlenebilen ve adres geçersizse bunu söyleyen bir e-posta alanı ekle.'],
  'input-group': ['Show the API key in a field with buttons in it to copy it and to make a new one.', 'API anahtarını, içinde kopyalama ve yenisini oluşturma butonları olan bir alanda göster.'],
  textarea: ['Add a message field to my contact form that starts at three lines and grows as people write.', 'İletişim formuma, üç satırla başlayıp yazıldıkça büyüyen bir ileti alanı ekle.'],
  'number-input': ['Add a guests field to my booking form, from 1 to 8, with minus and plus.', 'Rezervasyon formuma 1\'den 8\'e kadar, eksi ve artılı bir misafir sayısı alanı ekle.'],
  'password-input': ['Add a new-password field to my sign-up form that can be shown, with a strength meter and my rules.', 'Kayıt formuma, gösterilebilen, güç göstergesi ve kurallarım olan bir yeni parola alanı ekle.'],
  'phone-input': ['Add a phone number field that starts at the visitor\'s country and gives me the number in international form.', 'Ziyaretçinin ülkesiyle başlayan ve numarayı bana uluslararası biçimde veren bir telefon alanı ekle.'],
  'otp-input': ['Build the step where people type the 6-digit code from their email, sent as soon as it is whole.', 'İnsanların e-postalarındaki 6 haneli kodu yazdığı, tamamlanır tamamlanmaz gönderilen adımı kur.'],
  'tags-input': ['Add a tags field to my post editor, up to five, with the tags I already use as suggestions.', 'Gönderi editörüme, en çok beş etiketlik ve zaten kullandığım etiketleri öneren bir etiket alanı ekle.'],
  'editable-text': ['Make the title of my project editable where it stands, saved on Enter and put back on Escape.', 'Projemin başlığını durduğu yerde düzenlenebilir yap; Enter kaydetsin, Escape geri alsın.'],
  'rich-text-editor': ['Add an editor for posts with headings, lists, quotes and links, and show the saved text on the post\'s page.', 'Gönderiler için başlık, liste, alıntı ve bağlantı destekli bir editör ekle; kaydedilen metni gönderi sayfasında göster.'],
  'file-upload': ['Add a place to drop receipts, PDF or images up to 10 MB, that uploads each one and shows how far it is.', 'Fişlerin bırakılacağı bir yer ekle: 10 MB\'a kadar PDF ya da görsel; her birini yüklesin ve ne kadar ilerlediğini göstersin.'],
  'image-cropper': ['Let people crop their profile picture to a square before it is uploaded.', 'İnsanlar profil resimlerini yüklemeden önce kare olarak kırpabilsin.'],
  'signature-pad': ['Add a signature to the end of my delivery form, required, and sent with it as a picture.', 'Teslimat formumun sonuna, zorunlu olan ve formla birlikte resim olarak gönderilen bir imza ekle.'],
  // Choosing
  switch: ['Add a switch for email notifications to my settings that saves at once and goes back if saving fails.', 'Ayarlarıma, hemen kaydeden ve kayıt başarısız olursa eski hâline dönen bir e-posta bildirimleri anahtarı ekle.'],
  checkbox: ['Add an "I accept the terms" checkbox to my form, without which it cannot be sent.', 'Formuma, işaretlenmeden formun gönderilemediği bir "Koşulları kabul ediyorum" kutusu ekle.'],
  'radio-group': ['Ask for the delivery in my checkout: Standard, Express or Pick-up, one of them, with a line about each.', 'Ödeme sayfamda teslimatı sor: Standart, Hızlı ya da Mağazadan teslim; tek seçim, her birine bir satır açıklama.'],
  'choice-card': ['Show my three plans as cards to choose from, each with its price and what is in it.', 'Üç planımı, her biri fiyatı ve içeriğiyle, aralarından seçilen kartlar olarak göster.'],
  select: ['Add a currency select to my settings with my list of currencies.', 'Ayarlarıma, para birimi listemle bir para birimi seçimi ekle.'],
  'native-select': ['Add a country select to my address form that opens the phone\'s own list and works before scripts load.', 'Adres formuma, telefonun kendi listesini açan ve betikler yüklenmeden çalışan bir ülke seçimi ekle.'],
  combobox: ['Add a customer field that finds people by name from my API as I type.', 'Yazdıkça kişileri API\'mden adıyla bulan bir müşteri alanı ekle.'],
  'multi-select': ['Let people put several team members on a task, from a list they can search.', 'İnsanlar bir göreve, içinde arama yapabildikleri bir listeden birkaç ekip üyesi atayabilsin.'],
  listbox: ['Show my folders as a list that stays in view, where the chosen one decides which notes are shown.', 'Klasörlerimi hep görünen bir liste olarak göster; hangi notların görüneceğini seçilen klasör belirlesin.'],
  'tree-view': ['Show the files of the project as a tree with folders that open, where a file can be chosen and renamed.', 'Projenin dosyalarını, klasörleri açılan, dosyaları seçilip yeniden adlandırılabilen bir ağaç olarak göster.'],
  slider: ['Add a volume slider from 0 to 100 to my player.', 'Oynatıcıma 0\'dan 100\'e bir ses kaydırıcısı ekle.'],
  knob: ['Add knobs for gain, bass and treble to my audio settings, side by side.', 'Ses ayarlarıma yan yana kazanç, bas ve tiz düğmeleri ekle.'],
  'color-picker': ['Let people choose a colour for a label, from my swatches or any other, and keep it as hex.', 'İnsanlar bir etiket için hazır renklerimden ya da başka herhangi bir renk seçebilsin; değeri hex olarak tut.'],
  rating: ['Ask for a rating of one to five stars after an order, and show the average beside the product\'s name.', 'Siparişten sonra bir ile beş yıldız arası puan iste ve ortalamayı ürün adının yanında göster.'],
  'emoji-picker': ['Let people react to a post with an emoji, and show the reactions with their counts.', 'İnsanlar bir gönderiye emojiyle tepki verebilsin; tepkileri sayılarıyla göster.'],
  // Dates and times
  calendar: ['Show a month where people choose the day of their visit, with the days we are closed turned off.', 'İnsanların ziyaret günlerini seçtiği bir ay göster; kapalı olduğumuz günler seçilemesin.'],
  'date-picker': ['Add a due date to my task form that can be typed or picked, and cannot be in the past.', 'Görev formuma, yazılabilen ya da seçilebilen ve geçmişte olamayan bir bitiş tarihi ekle.'],
  'date-range-picker': ['Add the dates of a stay to my booking form, arrival and departure, two nights at least.', 'Rezervasyon formuma giriş ve çıkış olarak, en az iki gecelik bir konaklama tarihi ekle.'],
  'time-picker': ['Add a pick-up time to my order form, every half hour from 09:00 to 18:00.', 'Sipariş formuma 09:00 ile 18:00 arasında yarım saatte bir olmak üzere bir teslim alma saati ekle.'],
  'date-reel': ['Add wheels for a day and a time to my "Send later" sheet, in steps of 5 minutes, never in the past.', '"Sonra gönder" çekmeceme, 5 dakikalık adımlarla ve hiç geçmişe gitmeyen gün ve saat tekerlekleri ekle.'],
  'event-calendar': ['Show my bookings on a week, where they can be moved and made longer by hand and the change is saved.', 'Rezervasyonlarımı bir hafta üzerinde göster; elle taşınıp uzatılabilsinler ve değişiklik kaydedilsin.'],
  // What opens
  'dropdown-menu': ['Put Rename, Duplicate and Delete behind the three dots of my project card.', 'Proje kartımın üç noktasının arkasına Yeniden adlandır, Çoğalt ve Sil eylemlerini koy.'],
  menu: ['Add a View menu with columns that can be shown or hidden, one of three densities, and an Export submenu.', 'Gösterilip gizlenebilen sütunları, üç yoğunluktan birini ve bir Dışa aktar alt menüsünü sunan bir Görünüm menüsü ekle.'],
  'context-menu': ['Add a right-click menu to the files in my list: Open, Rename, Move and Delete, which are also in a visible menu.', 'Listemdeki dosyalara bir sağ tık menüsü ekle: Aç, Yeniden adlandır, Taşı ve Sil; bunlar görünür bir menüde de olsun.'],
  menubar: ['Add a menu bar to my editor with File, Edit and View, their commands and their shortcuts.', 'Editörüme Dosya, Düzen ve Görünüm menüleri, komutları ve kısayollarıyla bir menü çubuğu ekle.'],
  popover: ['Let a Remind me button open into a small surface with three times to choose from and a field for another.', 'Bana hatırlat butonu, üç hazır saat ve başka bir saat için bir alan olan küçük bir yüzeye açılsın.'],
  tooltip: ['Give every icon button in my app a tooltip with its name, and its shortcut where it has one.', 'Uygulamamdaki her ikon butonuna adını, varsa kısayolunu söyleyen bir ipucu ver.'],
  'hover-card': ['Show a person\'s picture, role and team when the pointer rests on their name in my list.', 'Listemde imleç birinin adının üstünde durunca resmini, görevini ve ekibini göster.'],
  popconfirm: ['Ask before a row of my table is deleted, right at its Delete button, and wait until it is gone.', 'Tablomun bir satırı silinmeden önce hemen Sil butonunun yanında sor ve silinene kadar bekle.'],
  dialog: ['Add a dialog to rename a project, with one field, Cancel and Rename, that closes once it is saved.', 'Bir projeyi yeniden adlandırmak için tek alanlı, Vazgeç ve Yeniden adlandır butonlu, kaydedilince kapanan bir iletişim kutusu ekle.'],
  sheet: ['Put the filters of my shop into a sheet that comes from the side, and from below on a phone.', 'Mağazamın filtrelerini yandan, telefonda ise alttan gelen bir çekmeceye koy.'],
  'floating-window': ['Keep my notes in a small window over the page that can be moved, resized and folded away.', 'Notlarımı sayfanın üstünde taşınabilen, boyutu değişebilen ve katlanabilen küçük bir pencerede tut.'],
  lightbox: ['Let the pictures of my gallery open large, one after another, with their captions.', 'Galerimdeki resimler alt yazılarıyla, birbiri ardına büyük açılsın.'],
  tour: ['Show new people round my dashboard in four steps, once, with a way to skip it and to see it again.', 'Yeni gelenlere panelimi bir kereliğine dört adımda gezdir; atlanabilsin ve yeniden izlenebilsin.'],
  // News and waiting
  toast: ['Show a toast when a note is archived, with Undo, and one when saving fails.', 'Bir not arşivlenince Geri al seçenekli, kayıt başarısız olunca da ayrı bir bildirim göster.'],
  alert: ['Show on the billing page that the last payment failed, with a button to update the card.', 'Faturalandırma sayfasında son ödemenin başarısız olduğunu, kartı güncelleme butonuyla birlikte göster.'],
  banner: ['Announce my new release across the top of the site, with a link, and keep it closed for whoever closes it.', 'Yeni sürümümü sitenin üstünde bir bağlantıyla duyur; kapatan için kapalı kalsın.'],
  'empty-state': ['When there are no projects yet, say so in the empty list, with a button to create the first one.', 'Henüz proje yokken bunu boş listede, ilkini oluşturma butonuyla birlikte söyle.'],
  progress: ['Show how far my export has come, and that it is running while the length is not known yet.', 'Dışa aktarmamın ne kadar ilerlediğini, uzunluk henüz bilinmezken de sürdüğünü göster.'],
  'progress-circle': ['Show today\'s steps against the goal as a ring, with the number in its middle.', 'Bugünkü adımları hedefe göre, ortasında sayı olan bir halka olarak göster.'],
  'top-loading-bar': ['Show a loading line at the top of the page whenever my router goes from one page to the next.', 'Yönlendiricim bir sayfadan diğerine her geçtiğinde sayfanın üstünde bir yükleme çizgisi göster.'],
  spinner: ['Show a small spinner beside "Searching" while my search runs, but not when it is done in an instant.', 'Aramam sürerken "Aranıyor" yazısının yanında küçük bir yükleniyor simgesi göster; bir anda biterse hiç gösterme.'],
  skeleton: ['Stand in for my product cards while they load, in their shape, so that nothing jumps.', 'Ürün kartlarım yüklenirken, hiçbir şey zıplamasın diye yerlerini aynı biçimde tut.'],
  'status-dot': ['Show whether each of my services is running, slow or down, with a word beside the dot.', 'Her servisimin çalıştığını, yavaş ya da kapalı olduğunu noktanın yanında bir sözcükle göster.'],
  badge: ['Mark the new feature on my pricing card with a "New" badge.', 'Fiyat kartımdaki yeni özelliği "Yeni" rozetiyle işaretle.'],
  // Lists and figures
  table: ['Show my invoices in a table with number, date, customer and amount, that reads well on a phone.', 'Faturalarımı numara, tarih, müşteri ve tutar sütunlu, telefonda da iyi okunan bir tabloda göster.'],
  'data-table': ['Build the orders page: a table that sorts, searches, picks rows and pages through my data.', 'Siparişler sayfasını kur: sıralanan, aranan, satırları seçilen ve verilerimi sayfalayan bir tablo.'],
  filters: ['Let people narrow the orders by status, amount and date, and keep the conditions in the address.', 'İnsanlar siparişleri durum, tutar ve tarihe göre daraltabilsin; koşullar adreste tutulsun.'],
  item: ['Show my messages as a list of rows with sender, first line and time, where a row can be archived or deleted.', 'İletilerimi gönderen, ilk satır ve saatle satırlar hâlinde listele; bir satır arşivlenebilsin ya da silinebilsin.'],
  'description-list': ['Show the details of an order: number, customer, address, delivery and total, with the number easy to copy.', 'Bir siparişin ayrıntılarını göster: kolayca kopyalanan numara, müşteri, adres, teslimat ve toplam.'],
  timeline: ['Show where a parcel is: ordered, packed, on its way and delivered, each with its time.', 'Bir kolinin nerede olduğunu göster: sipariş edildi, paketlendi, yolda, teslim edildi; her biri saatiyle.'],
  'sortable-list': ['Let people put their tasks in order by hand, with a finger and with the keyboard, and save the order.', 'İnsanlar görevlerini parmakla ve klavyeyle elle sıralayabilsin; sıra kaydedilsin.'],
  kanban: ['Build a board of my tasks with To do, Doing and Done, where moving a card saves its new state.', 'Görevlerim için Yapılacak, Yapılıyor ve Bitti sütunlu bir pano kur; kart taşınınca yeni durumu kaydedilsin.'],
  chart: ['Plot the visits of the last 30 days as a line, with last month behind it.', 'Son 30 günün ziyaretlerini, arkasında geçen ay olan bir çizgi olarak çiz.'],
  stat: ['Show revenue, orders and refunds of this month at the top of my dashboard, each against last month.', 'Panelimin üstünde bu ayın gelirini, siparişlerini ve iadelerini, her birini geçen ayla karşılaştırarak göster.'],
  'number-ticker': ['Count down to the opening day on my launch page.', 'Tanıtım sayfamda açılış gününe kadar geri say.'],
  // Content and layout
  card: ['Put a weather card over the photo on my home screen, with the city, the temperature and a line for today.', 'Ana ekranımdaki fotoğrafın üstüne şehir, sıcaklık ve bugün için bir satır olan bir hava durumu kartı koy.'],
  avatar: ['Show the signed-in person\'s picture in the header, with their initials until it is there.', 'Oturum açan kişinin resmini üst bölümde göster; gelene kadar baş harfleri dursun.'],
  'avatar-group': ['Show who is in each project: four faces and a number for the rest.', 'Her projede kimlerin olduğunu göster: dört yüz ve kalanlar için bir sayı.'],
  chip: ['Add filter chips over my list, Unread, Starred and With files, that can be on together.', 'Listemin üstüne birlikte açık olabilen Okunmamış, Yıldızlı ve Dosyalı filtre çipleri ekle.'],
  kbd: ['List the keyboard shortcuts of my app, with the right keys for a Mac and for Windows.', 'Uygulamamın klavye kısayollarını Mac ve Windows için doğru tuşlarla listele.'],
  separator: ['Part "Sign in with email" from "Continue with Google" with a line that says "or".', '"E-postayla giriş yap" ile "Google ile devam et" arasını "ya da" yazan bir çizgiyle ayır.'],
  typography: ['Style the Markdown of my blog posts: headings, lists, quotes, code and pictures.', 'Blog yazılarımın Markdown\'ını biçimlendir: başlıklar, listeler, alıntılar, kod ve resimler.'],
  'code-block': ['Show the code in my docs with colours, line numbers and a copy button, and install commands in tabs for npm and pnpm.', 'Dokümanlarımdaki kodu renkler, satır numaraları ve kopyalama butonuyla, kurulum komutlarını npm ve pnpm sekmeleriyle göster.'],
  'qr-code': ['Show a QR code for the invite link, with my logo in its middle, that can be saved for print.', 'Davet bağlantısı için ortasında logom olan ve baskı için kaydedilebilen bir QR kodu göster.'],
  marquee: ['Let the logos of my customers pass by under the hero of my landing page.', 'Müşterilerimin logoları tanıtım sayfamın üst bölümünün altından akıp geçsin.'],
  accordion: ['Add the frequently asked questions to my pricing page, opened one at a time.', 'Fiyat sayfama, birer birer açılan sık sorulan soruları ekle.'],
  collapsible: ['Hide the advanced settings of my form behind one row that opens.', 'Formumun gelişmiş ayarlarını, açılan tek bir satırın arkasına sakla.'],
  'scroll-area': ['Give my list of notifications a box of its own that scrolls, with a fade where there is more.', 'Bildirim listeme, devamı olan yerde solan ve kendi içinde kayan bir kutu ver.'],
  'resizable-panels': ['Put my list of mails beside the open one, with a line between them that can be dragged and is remembered.', 'E-posta listemi açık iletinin yanına koy; aralarındaki çizgi sürüklenebilsin ve yeri hatırlansın.'],
  'aspect-ratio': ['Keep the place of the cover pictures on my cards while they load, all 16 by 9.', 'Kartlarımdaki kapak resimlerinin yerini yüklenirken 16\'ya 9 olarak koru.'],
  'compare-slider': ['Show the photo before and after the edit, with a line to drag between the two.', 'Fotoğrafın düzenlemeden önceki ve sonraki hâlini, aralarında sürüklenen bir çizgiyle göster.'],
  sweep: ['Turn the whole page behind a band of colour when someone presses Open the app, and show the dashboard behind it.', 'Biri Uygulamayı aç butonuna basınca bütün sayfayı bir renk bandının arkasında çevir ve ardında paneli göster.'],
  // Media and conversation
  'video-player': ['Show my product film with its poster, captions, speed and full screen.', 'Ürün filmimi kapak resmi, altyazı, hız ve tam ekranla göster.'],
  'audio-player': ['Play the episodes of my podcast, with cover, name and a bar one can drag.', 'Podcast\'imin bölümlerini kapağı, adı ve sürüklenebilen bir çubukla çal.'],
  'voice-input': ['Let people record a voice message in my chat, and send it or throw it away.', 'İnsanlar sohbetimde sesli mesaj kaydedebilsin; göndersin ya da silsin.'],
  'message-scroller': ['Build the scrolling part of my chat: it follows new messages at the end, and loads older ones at the top.', 'Sohbetimin kayan bölümünü kur: sondayken yeni iletileri izlesin, yukarıda eskileri yüklesin.'],
  message: ['Show the conversation with my assistant: my questions as bubbles, its answers as text that appears while it is written.', 'Asistanımla konuşmayı göster: sorularım balon, yanıtları yazıldıkça beliren düz metin olsun.'],
  marker: ['Put the day between the messages of my chat, and a line where the unread ones begin.', 'Sohbetimin iletileri arasına günü, okunmamışların başladığı yere de bir çizgi koy.'],
  attachment: ['Show the files and pictures somebody is about to send over the message field, each with its progress and a way to remove it.', 'Gönderilmek üzere olan dosya ve resimleri ileti alanının üstünde, ilerlemesi ve kaldırma seçeneğiyle göster.'],
  'prompt-input': ['Build the message box of my assistant, with files, a choice of models and a Stop button while it answers.', 'Asistanımın ileti kutusunu dosyalar, model seçimi ve yanıt verirken bir Durdur butonuyla kur.'],
  questionnaire: ['Ask new people three questions on their first day, one at a time, and hand me all the answers at the end.', 'Yeni gelenlere ilk günlerinde birer birer üç soru sor ve sonunda bütün yanıtları bana ver.'],
  trace: ['Show what my assistant did before it answered: its searches and tool calls, folded into one line once it is done.', 'Asistanımın yanıtlamadan önce ne yaptığını göster: aramaları ve araç çağrıları, bitince tek satıra katlansın.'],
}

/** How the component is called, from its page: the first piece of code under Usage. */
const usageOf = (page: DocPage) => {
  const from = page.blocks.findIndex((b) => b.type === 'h' && b.text.en === 'Usage')
  return page.blocks.slice(from).find((b): b is { type: 'code'; code: string } => b.type === 'code' && typeof b.code === 'string' && langOf(b.title) === 'tsx')
}

const WORDS = {
  en: {
    use: (name: string) => `Use ${name} from Liquid Glass UI. It is installed as real files: do not write a version of your own.`,
    read: (url: string, slug: string) => `Read its page first: ${url} (or \`get_component\` "${slug}" of the ${AGENT_NAME} MCP server).`,
    init: 'It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:',
    install: 'Install it, with what this code needs besides:',
    call: 'Call it like this. Names, texts and data are samples: write mine.',
    not: 'If I turn out to need one of these, use that instead and tell me:',
    rules: ['Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.', 'Import from the component\'s own file, as above.', 'Fit my project: its routes, data, language and the way its code is written.'],
    done: 'You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.',
  },
  tr: {
    use: (name: string) => `Liquid Glass UI'dan ${name} bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.`,
    read: (url: string, slug: string) => `Önce sayfasını oku: ${url} (ya da ${AGENT_NAME} MCP sunucusunun \`get_component\` aracı, "${slug}").`,
    init: 'React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:',
    install: 'Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:',
    call: 'Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.',
    not: 'Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:',
    rules: ['`components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop\'lar ve `className` ile değiştir.', 'Yukarıdaki gibi, bileşenin kendi dosyasından import et.', 'Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.'],
    done: 'Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.',
  },
} as const

/** The task alone: what the page's own prompt begins with, and what a landing page may show. */
export const taskFor = (slug: string, locale: Locale) => {
  const task = TASKS[slug]
  if (!task) throw new Error(`[prompts] no task for ${slug}: write one in src/docs/prompts.ts, in both languages`)
  return task[locale === 'tr' ? 1 : 0]
}

/** The whole prompt for a component, as plain Markdown. A harness that calls skills by name gets its `call` (agents.ts) and a space put before it. */
export function promptFor(slug: string, locale: Locale): string {
  const page = pageBySlug(slug)
  const item = page?.blocks.find((b) => b.type === 'install')?.item
  const usage = page && usageOf(page)
  if (!page?.name || !item || !usage) throw new Error(`[prompts] ${slug} has no name, install command or Usage code`)
  const w = WORDS[locale]
  // One run brings the component and whatever else the code is made of; `--overwrite`, or the CLI stops to ask.
  const more = needsOf([usage.code], { items: [item], packages: [] })
  const commands = nothing(more) ? [installCommand(item)] : needsCommand({ items: [item, ...more.items], packages: more.packages })
  const avoid = page.blocks.flatMap((b) => (b.type === 'when' ? b.avoid : [])) as L[]
  const steps = [
    w.read(`${SITE_ORIGIN}${localizedPath(`/docs/${slug}`, 'en')}.md`, slug),
    `${w.init}\n\n   \`\`\`bash\n   npx shadcn@${SHADCN_VERSION} init -d\n   \`\`\``,
    `${w.install}\n\n   \`\`\`bash\n${commands.map((c) => `   ${c.includes(' add http') ? `${c} --overwrite` : c}`).join('\n')}\n   \`\`\``,
    `${w.call}\n\n   \`\`\`tsx\n${usage.code
      .split('\n')
      .map((line) => (line ? `   ${line}` : ''))
      .join('\n')}\n   \`\`\``,
  ]
  return [
    taskFor(slug, locale),
    w.use(`\`${page.name}\``),
    steps.map((s, i) => `${i + 1}. ${s}`).join('\n\n'),
    ...(avoid.length ? [`${w.not}\n${avoid.map((a) => `- ${a[locale]}`).join('\n')}`] : []),
    w.rules.map((r) => `- ${r}`).join('\n'),
    w.done,
  ].join('\n\n')
}

// The screens name components, or a part of one: a name its file exports.
const KIT = REGISTRY.flatMap((i) => i.entries).map(read).join('\n')
for (const s of SCREENS) for (const name of s.use) if (!new RegExp(`^export (?:const|function) ${name}\\b|^export \\{[^}]*\\b${name}\\b`, 'm').test(KIT)) throw new Error(`[prompts] ${s.id}: ${name} is no component`)
// A component without a task, or a task without its component, stops the build.
for (const p of CATALOG) taskFor(p.slug, 'en')
for (const slug of Object.keys(TASKS)) if (!CATALOG.some((p) => p.slug === slug)) throw new Error(`[prompts] a task for ${slug}, which is no component`)
