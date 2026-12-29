import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
const Dot = () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
export const One = () => <div className="flex w-full flex-col gap-4 p-3"><GlassScrollProgress />
  <GlassCountryPicker aria-label="Land" locale="de" defaultValue="GS" className="w-full" /><GlassMonthPicker aria-label="Monat" locale="de" defaultValue="2026-09" className="w-full" /><GlassThemeSwitcher showLabel labels={{ system: 'Systemeinstellung', light: 'Hell', dark: 'Dunkel' }} storageKey="q" target="#n" /><GlassXYPad className="w-full" x={{ label: 'Helligkeit' }} y={{ label: 'Farbtemperatur' }} />
  <GlassControlCenter aria-label="c" className="w-full"><GlassControlGroup label="g"><GlassControlToggle label="W" icon={<Dot />} defaultPressed /><GlassControlToggle label="B" icon={<Dot />} /></GlassControlGroup><GlassControlSlider label="V" icon={<Dot />} defaultValue={30} /><GlassControlSlider orientation="horizontal" label="H" icon={<Dot />} defaultValue={60} /><GlassControlToggle columns={2} label="Nicht stören" description="Bis 18 Uhr" icon={<Dot />} /><GlassControlButton columns={2} label="Notizen" icon={<Dot />} /></GlassControlCenter>
  <GlassFlipCard aria-label="f" className="p-5" front={<h3 className="pe-8">Geschwindigkeitsbegrenzung</h3>} back={<p className="pe-8">Rückseite mit etwas mehr Text darauf</p>} />
  <GlassCoupon offer="20 % Rabatt" title="Für die erste Bestellung" description="Nicht mit anderen Gutscheinen kombinierbar" code="WILLKOMMEN20" expires="2027-01-31" locale="de" applyLabel="Einlösen" onApply={() => false} /></div>
export const Two = () => <div className="flex w-full flex-col gap-4 p-3"><GlassVirtualKeyboard extra={['@', '.com']} labels={{ space: 'Leerzeichen', enter: 'Eingabe' }} />
  <GlassRadarChart aria-label="r" data={['Geschwindigkeit', 'Zuverlässigkeit', '顧客満足度調査の結果', 'Preis', 'Kundenservice'].map((k, i) => ({ k, a: 4 + i, b: 8 - i }))} x="k" series={[{ key: 'a', label: 'Lissabon' }, { key: 'b', label: 'Porto' }]} defaultActive={1} />
  <GlassOrgChart aria-label="o" defaultValue="c" items={[{ value: 'a', label: 'Ana Beridze', description: 'Geschäftsführung', children: [{ value: 'b', label: 'Bo', description: 'Qualitätsmanagement', children: [{ value: 'c', label: '山田太郎', description: '品質管理' }] }, { value: 'd', label: 'Di' }] }]} />
  <GlassJsonViewer title="response.json" search="Suchen" data={{ name: 'Donaudampfschifffahrtsgesellschaftskapitän', list: [1, 2, { a: '東京都千代田区丸の内一丁目' }] }} defaultExpanded={3} />
  <GlassMagnifier className="aspect-video" rest={{ x: 60, y: 50 }}><div className="size-full bg-white p-2 text-black">Kleine Schrift, die man lesen will. 東京</div></GlassMagnifier></div>
export const Sheet = () => <GlassShareSheet defaultOpen><GlassShareSheetTrigger>Teilen</GlassShareSheetTrigger><GlassShareSheetContent title="Spaziergang am Hafen mit Donaudampfschifffahrt" url="https://tide.app/walks/harbour"><GlassShareSheetRow label="P">{['Ana Beridze', 'Maximiliane Schwarzenberger', '山田太郎', 'Kwame', 'Mei'].map((n) => <GlassShareSheetTarget key={n} label={n} onSelect={() => {}} />)}</GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy label="Link kopieren" /><GlassShareSheetAction label="Zur Leseliste hinzufügen" icon={<Dot />} description="Für später" /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
