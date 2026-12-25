import { GlassButton } from '@/components/liquid-glass/glass-button'
import { throwConfetti } from '@/components/liquid-glass/glass-confetti'

// From your own code, with no element for it: out of the button that was pressed, out of it in two colours of
// yours and in a narrow stream, or from both lower corners of the window.
export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <GlassButton onClick={(event) => throwConfetti(event.currentTarget)}>Out of here</GlassButton>
      <GlassButton onClick={(event) => throwConfetti(event.currentTarget, { count: 40, spread: 20, colors: ['#ffb300', '#ffe08a'] })}>A narrow stream</GlassButton>
      <GlassButton onClick={() => throwConfetti()}>From the corners</GlassButton>
    </div>
  )
}
