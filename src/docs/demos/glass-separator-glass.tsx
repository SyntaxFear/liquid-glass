import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

// Over a picture a hairline is lost. The rod is clear glass, 3 px thick: it carries its own two
// edges of light, so it is seen on every colour, and bends what passes under it.
// The picture is flat colour in plain DOM.
export default function Demo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-md flex-col justify-end overflow-hidden rounded-3xl bg-[#1b4965] p-6 text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className="absolute top-8 right-14 size-24 rounded-full bg-[#ffb703]" />
        <span className="absolute -bottom-40 -left-16 size-96 rounded-full bg-[#2c7a7b]" />
        <span className="absolute -right-24 -bottom-52 size-96 rounded-full bg-[#14532d]" />
      </div>
      <p className="text-[22px] leading-7 font-semibold">Along the north coast</p>
      <GlassSeparator variant="glass" className="my-4" />
      <div className="flex h-10 items-center gap-5 text-sm leading-5 font-medium">
        <span>
          Friday
          <br />
          08:30
        </span>
        <GlassSeparator variant="glass" orientation="vertical" />
        <span>
          Ferry
          <br />
          Pier 4
        </span>
        <GlassSeparator variant="glass" orientation="vertical" />
        <span>
          Seat
          <br />
          12A
        </span>
      </div>
    </div>
  )
}
