// Finds a component by what somebody needs it for, in their own words. The English is the MCP
// server's own finder; this adds what a person at a keyboard needs: a word that is only half
// written, a slip of a letter, and Turkish, whose words grow at their end.
import type { Need } from '@/docs/site-data'

import { finder } from '../../../mcp/find.ts'

const LETTERS: Record<string, string> = { ı: 'i', ş: 's', ğ: 'g', ü: 'u', ö: 'o', ç: 'c', â: 'a', î: 'i', û: 'u' }
const plain = (text: string) =>
  text
    .toLocaleLowerCase('tr')
    .replace(/[ışğüöçâîû]/g, (c) => LETTERS[c])
    .replace(/[`*]/g, '')
/** (The English capital I is lowered to a Turkish one and becomes the plain letter again above.) */
const words = (text: string) => plain(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean)
const LITTLE = new Set(
  'a an and the to of in on for with my me i is are it that this want need some how can you do ne nasil bir bu su ve ile icin istiyorum lazim gerek var mi mu benim bana olan gibi daha cok en de da ya component bilesen'.split(' '),
)

/** What people call them in Turkish, beside what the docs say. (The English names are the MCP server's: mcp/find.ts.) */
const ALSO: Record<string, string> = {
  'date-picker': 'tarih seç gün seç doğum günü',
  'date-range-picker': 'tarih aralığı tatil rezervasyon giriş çıkış',
  'date-reel': 'tarih çevir',
  'time-picker': 'saat seç randevu',
  calendar: 'takvim gün tarih',
  'event-calendar': 'takvim ajanda etkinlik randevu',
  'file-upload': 'dosya yükle fotoğraf yükle resim ekle',
  'image-cropper': 'fotoğraf kırp resim kes',
  lightbox: 'fotoğraf büyüt resim galeri',
  attachment: 'dosya ek',
  chart: 'grafik çizelge istatistik',
  stat: 'sayı istatistik gelir',
  'password-input': 'şifre parola',
  'otp-input': 'doğrulama kodu sms kod',
  'phone-input': 'telefon numara',
  'slide-to-confirm': 'ödeme öde kaydır onay',
  popconfirm: 'emin silme onay',
  dialog: 'pencere uyarı onay modal',
  'audio-player': 'müzik şarkı ses çal dinle',
  'voice-input': 'mikrofon ses kaydet konuş',
  'video-player': 'video film izle',
  message: 'mesaj sohbet balon',
  'message-scroller': 'sohbet mesajlaşma konuşma',
  'prompt-input': 'yapay zekâ sohbet mesaj yaz',
  search: 'arama ara bul',
  command: 'arama komut kısayol',
  sidebar: 'yan menü gezinme',
  navbar: 'üst menü başlık gezinme',
  'tab-bar': 'alt menü gezinme',
  'dropdown-menu': 'açılır menü',
  select: 'açılır liste seçim',
  combobox: 'yazarak seç liste',
  switch: 'aç kapat anahtar ayar',
  checkbox: 'onay kutusu işaretle',
  rating: 'yıldız puan değerlendir',
  'color-picker': 'renk seç',
  'emoji-picker': 'emoji tepki',
  'signature-pad': 'imza imzala',
  'number-input': 'adet miktar sayı',
  slider: 'ses düzeyi parlaklık aralık fiyat',
  table: 'tablo',
  'data-table': 'tablo sırala filtrele liste',
  kanban: 'pano görev kart',
  'sortable-list': 'sürükle sırala liste',
  toast: 'bildirim uyarı',
  banner: 'duyuru',
  alert: 'uyarı hata',
  progress: 'ilerleme yükleniyor',
  spinner: 'yükleniyor bekle',
  avatar: 'profil fotoğrafı kullanıcı',
  form: 'form kayıt iletişim',
  input: 'yazı alanı e-posta',
  accordion: 'sık sorulan sorular',
  'compare-slider': 'önce sonra karşılaştır',
  'qr-code': 'karekod',
  'number-ticker': 'geri sayım',
  timeline: 'geçmiş kargo takip',
  tour: 'tanıtım turu',
  stepper: 'adım adım',
}

const near = (a: string, b: string) => {
  let same = 0
  while (same < a.length && a[same] === b[same]) same++
  return same
}
/** How well a word that was asked for is met by one that stands there: whole, begun (the last one is still being written), or grown at its end. */
function meets(asked: string, there: string, last: boolean) {
  if (asked === there) return 1
  if (asked.length < 2) return 0
  if (there.startsWith(asked) && (last || asked.length > 3)) return asked.length < 3 ? 0.4 : 0.8
  const same = near(asked, there)
  if (same >= 4 && same >= Math.min(asked.length, there.length) - 1) return 0.7
  // One letter too many, too few or another, in a word long enough to know it by the rest.
  if (asked.length > 4 && Math.abs(asked.length - there.length) < 2) {
    let end = 0
    while (end < Math.min(asked.length, there.length) - same && asked.at(-1 - end) === there.at(-1 - end)) end++
    if (same + end >= Math.max(asked.length, there.length) - 1) return 0.5
  }
  return 0
}

export function finderOf(needs: Need[]) {
  const byAgent = finder(needs.map(({ slug, en }) => ({ slug, ...en, name: en.title, kind: '', avoid: [], file: '', item: slug })))
  const docs = needs.map(({ slug, en, own }) => {
    const weights = new Map<string, number>()
    const { title, verb, signature, description, use } = own ?? en
    const says: [text: string, weight: number][] = [[title, 8], [verb, 3], [use.join(' '), 2], [signature, 1.5], [description, 1.5], [en.title, 6], ...(own ? [[ALSO[slug] ?? '', 9] as [string, number]] : [])]
    for (const [text, weight] of says) for (const word of words(text)) if (!LITTLE.has(word)) weights.set(word, Math.max(weights.get(word) ?? 0, weight))
    return { slug, weights: [...weights] }
  })
  const known = new Set(docs.flatMap(({ weights }) => weights.map(([w]) => w)))
  /** The slugs that fit, the best first. */
  return (text: string, limit = 8): string[] => {
    // ("drop down" is "dropdown".)
    const need = text.slice(0, 200).replace(/(\p{L}+)[ -](?=(\p{L}+))/gu, (pair, one: string, two: string) => (known.has(plain(one + two)) ? one : pair))
    const all = words(need)
    const asked = all.filter((w) => !LITTLE.has(w))
    if (!asked.length) return []
    const met = asked.map((word, i) => docs.map(({ weights }) => weights.reduce((best, [w, weight]) => Math.max(best, meets(word, w, i === asked.length - 1) * weight), 0)))
    // (A word that stands everywhere says little.)
    const rare = met.map((scores) => Math.log(1 + docs.length / Math.max(1, scores.filter((s) => s > 0).length)))
    const agents = new Map(byAgent(need, 12).map((f) => [f.component.slug, Math.min(f.score, 40)]))
    const scores = docs.map(({ slug }, i) => ({ slug, score: met.reduce((sum, m, w) => sum + m[i] * rare[w], 0) + (agents.get(slug) ?? 0) }))
    const best = Math.max(...scores.map((s) => s.score))
    return scores
      .filter((s) => s.score > 3 && s.score > best * 0.3)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((s) => s.slug)
  }
}
