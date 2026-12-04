import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

/** A flat plan where you would have an aerial photo: a riverside, before the park and with it. */
const plan = (ground: string, paths: string, extra: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 120 120"><path fill="${ground}" d="M0 0h120v120H0z"/><path fill="#6fb3cf" d="M70 0c-6 26 16 40 10 62s-20 34-12 58h28c-8-24 8-36 14-58S92 28 100 0z"/><path fill="none" stroke="${paths}" stroke-width="5" d="M0 30h73M0 88h70M34 0v120M88 62h32"/>${extra}</svg>`,
  )}`

const yard = plan(
  '#d8d3c8',
  '#b7b0a3',
  '<path fill="#a59d8f" d="M6 38h22v18H6zm34 0h26v14H40zm0 20h16v22H40zM6 62h14v18H6zm2-54h18v14H8zm34 0h20v14H42z"/><path fill="#8d8577" d="M6 38h22v4H6zm34 0h26v4H40zm0 20h16v4H40zM6 62h14v4H6zm2-54h18v4H8zm34 0h20v4H42zm62 14h12v20h-12zm0 56h12v26h-12z"/>',
)
const park = plan(
  '#a9c98f',
  '#efe6cf',
  '<path fill="#efe6cf" d="M58 70a9 9 0 1 1-18 0 9 9 0 0 1 18 0"/><path fill="#6fb3cf" d="M53 70a4 4 0 1 1-8 0 4 4 0 0 1 8 0"/><g fill="#5d8a4f"><circle cx="12" cy="44" r="5"/><circle cx="23" cy="50" r="6"/><circle cx="10" cy="56" r="4"/><circle cx="44" cy="42" r="5"/><circle cx="58" cy="46" r="6"/><circle cx="12" cy="70" r="6"/><circle cx="24" cy="78" r="5"/><circle cx="14" cy="14" r="6"/><circle cx="26" cy="20" r="4"/><circle cx="46" cy="14" r="6"/><circle cx="60" cy="20" r="5"/><circle cx="14" cy="102" r="6"/><circle cx="26" cy="108" r="5"/><circle cx="48" cy="104" r="6"/><circle cx="108" cy="24" r="6"/><circle cx="114" cy="40" r="4"/><circle cx="106" cy="84" r="5"/><circle cx="114" cy="98" r="6"/></g>',
)

// The line goes up and down. The buttons set the value from outside, and the line glides there; the
// words go as it comes near them.
export default function Demo() {
  const [value, setValue] = useState(45)
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-5">
      <GlassCompareSlider
        orientation="vertical"
        value={value}
        onValueChange={setValue}
        before={<img src={yard} alt="The riverside with its warehouses" />}
        after={<img src={park} alt="The same place as a park" />}
        beforeLabel="2019"
        afterLabel="Today"
        className="aspect-square"
      />
      <div className="flex gap-3">
        <GlassButton onClick={() => setValue(100)}>2019</GlassButton>
        <GlassButton onClick={() => setValue(0)}>Today</GlassButton>
      </div>
    </div>
  )
}
