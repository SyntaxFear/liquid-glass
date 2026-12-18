// What a demo's own words become (?w=…): the jsx runtime of the demos passes here.
import { Fragment, jsx as j, jsxs as js } from 'react/jsx-runtime'
export { Fragment }
const W = new URLSearchParams(location.search).get('w') ?? ''
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.codePointAt(0)!) >>> 0, 7)
const L: Record<string, string[]> = {
  de: 'Benachrichtigungseinstellungen Zwischenspeichern Rechtsschutzversicherung Geschwindigkeitsbegrenzung Wiederherstellen Lebensmittelgeschäft Datenschutzerklärung Verfügbarkeitsprüfung Zahlungsbestätigung Kundenzufriedenheit Aufenthaltsgenehmigung Betriebshaftpflicht'.split(' '),
  fi: 'Käyttöoikeussopimus Ilmoitusasetukset Sähköpostiosoite Peruutusehdot Matkustusasiakirjat Lentokenttäkuljetus Tietosuojaseloste Tallentamattomat Vahvistuspyyntö Asiakaspalvelukeskus Uudelleenohjaus Maksutapahtumat'.split(' '),
  tr: 'Kişiselleştirilebilirliğinden Değiştiremediklerimiz İstanbul Çekoslovakyalılaştıramadıklarımızdan Güncellenemeyen Şifreyi ığdır Öğretmenleriniz Bilgilendirme'.split(' '),
  ka: 'გადმოწერილობისათვის შეტყობინებები დაუკავშირდით პარამეტრები გამოგზავნილი საქართველოში ხელმისაწვდომობა დადასტურება გაუქმება თბილისი'.split(' '),
  ar: 'الإعدادات إشعارات المستخدمين حفظ التغييرات المملكة الرسائل تأكيد الحجز الرحلة القادمة إلى المدينة'.split(' '),
  he: 'הגדרות התראות שמירת השינויים הזמנה אישור הנסיעה הבאה לעיר ירושלים'.split(' '),
  emoji: '👨‍👩‍👧‍👦 🇹🇷 🏳️‍🌈 👩🏽‍🚀 🧑‍🤝‍🧑 🔥 ✅ ❤️'.split(' '),
}
const JA = '本日中に確認が必要な通知設定を変更して保存する予約の詳細を表示します旅行日程表東京都千代田区丸の内'
const ZH = '请在今天之内确认通知设置并保存预订详情显示旅行日程安排北京市朝阳区建国门外大街'
export const T = (s: string): string => {
  if (!W || W === 'en' || !/\p{L}{2}/u.test(s) || /^[\w-]+\.[a-z]{2,4}$|^https?:|^[+#]/.test(s.trim())) return s
  const h = hash(s), [a, z] = [/^\s*/.exec(s)![0], /\s*$/.exec(s)![0]], c = s.trim()
  if (W === 'one') return a + 'i' + z
  if (W === 'empty') return ''
  if (W === 'mail') return a + (c.length > 40 ? c.slice(0, 20) + ' ' : '') + 'maximiliana.wolkenstein-hohenlohe@aussenhandelsgesellschaft.example.com' + z
  if (W === 'ja' || W === 'zh') { const t = W === 'ja' ? JA : ZH; const n = Math.max(2, Math.round(c.length * 0.62)); return a + Array.from({ length: n }, (_, i) => t[(h + i) % t.length]).join('') + z }
  let i = 0
  return a + c.replace(/\p{L}[\p{L}'’]*/gu, (w) => (w.length < 4 && c.length > 5 ? w : L[W][(h + i++) % L[W].length])) + z
}
const KEYS = /^(label|title|description|placeholder|hint|error|helper|caption|text|message|meta|subtitle|header|footer|content|heading|legend|unit|note|detail|question|answer|summary|body|author|role_|by|tooltip|shortcut_|.*Label|labels)$/
const deep = (v: any, k: string, d = 0): any => {
  if (typeof v === 'string') return KEYS.test(k) || (/^(name|city|person|who|team|owner|from|to|place|status)$/.test(k) && d && / /.test(v)) ? T(v) : v
  if (Array.isArray(v) && d < 5) return v.map((x) => (typeof x === 'string' ? (/^(suggestions|hints|answers|lines|items|options|names)$/.test(k) ? x : KEYS.test(k) ? T(x) : x) : deep(x, k, d + 1)))
  if (v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype && !v.$$typeof && d < 5) return memo(v, d)
  return v
}
const seen = new WeakMap(); const memo = (v: any, d: number) => { if (!seen.has(v)) seen.set(v, Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x, k, d + 1)]))); return seen.get(v) }
const arrays = new WeakMap()
const props = (type: any, p: any) => {
  if (!W || !p || /^(style|script|code|pre|svg|path|text|title)$/.test(typeof type === 'string' ? type : '')) return p
  const o: any = {}
  for (const k in p) {
    const v = p[k]
    if (k === 'children') o[k] = typeof v === 'string' ? T(v) : Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? T(x) : x)) : v
    else if (k === 'name' && typeof type !== 'string' && typeof v === 'string' && / /.test(v)) o[k] = T(v)
    else if (Array.isArray(v)) { if (!arrays.has(v)) arrays.set(v, deep(v, k, 1)); o[k] = arrays.get(v) }
    else if (k === 'format' || k === 'style') o[k] = v
    else o[k] = deep(v, k, 0)
  }
  return o
}
export const jsx = (t: any, p: any, k: any) => j(t, props(t, p), k)
export const jsxs = (t: any, p: any, k: any) => js(t, props(t, p), k)
