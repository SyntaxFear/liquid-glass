import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

const layers = ['Sun', 'Mountains', 'Sea', 'Boat']
const notes = [
  { who: 'Mateo', text: 'Move the boat a little to the left?' },
  { who: 'Yuki', text: 'The sun could be lower.' },
]

// Three windows in one frame: the one you press comes to the front. The arrow keys move the one whose
// title bar has the focus, with Shift they size it, and Enter takes it to the next corner.
export default function Demo() {
  return (
    <div className="relative isolate h-[30rem] w-full max-w-2xl overflow-clip rounded-[28px] bg-[#f9cba0] text-neutral-900">
      <div aria-hidden className="absolute inset-0">
        <span className="absolute top-[18%] left-[62%] size-28 rounded-full bg-[#fff1c9]" />
        <span className="absolute top-[42%] left-0 h-[30%] w-[46%] rounded-t-[90px] bg-[#b0607a]" />
        <span className="absolute top-[48%] left-[36%] h-[24%] w-[64%] rounded-t-[70px] bg-[#7b3f5e]" />
        <span className="absolute inset-x-0 top-[62%] bottom-0 bg-[#2f6f8f]" />
        <span className="absolute inset-x-0 top-[70%] h-2 bg-[#4487a5]" />
        <span className="absolute inset-x-0 top-[84%] h-2 bg-[#4487a5]" />
        <span className="absolute top-[64%] left-[42%] h-10 w-36 rounded-b-full bg-[#c8402f]" />
        <span className="absolute top-[40%] left-[52%] h-28 w-16 rounded-tr-full bg-[#fdf6ea]" />
      </div>
      <GlassFloatingWindow inline title="Layers" corner="top-start" width={200} minWidth={160}>
        <ul className="flex flex-col gap-2.5">
          {layers.map((layer) => (
            <li key={layer}>{layer}</li>
          ))}
        </ul>
      </GlassFloatingWindow>
      <GlassFloatingWindow inline title="Notes" corner="bottom-end" width={260}>
        <ul className="flex flex-col gap-3 leading-5">
          {notes.map(({ who, text }) => (
            <li key={who}>
              <span className="font-semibold">{who}</span>
              <br />
              {text}
            </li>
          ))}
        </ul>
      </GlassFloatingWindow>
      <GlassFloatingWindow inline title="History" corner="bottom-start" defaultMinimized width={220}>
        <p className="leading-5">12 changes since this morning, the last one 4 minutes ago.</p>
      </GlassFloatingWindow>
    </div>
  )
}
