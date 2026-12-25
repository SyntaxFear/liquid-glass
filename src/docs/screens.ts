// Prompts for whole screens: the Prompts page and `build_screen` of the MCP server.
// Plain data and one function; content.ts reads it, so it imports nothing of content.ts. (prompts.ts
// checks that every component named here is one.)
import { SITE_ORIGIN, type L, type Locale } from '../site/i18n.ts'
import { AGENT_NAME } from './agents.ts'

const t = (en: string, tr: string): L => ({ en, tr })

export type Screen = {
  id: string
  title: L
  /** What is asked for, in a sentence. */
  ask: L
  /** What is on it, the important first. */
  parts: L[]
  /** The components it is likely made of, by the name they are imported by. */
  use: string[]
}

export const SCREENS: Screen[] = [
  {
    id: 'settings',
    title: t('A settings page', 'Bir ayarlar sayfası'),
    ask: t('Build the settings page of my app.', 'Uygulamamın ayarlar sayfasını kur.'),
    parts: [
      t('Profile: picture, name and email, with one Save button that shows it is saving and that it has saved.', 'Profil: resim, ad ve e-posta; kaydederken ve kaydettiğinde bunu gösteren tek bir Kaydet butonu.'),
      t('Notifications: a switch for each kind, which saves at once.', 'Bildirimler: her tür için hemen kaydeden bir anahtar.'),
      t('Appearance: light, dark or like the system.', 'Görünüm: açık, koyu ya da sistemdeki gibi.'),
      t('Delete account, last and apart, which asks before it does.', 'Hesabı sil: en sonda, ayrı ve yapmadan önce soran.'),
    ],
    use: ['GlassPanel', 'GlassForm', 'GlassField', 'GlassInput', 'GlassAvatar', 'Switch', 'GlassTabs', 'GlassActionButton', 'GlassDialog', 'GlassToast'],
  },
  {
    id: 'dashboard',
    title: t('A dashboard', 'Bir panel'),
    ask: t('Build the first screen of my dashboard.', 'Panelimin ilk ekranını kur.'),
    parts: [
      t('Four figures of this month, each against the last.', 'Bu ayın dört rakamı, her biri geçen ayla karşılaştırmalı.'),
      t('One chart, with tabs for its range.', 'Aralığı sekmelerle seçilen tek bir grafik.'),
      t('The ten newest orders, each opening its own page.', 'Her biri kendi sayfasını açan en yeni on sipariş.'),
      t('A sidebar with my pages, which is a sheet on a phone.', 'Sayfalarımla bir kenar çubuğu; telefonda bir çekmece.'),
    ],
    use: ['GlassSidebar', 'GlassStat', 'GlassChart', 'GlassTabs', 'GlassTable', 'GlassSkeleton', 'GlassEmptyState'],
  },
  {
    id: 'sign-in',
    title: t('Sign-in', 'Giriş'),
    ask: t('Build the sign-in and sign-up of my app.', 'Uygulamamın giriş ve kayıt ekranını kur.'),
    parts: [
      t('Email and password, with the message of an error under its field.', 'E-posta ve parola; hata iletisi kendi alanının altında.'),
      t('For a new account, my rules for the password and how strong it is.', 'Yeni hesapta parola kurallarım ve parolanın gücü.'),
      t('Then a code of 6 digits from the email, which can be sent again after 30 seconds.', 'Ardından e-postadan 6 haneli bir kod; 30 saniye sonra yeniden gönderilebilen.'),
      t('Continue with Google, parted from the rest.', 'Geri kalandan ayrılmış bir Google ile devam et.'),
    ],
    use: ['GlassPanel', 'GlassForm', 'GlassField', 'GlassInput', 'GlassPasswordInput', 'GlassOtpInput', 'GlassSeparator', 'GlassButton'],
  },
  {
    id: 'orders',
    title: t('A list of records', 'Bir kayıt listesi'),
    ask: t('Build the page with all my orders.', 'Bütün siparişlerimin sayfasını kur.'),
    parts: [
      t('A table that sorts, with 25 rows on a page.', 'Sıralanan, sayfasında 25 satır olan bir tablo.'),
      t('Filters for status, amount and date, kept in the address, so that a view can be shared.', 'Durum, tutar ve tarih filtreleri; bir görünüm paylaşılabilsin diye adreste tutulan.'),
      t('With rows chosen: export them, or mark them as sent.', 'Satırlar seçiliyken: dışa aktar ya da gönderildi olarak işaretle.'),
      t('One order opens at the side, without leaving the list.', 'Bir sipariş, listeden çıkmadan yanda açılır.'),
    ],
    use: ['GlassDataTable', 'GlassFilters', 'GlassActionBar', 'GlassSheet', 'GlassDescriptionList', 'GlassStatusDot', 'GlassEmptyState'],
  },
  {
    id: 'checkout',
    title: t('A checkout', 'Bir ödeme akışı'),
    ask: t('Build the checkout of my shop.', 'Mağazamın ödeme akışını kur.'),
    parts: [
      t('Three steps: address, delivery, payment. A step is checked before the next one opens.', 'Üç adım: adres, teslimat, ödeme. Bir adım, sonraki açılmadan önce denetlenir.'),
      t('Delivery is chosen from cards with a price and a day.', 'Teslimat, fiyatı ve günü yazan kartlardan seçilir.'),
      t('The total stays in view and follows every choice.', 'Toplam hep görünür ve her seçimi izler.'),
      t('Paying is a slide, and says when it failed and why.', 'Ödeme kaydırarak yapılır; başarısız olursa bunu ve nedenini söyler.'),
    ],
    use: ['GlassStepper', 'GlassForm', 'GlassField', 'GlassInput', 'GlassPhoneInput', 'GlassNativeSelect', 'GlassChoiceCard', 'GlassDescriptionList', 'GlassSlideToConfirm', 'GlassAlert'],
  },
  {
    id: 'assistant',
    title: t('A chat with an assistant', 'Bir asistanla sohbet'),
    ask: t('Build the chat of my AI assistant.', 'Yapay zekâ asistanımın sohbetini kur.'),
    parts: [
      t('My questions as bubbles, its answers as plain text that appears while it is written.', 'Sorularım balon, yanıtları yazıldıkça beliren düz metin.'),
      t('What it did before it answered, folded into one line.', 'Yanıtlamadan önce ne yaptığı, tek satıra katlanmış.'),
      t('A message box with files, a choice of models, and Stop while it answers.', 'Dosyalar, model seçimi ve yanıt verirken Durdur olan bir ileti kutusu.'),
      t('The list follows the answer, and stays where I am when I scroll up.', 'Liste yanıtı izler; yukarı kaydırdığımda olduğum yerde kalır.'),
    ],
    use: ['GlassMessageScroller', 'GlassMessage', 'GlassProse', 'GlassCodeBlock', 'GlassTrace', 'GlassPromptInput', 'GlassAttachment', 'GlassMarker'],
  },
  {
    id: 'landing',
    title: t('A landing page', 'Bir tanıtım sayfası'),
    ask: t('Build the landing page of my product.', 'Ürünümün tanıtım sayfasını kur.'),
    parts: [
      t('A top bar with my logo, three links and one button.', 'Logom, üç bağlantı ve tek bir buton olan bir üst çubuk.'),
      t('One sentence that says what it is, one button, and a picture of it behind the glass.', 'Ne olduğunu söyleyen tek cümle, tek buton ve camın arkasında bir resmi.'),
      t('Three things it does, each with a picture; no icons in circles.', 'Yaptığı üç şey, her biri bir resimle; daire içinde ikon yok.'),
      t('Prices, questions and a footer.', 'Fiyatlar, sorular ve bir alt bölüm.'),
    ],
    use: ['GlassNavbar', 'GlassButton', 'GlassImage', 'GlassChoiceCard', 'GlassAccordion', 'GlassMarquee'],
  },
  {
    id: 'replace',
    title: t('Glass for the controls you have', 'Elindeki kontrollere cam'),
    ask: t('Replace the controls on one of my pages with Liquid Glass ones. The page is: (its file or address).', 'Sayfalarımdan birindeki kontrolleri Liquid Glass bileşenleriyle değiştir. Sayfa: (dosyası ya da adresi).'),
    parts: [
      t('First list what is there and what takes its place, and show me the list before you change anything.', 'Önce orada ne olduğunu ve yerine neyin geleceğini listele; bir şeyi değiştirmeden listeyi bana göster.'),
      t('What a control does, its names and its tests stay as they are.', 'Kontrollerin yaptığı iş, adları ve testleri olduğu gibi kalır.'),
      t('Panels and texts stay plain; not everything has to be glass.', 'Paneller ve metinler sade kalır; her şey cam olmak zorunda değil.'),
    ],
    use: [],
  },
  {
    id: 'review',
    title: t('A second look', 'İkinci bir bakış'),
    ask: t('Look over how my app uses Liquid Glass UI, and tell me what to change. Change nothing yet.', 'Uygulamamın Liquid Glass UI\'ı nasıl kullandığına bak ve neyin değişmesi gerektiğini söyle. Henüz hiçbir şeyi değiştirme.'),
    parts: [
      t('Files in `components/liquid-glass/` that are no longer as they were installed.', '`components/liquid-glass/` içinde artık kurulduğu gibi olmayan dosyalar.'),
      t('Controls written by hand that the kit has.', 'Kitte olduğu hâlde elle yazılmış kontroller.'),
      t('Glass on glass, two heights in one row, icons without a name, buttons closer than 8 px.', 'Cam üstünde cam, tek satırda iki boy, adı olmayan ikonlar, 8 px\'ten yakın butonlar.'),
      t('What fails with the keyboard, in dark mode, or 390 px wide.', 'Klavyeyle, koyu temada ya da 390 px genişliğinde çalışmayanlar.'),
    ],
    use: [],
  },
]

