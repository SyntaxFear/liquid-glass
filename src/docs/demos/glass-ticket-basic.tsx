import { GlassTicket } from '@/components/liquid-glass/glass-ticket'

// The code stands on the stub, larger on a phone, where it is under the rest.
export default function Demo() {
  return (
    <GlassTicket
      title="Night of the Tides"
      description="Harbour Hall, main floor"
      details={[
        { label: 'Date', value: '14 Feb' },
        { label: 'Doors', value: '19:30' },
        { label: 'Seat', value: 'C 12' },
      ]}
      code="https://harbourhall.example/t/48213"
      number="NT-48213"
      className="max-w-lg"
    />
  )
}
