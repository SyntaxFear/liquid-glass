import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
const pic = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='900' height='600'><rect width='900' height='600' fill='%232b7a99'/><circle cx='600' cy='200' r='120' fill='gold'/></svg>"
export const Page = () => (
  <div className="mx-auto flex max-w-4xl flex-col gap-6">
    <header className="border-b border-current/10 pb-3"><b>Hafen</b></header>
    <div className="relative isolate overflow-clip rounded-3xl p-4" style={{ background: `url("${pic}") center/cover` }}><GlassBentoGrid variant="glass" columns={3} rowHeight={140}><GlassBentoTile across={2} title="Hochwasserwarnung" description="Bis Mitternacht" /><GlassBentoTile title="18°" /><GlassBentoTile across={3} title="Öffnungszeiten"><p>9 bis 18 Uhr</p></GlassBentoTile></GlassBentoGrid></div>
    <GlassBentoGrid><GlassBentoTile across={2} down={2} title="Nachtfahrt" description="Jeden Freitag" media={<GlassImage src={pic} alt="Der Hafen" />} /><GlassBentoTile title={<h3>12 Boote</h3>} description="im Hafen" /><GlassBentoTile title="ნავსადგური" description="გემები და ტალღები" /><GlassBentoTile across={2} title="Karten" className="p-8 bg-amber-200/40"><a href="#k">Kaufen</a></GlassBentoTile></GlassBentoGrid>
    <div className="grid gap-4 sm:grid-cols-2"><GlassCoupon offer="20 % Rabatt" title="Auf alles im Hafenladen" description="Nicht auf Gutscheine" code="HAFEN20" expires="2027-01-31" locale="de" onApply={() => true} applyLabel="Einlösen" successLabel="Eingelöst" expiresLabel={(d) => `Bis ${d}`} /><GlassCoupon offer="უფასო მიწოდება" title="პირველ შეკვეთაზე" code="HELLO" expires="2026-10-01" expiredLabel="ვადა გავიდა" onApply={() => true} applyLabel="გამოყენება" /></div>
    <GlassJsonViewer data={[{ id: 1, 'long key with words': 'A sentence that is a good deal longer than the phone is wide, so it has to go on to the next line.', nested: { a: { b: { c: [1, 2, null] } } } }]} defaultExpanded={Infinity} size="lg" className="h-72" />
    <GlassPlaylist tracks={[{ id: 'a', title: 'Night Tram', src: '' }, { id: 'b', title: 'Rain', src: '', disabled: true }]} title="Abends" className="w-full" labels={{ shuffle: 'Zufall' }} />
    <GlassCookieConsent align="center" categories={[{ id: 'n', label: 'Notwendig', required: true, description: 'Warenkorb und Anmeldung.' }, { id: 's', label: 'Statistik und Leistungsmessung', description: 'Welche Seiten gelesen werden.' }]} labels={{ accept: 'Alle akzeptieren', reject: 'Nur notwendige', choose: 'Einstellungen', save: 'Auswahl speichern' }} />
  </div>
)
