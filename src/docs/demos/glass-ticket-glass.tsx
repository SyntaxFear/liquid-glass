import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'

// Over a picture it is a card of glass, and the picture is seen in its notches. What is pressed on it is soft.
export default function Demo() {
  return (
    <div className="relative isolate flex w-full max-w-2xl items-center justify-center overflow-clip rounded-[20px] bg-[#2b7a99] px-6 py-14">
      <span aria-hidden className="absolute -top-16 left-16 -z-10 size-60 rounded-full bg-[#f2c14e]" />
      <span aria-hidden className="absolute -right-10 -bottom-20 -z-10 size-72 rounded-full bg-[#e4573d]" />
      <GlassTicket
        variant="glass"
        title="Open day at the lighthouse"
        description="North Pier"
        details={[
          { label: 'Guest', value: 'Maria Papadopoulou' },
          { label: 'Day', value: '3 May' },
          { label: 'From', value: '10:00' },
        ]}
        code="https://northpier.example/t/12"
        number="LH-0012"
        className="max-w-lg"
      >
        <GlassSoftButton>Show the way</GlassSoftButton>
      </GlassTicket>
    </div>
  )
}
