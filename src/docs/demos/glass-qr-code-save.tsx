import { useRef, useState } from 'react'

import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassQrCode, saveQrCode } from '@/components/liquid-glass/glass-qr-code'

// Write a link: the code follows each letter, and the longer it gets, the smaller its squares. Save it as a
// picture, or as an SVG, which a printer can make as large as a wall.
export default function Demo() {
  const [link, setLink] = useState('https://tide.app/menu')
  const code = useRef<HTMLDivElement>(null)
  return (
    <div className="flex w-full max-w-72 flex-col items-center gap-4">
      <GlassQrCode ref={code} value={link} />
      <GlassInput aria-label="Link" value={link} onValueChange={setLink} className="w-full" />
      <GlassButtonGroup aria-label="Save the code">
        <GlassButtonGroupItem disabled={!link} onClick={() => saveQrCode(code.current, 'menu.png')}>
          Save PNG
        </GlassButtonGroupItem>
        <GlassButtonGroupItem disabled={!link} onClick={() => saveQrCode(code.current, 'menu.svg')}>
          Save SVG
        </GlassButtonGroupItem>
      </GlassButtonGroup>
    </div>
  )
}
