import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

/** A flat picture where you would have a photo: a street with three houses, 1600 by 1200. */
const street = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200" viewBox="0 0 160 120"><path fill="#a9d6e5" d="M0 0h160v120H0z"/><path fill="#fdf6ea" d="M18 22a8 8 0 0 1 15-3 6 6 0 0 1 9 5 5 5 0 0 1-2 9H16a6 6 0 0 1 2-11zm96-8a7 7 0 0 1 13-2 6 6 0 0 1 8 5 4 4 0 0 1-1 8h-22a5 5 0 0 1 2-11z"/><path fill="#d9a441" d="M8 52h44v52H8z"/><path fill="#c8553d" d="M52 40h50v64H52z"/><path fill="#588b8b" d="M102 48h46v56h-46z"/><path fill="#8a5a1c" d="m4 52 26-16 26 16z"/><path fill="#7d2f20" d="M48 40h58v5H48z"/><path fill="#2f5454" d="m98 48 27-14 27 14z"/><path fill="#fdf6ea" d="M16 60h10v13H16zm18 0h10v13H34zm26-9h9v12h-9zm17 0h9v12h-9zm17 0h5v12h-5zM60 70h9v12h-9zm34 0h5v12h-5zM110 56h10v13h-10zm20 0h10v13h-10z"/><path fill="#3a2417" d="M25 84h12v20H25zm50-14h13v34H75zm43 14h14v20h-14z"/><path fill="#6b7f5a" d="M0 104h160v16H0z"/><path fill="#8fa678" d="M0 104h160v3H0z"/></svg>',
)}`

const frames = [
  { value: 'free', label: 'Free' },
  { value: '1', label: '1:1' },
  { value: '4/3', label: '4:3' },
  { value: '16/9', label: '16:9' },
] as const
type Frame = (typeof frames)[number]['value']
const aspect = { free: 'free', '1': 1, '4/3': 4 / 3, '16/9': 16 / 9 } as const

// Another shape, and the frame goes over to it with the picture in it. Cut writes what is in the frame
// as a file of its own, 800 px wide here, and it stands beside the button.
export default function Demo() {
  const cropper = useRef<GlassImageCropperHandle>(null)
  const [frame, setFrame] = useState<Frame>('16/9')
  const [cut, setCut] = useState<{ url: string; size: string }>()
  useEffect(() => () => void (cut && URL.revokeObjectURL(cut.url)), [cut])
  return (
    <div className="flex w-96 max-w-full flex-col items-center gap-5">
      <GlassTabs aria-label="Frame" options={frames} value={frame} onValueChange={setFrame} />
      <GlassImageCropper ref={cropper} src={street} alt="A street with three houses" aspect={aspect[frame]} className="w-full" />
      <div className="flex h-14 items-center gap-4">
        <GlassButton
          onClick={async () => {
            const file = await cropper.current?.getCropped({ type: 'image/jpeg', quality: 0.9, width: 800 })
            if (file) setCut({ url: URL.createObjectURL(file), size: `${Math.round(file.size / 1000)} kB` })
          }}
        >
          Cut
        </GlassButton>
        {cut && (
          <>
            <img src={cut.url} alt="What was in the frame" className="h-14 max-w-32 rounded-[10px] object-contain" />
            <span className="text-sm text-neutral-600 dark:text-neutral-400">{cut.size}</span>
          </>
        )}
      </div>
    </div>
  )
}