const WORDS = {
  en: {
    kit: 'Use the components of Liquid Glass UI for the controls. They are installed as real files: do not write glass of your own.',
    parts: 'What matters:',
    read: `Before you write anything, read ${SITE_ORIGIN}/docs/layout.md (or \`get_guide\` "layout" of the ${AGENT_NAME} MCP server), and the page of each component you use: ${SITE_ORIGIN}/docs/<component>.md (or \`get_component\`). All of them are listed in ${SITE_ORIGIN}/llms.txt.`,
    likely: (names: string) => `Likely the right ones: ${names}. Take others where they fit better.`,
    rules: ['Install with the command on the page, `--overwrite` at its end, all in one run.', 'Never edit the files in `components/liquid-glass/`.', 'Glass is for the controls. Content rests on one quiet panel, and glass never lies on glass.', 'One height in a row of controls. 8 px or more between two glass buttons.', 'Use my data, routes and words. Where one is missing, ask me instead of inventing it.', 'Show what is seen while something loads, when there is nothing, and when it fails.'],
    done: 'You are done when the project type-checks and builds, everything can be reached and used with the keyboard, and it looks right in light and dark, and 390 px wide. Then tell me in a few lines what you did.',
  },
  tr: {
    kit: 'Kontroller için Liquid Glass UI bileşenlerini kullan. Gerçek dosyalar olarak kurulurlar: kendi camını yazma.',
    parts: 'Önemli olanlar:',
    read: `Bir şey yazmadan önce ${SITE_ORIGIN}/docs/layout.md sayfasını (ya da ${AGENT_NAME} MCP sunucusunun \`get_guide\` aracını, "layout") ve kullandığın her bileşenin sayfasını oku: ${SITE_ORIGIN}/docs/<bileşen>.md (ya da \`get_component\`). Hepsi ${SITE_ORIGIN}/llms.txt içinde listeli.`,
    likely: (names: string) => `Muhtemelen doğru olanlar: ${names}. Daha uygun olan yerde başkalarını al.`,
    rules: ['Sayfadaki komutla, sonuna `--overwrite` ekleyerek, hepsini tek seferde kur.', '`components/liquid-glass/` içindeki dosyaları asla düzenleme.', 'Cam kontroller içindir. İçerik tek bir sakin panelin üstünde durur, cam asla camın üstüne gelmez.', 'Bir kontrol satırında tek boy. İki cam buton arasında en az 8 px.', 'Benim verilerimi, rotalarımı ve sözcüklerimi kullan. Eksik olanı uydurmak yerine bana sor.', 'Yüklenirken, hiçbir şey yokken ve başarısız olunca ne görüneceğini de yap.'],
    done: 'Proje tip denetiminden geçip derlendiğinde, her şeye klavyeyle ulaşılıp kullanılabildiğinde ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra ne yaptığını birkaç satırda anlat.',
  },
} as const

const inWords = (names: string[], locale: Locale) => new Intl.ListFormat(locale === 'en' ? 'en-GB' : locale).format(names.map((n) => `\`${n}\``))

/** The whole prompt, in one language. `ask` in place of the screen's own: what somebody has written. */
export function screenPrompt({ ask, parts, use }: Pick<Screen, 'ask' | 'parts' | 'use'>, locale: Locale): string {
  const w = WORDS[locale]
  return [
    ask[locale],
    ...(parts.length ? [`${w.parts}\n${parts.map((p) => `- ${p[locale]}`).join('\n')}`] : []),
    w.kit,
    ...(use.length ? [w.likely(inWords(use, locale))] : []),
    w.read,
    w.rules.map((r) => `- ${r}`).join('\n'),
    w.done,
  ].join('\n\n')
}
