import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'

// Over a picture it is a card of glass, and the picture is seen in its notches. Without `onApply` and
// without a code it is only read.
export default function Demo() {
  return (
    <div className="relative isolate flex w-full max-w-xl items-center justify-center overflow-clip rounded-[20px] bg-[#f2c14e] px-6 py-14">
      <span aria-hidden className="absolute -top-10 left-10 -z-10 size-48 rounded-full bg-[#e4573d]" />
      <span aria-hidden className="absolute right-6 -bottom-16 -z-10 size-60 rounded-full bg-[#2b7a99]" />
      <GlassCoupon variant="glass" offer="Free delivery" title="All of this week" description="No code needed, on every order over $50" className="max-w-md" />
    </div>
  )
}
