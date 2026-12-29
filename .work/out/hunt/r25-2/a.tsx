import { useState } from 'react'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Places, parts, lang } from './ring'
const T: any = {
  de: { said: 'Die Buchungsbestätigung war in meinem Posteingang, bevor ich die Straßenbahnhaltestelle erreicht hatte. Eine Geschwindigkeitsbegrenzung kennt diese Kundenbetreuung offenbar nicht, und das Rückerstattungsverfahren dauerte keine zwei Tage.', name: 'Annegret Schwarzenberger-Hoffmannsthal', what: 'Geschäftsführerin, Fahrradverleih Lüneburg', date: '12. Dezember 2026', more: 'Weiterlesen', less: 'Weniger anzeigen',
    sw: ['Starten', 'Anhalten', 'Zwischenzeit', 'Zurücksetzen', (n: number) => `Runde ${n}`, 'Schnellste', 'Langsamste'],
    f: ['Reiseunternehmen Wattenmeer', 'Langsames Reisen mit Menschen, die dort leben, seit 2014.', 'Reiseziele', ['Vorpommersche Boddenlandschaft', 'Lüneburger Heide', 'Schwarzwald'], 'Reiseinformationen', ['Reiserücktrittsversicherung', 'Umbuchungen', 'Häufig gestellte Fragen'], 'Unternehmen', ['Über uns', 'Stellenangebote', 'Unsere Reiseleiterinnen'], 'Datenschutzerklärung', 'Impressum', 'Sprache'],
    s: ['Leinwand', 'Frei', 'Belegt', 'Ihre Plätze', 'Rollstuhlplatz', 'Parkett', 'Balkon', 'Rang', 'Platzreservierung abschließen'] },
  ka: { said: 'დაჯავშნის დადასტურება უკვე მომივიდა, სანამ ტრამვაის გაჩერებამდე მივიდოდი. მომხმარებელთა მომსახურების თანამშრომლები მართლაც გულისხმიერები არიან და თანხის დაბრუნებას ორი დღეც არ დასჭირვებია.', name: 'ანასტასია ჯავახიშვილი-ბაგრატიონი', what: 'საცხობის მფლობელი, თბილისი', date: '12 დეკემბერი, 2026', more: 'სრულად წაკითხვა', less: 'ნაკლების ჩვენება',
    sw: ['დაწყება', 'შეჩერება', 'წრე', 'განულება', (n: number) => `წრე ${n}`, 'უსწრაფესი', 'ყველაზე ნელი'],
    f: ['მოგზაურობა საქართველოში', 'მშვიდი მოგზაურობა ადგილობრივებთან ერთად 2014 წლიდან.', 'მიმართულებები', ['სამცხე-ჯავახეთი', 'სვანეთი', 'რაჭა-ლეჩხუმი'], 'მოგზაურებისთვის', ['სამოგზაურო დაზღვევა', 'ცვლილებები', 'ხშირად დასმული კითხვები'], 'კომპანია', ['ჩვენ შესახებ', 'ვაკანსიები', 'ჩვენი გამყოლები'], 'კონფიდენციალურობის პოლიტიკა', 'წესები და პირობები', 'ენა'],
    s: ['ეკრანი', 'თავისუფალი', 'დაკავებული', 'თქვენი ადგილები', 'ეტლის ადგილი', 'პარტერი', 'აივანი', 'იარუსი', 'ადგილების დაჯავშნა'] },
  ar: { said: 'وصلني تأكيد الحجز قبل أن أصل إلى محطة الترام، ولم يستغرق استرداد المبلغ يومين كاملين. خدمة العملاء لطيفة جدا وسريعة.', name: 'عبد الرحمن المنصوري', what: 'صاحب مخبز في عمّان', date: '١٢ ديسمبر ٢٠٢٦', more: 'اقرأ المزيد', less: 'عرض أقل',
    sw: ['ابدأ', 'إيقاف', 'لفة', 'إعادة تعيين', (n: number) => `اللفة ${n}`, 'الأسرع', 'الأبطأ'],
    f: ['رحلات الميناء', 'سفر هادئ مع أهل المكان منذ ٢٠١٤.', 'الوجهات', ['البتراء', 'وادي رم', 'العقبة'], 'للمسافرين', ['تأمين السفر', 'التغييرات', 'الأسئلة الشائعة'], 'الشركة', ['من نحن', 'الوظائف', 'مرشدونا'], 'سياسة الخصوصية', 'الشروط والأحكام', 'اللغة'],
    s: ['الشاشة', 'متاح', 'محجوز', 'مقاعدك', 'كرسي متحرك', 'الصالة', 'الشرفة', 'المقصورة', 'احجز المقاعد'] },
}
T.en = T.de
const rows = ['A', 'B', 'C', 'D', 'E'].map((label) => ({ label, seats: [1, 2, null, 3, 4, 5, 6, null, 7, 8].map((n) => (n ? { id: `${label}${n}`, tier: label < 'C' ? 'a' : label < 'E' ? 'b' : 'c' } : null)) }))
export function S() {
  const [, , comp, place] = parts(), t = T[lang()]
  const one = (cls = '') => {
    if (comp === 'testimonial') return <GlassTestimonial className={cls} name={t.name} description={t.what} rating={4} lines={3} moreLabel={t.more} lessLabel={t.less} trailing={t.date} href="#x">{t.said}</GlassTestimonial>
    if (comp === 'stopwatch') return <GlassStopwatch className={cls} defaultValue={3734370} defaultLaps={[51420, 58310, 12590, 3600000]} startLabel={t.sw[0]} stopLabel={t.sw[1]} lapLabel={t.sw[2]} resetLabel={t.sw[3]} lapName={t.sw[4]} fastestLabel={t.sw[5]} slowestLabel={t.sw[6]} />
    if (comp === 'footer') { const f = t.f; return <GlassFooter className={cls} variant={place === 'photo' ? 'glass' : 'plain'}><GlassFooterBrand href="#" description={f[1]}>{f[0]}</GlassFooterBrand><GlassFooterLinks>{[2, 4, 6].map((i) => <GlassFooterGroup key={i} title={f[i]} defaultOpen={i === 4}>{f[i + 1].map((l: string) => <GlassFooterLink key={l} href="#x">{l}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks><GlassFooterEnd>© 2026 {f[0]}<GlassFooterLink href="#x">{f[8]}</GlassFooterLink><GlassFooterLink href="#x">{f[9]}</GlassFooterLink><GlassFooterActions><GlassSoftButton size="sm">{f[10]}</GlassSoftButton><GlassNativeSelect variant="soft" size="sm" aria-label={f[10]} options={['Deutsch', 'ქართული', 'العربية'].map((value) => ({ value, label: value }))} /></GlassFooterActions></GlassFooterEnd></GlassFooter> }
    if (comp === 'seat') { const s = t.s; const tiers = [{ id: 'a', label: s[5], price: '84 €', tone: 'orange' as const }, { id: 'b', label: s[6], price: '56 €', tone: 'green' as const }, { id: 'c', label: s[7], price: '32 €' }]; return <GlassPanel className={`flex min-w-0 flex-col gap-4 p-4 ${cls}`}><GlassSeatPicker aria-label="x" rows={rows} stage={s[0]} tiers={place === 'grid3' ? undefined : tiers} taken={['A3', 'B4', 'C1']} defaultValue={['B3']} freeLabel={s[1]} takenLabel={s[2]} pickedLabel={s[3]} /><GlassSoftButton variant="solid" size="xl">{s[8]}</GlassSoftButton></GlassPanel> }
    return null
  }
  return <Places place={place} one={one} />
}
void useState; void GlassButton
