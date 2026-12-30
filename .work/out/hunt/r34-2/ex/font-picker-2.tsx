'use client'

import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'

const fonts = [
  ...['Inter', 'Karla', 'Manrope', 'Nunito', 'Outfit', 'Rubik', 'Sora', 'Work Sans'].map((family) => ({ family, category: 'Sans serif' })),
  ...['Bitter', 'EB Garamond', 'Lora', 'Merriweather', 'Playfair Display', 'Spectral'].map((family) => ({ family, category: 'Serif' })),
  ...['Caveat', 'Dancing Script', 'Pacifico', 'Shadows Into Light'].map((family) => ({ family, category: 'Handwriting' })),
  ...['Fira Code', 'JetBrains Mono', 'Space Mono'].map((family) => ({ family, category: 'Monospace' })),
]

/** Adds a font's stylesheet to the page. Your own server's works the same way. */
const loadFont = (family: string) =>
  new Promise((done, failed) => {
    const sheet = document.createElement('link')
    Object.assign(sheet, { rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}&display=swap`, onload: done, onerror: failed })
    document.head.append(sheet)
  })

// Open the list and scroll: a font is fetched when its name comes near, and only then.
export default function Demo() {
  return (
    <div className="flex h-[28rem] w-full items-start justify-center">
      <GlassField name="heading" className="w-72">
        <GlassFieldLabel>Headings</GlassFieldLabel>
        <GlassFontPicker fonts={fonts} loadFont={loadFont} suggested={['Inter', 'Lora']} suggestedLabel="In this document" className="w-full" />
        <GlassFieldHint>Twenty-one fonts, fetched from Google as you look</GlassFieldHint>
      </GlassField>
    </div>
  )
}
