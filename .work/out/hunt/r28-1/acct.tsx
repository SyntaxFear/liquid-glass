import { useState } from 'react'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))
const w = () => window as any
const find = async (query: string, signal: AbortSignal, country: string | null): Promise<GlassAddressOption[]> => {
  await wait(200); signal.throwIfAborted()
  return [['US', '548 Market Street', '94104', 'San Francisco', 'California'], ['US', '233 Marcy Avenue', '11211', 'Brooklyn', 'NY'], ['CA', '85 Marine Street', 'B3J 1S9', 'Halifax', 'NS'], ['GB', '12 Market Place', 'BS1 5TR', 'Bristol', '']].filter(([c, ...r]) => (!country || c === country) && r.join(' ').toLowerCase().includes(query.toLowerCase()))
    .map(([country, line1, postalCode, city, region]) => ({ value: line1, label: line1, description: city, address: async () => { await wait(500); return { country, line1, city, region, postalCode } } }))
}
const regions = { US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }, { value: 'TX', label: 'Texas' }], CA: [{ value: 'NS', label: 'Nova Scotia' }, { value: 'QC', label: 'Quebec' }] }
type Saved = Partial<GlassAddress> & { id: string }
export function Account() {
  const [list, setList] = useState<Saved[]>([{ id: 'home', country: 'US', line1: '77 Harbour Lane', line2: 'Floor 2', city: 'Austin', region: 'TX', postalCode: '73301' }, { id: 'shop', country: 'GB', line1: '40 Marine Parade', city: 'Brighton', postalCode: 'BN2 1TL' }])
  const [edit, setEdit] = useState<Saved | null>(null)
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('addresses')
  const [up, setUp] = useState(false)
  const [paid, setPaid] = useState<string | null>(null)
  w().list = list
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-5 p-4">
      <h1 className="text-2xl font-semibold">Account</h1>
      <GlassTabs aria-label="Account" value={tab} onValueChange={setTab} options={[{ value: 'addresses', label: 'Addresses' }, { value: 'offers', label: 'Offers' }]} />
      {tab === 'addresses' ? (
        <>
          <GlassItemGroup aria-label="Addresses">{list.map((one) => <GlassItem key={one.id} title={one.line1} description={[one.city, one.region, one.postalCode, one.country].filter(Boolean).join(', ')} onClick={() => { setEdit(one); setOpen(true) }} swipeActions={[{ label: 'Delete', tone: 'red', icon: <Glyph name="trash" />, onSelect: () => setList((all) => all.filter((x) => x !== one)) }]} />)}</GlassItemGroup>
          <GlassButton className="self-start" onClick={() => { setEdit({ id: String(Date.now()), country: 'US' }); setOpen(true) }}>New address</GlassButton>
        </>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <GlassCoupon offer="Free delivery" title="All of this week" code="WEEK" expires="2099-01-01" onApply={() => wait(400)} />
          <GlassCoupon offer="15% off" title="Shoes" description="Two pairs or more" code="SHOES-FOR-THE-WHOLE-FAMILY-15" expires="2027-01-02" onApply={async () => { await wait(400); return false }} />
          <GlassCoupon variant="glass" offer="Gift" title="With a year of Team" onApply={() => setUp(true)} applyLabel="See the plans" />
        </div>
      )}
      <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>{edit?.line1 ? 'Change the address' : 'New address'}</GlassSheetTitle>
        <GlassForm key={edit?.id} onSubmit={async (sent: Record<string, string>) => {
          w().sent = sent; await wait(500); if (sent['at.postalCode'] === '00000') return { 'at.postalCode': 'No such code.' }
          const next = { id: edit!.id, country: sent['at.country'], line1: sent['at.line1'], line2: sent['at.line2'], city: sent['at.city'], region: sent['at.region'], postalCode: sent['at.postalCode'] }
          setList((all) => (all.some((x) => x.id === next.id) ? all.map((x) => (x.id === next.id ? next : x)) : [...all, next])); setOpen(false)
        }}>
          <GlassSheetBody><GlassAddressInput aria-label="Address" name="at" required defaultValue={edit} loadOptions={find} regions={regions} countries={['US', 'CA', 'GB', 'DE', 'JP']} /></GlassSheetBody>
          <GlassFormMessage />
          <GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassFormSubmit pendingLabel="Saving">Save</GlassFormSubmit></GlassSheetFooter>
        </GlassForm>
      </GlassSheetContent></GlassSheet>
      <GlassDialog open={up} onOpenChange={(o) => { setUp(o); if (!o) setPaid(null) }}><GlassDialogContent className="w-[min(44rem,calc(100vw-2rem))] max-w-none"><GlassDialogTitle>{paid ? 'Done' : 'Plans'}</GlassDialogTitle>
        {paid ? <GlassResultPage size="md" autoFocus title={`You have ${paid}`} actions={<GlassResultPageAction onClick={() => setUp(false)}>Close</GlassResultPageAction>}>From today on.</GlassResultPage>
          : <GlassPricingTable periods={[{ value: 'm', label: 'Monthly', unit: 'a month' }, { value: 'y', label: 'Yearly', unit: 'a year' }]} plans={[{ value: 'Solo', title: 'Solo', price: { m: 5, y: 50 }, features: ['1 seat'] }, { value: 'Team', title: 'Team', price: { m: 15, y: 150 }, highlighted: true, features: ['10 seats'] }]} onChoose={async (p) => { await wait(500); setPaid(p) }} />}
      </GlassDialogContent></GlassDialog>
    </main>
  )
}
