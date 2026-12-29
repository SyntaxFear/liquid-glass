import { useState } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: any) => void (w[n] = [...(w[n] ?? []), v])
const T = ({ s }: any) => <svg data-t={s} viewBox="0 0 24 24" stroke="currentColor" fill="none"><path d="M4 4h16" /></svg>
const IC = [{ name: 'sun', icon: <T s="sun" />, group: 'Wetter' }, { name: 'mond', icon: <T s="mond" />, group: 'Nacht' }]
export const Addr = () => { const [n, set] = useState(0); return <GlassAddressInput aria-label="Adresse" locale="de" suggested={['AT']} suggestedLabel="Oft" allLabel="Alle" required optionalLabel="freiwillig" minLength={1} placeholder="Tippen" empty="Nichts da" loadingLabel="Lädt" errorLabel="Ging nicht" retryLabel="Nochmal" fillErrorLabel="Rest fehlt" labels={{ street: 'Straße' }} defaultValue={{ country: 'DE' }} loadOptions={async (q) => { await new Promise((r) => setTimeout(r, 400)); if (q === 'x') throw 1; return q === 'y' ? [] : [{ value: 'a', label: 'A Straße', address: async () => { throw 1 } }] }} /> }
export const Lists = () => <div className="grid w-80 gap-3">
  {[GlassCountryPicker, GlassTimeZonePicker, GlassFontPicker].map((C: any, i) => <div key={i} className="contents"><C id={'l' + i} aria-label={'l' + i} clearable={false} inputClassName="underline" tempo="quick" surface="liquid" defaultValue={['FR', 'Europe/Paris', 'Arial'][i]} suggested={[['GE'], ['Asia/Tbilisi'], ['Georgia']][i]} suggestedLabel="Oft" allLabel="Rest" locale="de" announcement={(c: any) => { log('ann', c); return 'gehört' }} />
  <C id={'r' + i} aria-label={'r' + i} readOnly defaultValue={['FR', 'Europe/Paris', 'Arial'][i]} name={'r' + i} /></div>)}</div>
export const Rest = () => <div className="grid gap-3"><GlassIconPicker aria-label="Icon" icons={IC} defaultValue="sun" clearable={false} groupIcons={{ Nacht: <T s="grp" /> }} suggested={['mond']} side="top" tempo="quick" surface="liquid" onOpenChange={(o) => log('icon', o)} finalFocus="#last" labels={{ search: 'Suchen' } as any}><b>?</b></GlassIconPicker><GlassIconPanel icons={IC} disabled />
  <GlassLanguageSwitcher languages={['en', 'de']} defaultValue="en" locale="fr" tempo="quick" surface="frosted" onOpenChange={(o) => log('lang', o)} />
  <GlassCascader aria-label="c" search="Suche" noMatchLabel="Nix" clearLabel="Weg" loadingLabel="Lädt" errorLabel="Ging nicht" retryLabel="Nochmal" defaultValue={['a']} loadChildren={async () => { await new Promise((r) => setTimeout(r, 300)); throw 1 }} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B', children: [] }]} />
  <GlassNumberKeypad type="decimal" locale="de" onValueChange={(v) => log('pad', v)} /><GlassCalculator locale="de" /><GlassGradientPicker aria-label="G" typeNames={{ linear: 'Gerade', radial: 'Rund', conic: 'Kegel' }} addLabel="dazu" removeLabel="weg" stopLabel="Farbe" angleLabel="Winkel" typeLabel="Art" areaLabel="Fläche" hueLabel="Ton" alphaLabel="Deckung" valueLabel="Wert" formatLabel="Schrift" pickLabel="Pipette" swatchesLabel="Muster" presetsLabel="Fertige" swatches={['#ff0000', { value: '#00ff00', label: 'Grün' }] as any} presets={['linear-gradient(red, blue)']} format="rgb" onOpenChange={(o) => log('grad', o)} tempo="quick" />
  <GlassMaskedInput aria-label="m" mask="##" shake={false} incompleteLabel="Fehlt was" /><GlassCardInput shake={false} surface="frosted" labels={{ number: 'Nummer' }} /><button id="last">x</button></div>
export const Kb = () => <><input aria-label="f" /><GlassVirtualKeyboard locale="tr" /></>
