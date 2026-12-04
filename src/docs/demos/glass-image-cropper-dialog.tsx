import { useRef, useState } from 'react'

import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'

/** A flat portrait where you would have a photo: a guide on a hill, 1200 by 900. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 120 90"><path fill="#f2c14e" d="M0 0h120v90H0z"/><path fill="#e0a93b" d="M0 60 34 34l24 18 26-26 36 30v34H0z"/><path fill="#7a9e7e" d="M0 74c30-10 80-12 120-2v18H0z"/><path fill="#3b2417" d="M64 40c0-11 5-16 12-16s13 5 13 16v17H64z"/><path fill="#f1c9a5" d="M71 47h10v10H71z"/><ellipse cx="76.500" cy="40" rx="9" ry="11" fill="#f1c9a5"/><path fill="#3b2417" d="M67 39c0-9 4-13 10-13s10 4 10 13c-3-1-5-4-5-6-4 3-10 3-15 6z"/><path fill="#2f6f8f" d="M56 90c0-20 6-31 15-33 2 3 8 3 10 0 10 2 16 13 16 33z"/></svg>',
)}`

// Choose a picture, or drop one on the round well: the dialog opens with it, and what you save is what
// was in the frame. × puts the first one back. Without a picture of your own, press Crop.
// UI SDK keeps the dialog open while `action` cuts the picture.
export default function Demo() {
  const cropper = useRef<GlassImageCropperHandle>(null)
  const [open, setOpen] = useState(false)
  const [source, setSource] = useState<string | File>(portrait)
  const [picture, setPicture] = useState<File[]>([])
  return (
    <div className="flex flex-col items-center gap-5">
      <GlassFileUpload
        variant="avatar"
        size="lg"
        src={portrait}
        value={picture}
        onValueChange={([file]) => {
          setSource(file ?? portrait)
          if (file) setOpen(true)
          else setPicture([])
        }}
      >
        Change your picture
      </GlassFileUpload>
      <GlassDialog open={open} onOpenChange={setOpen}>
        <GlassDialogTrigger>Crop</GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Your Picture</GlassDialogTitle>
          {/* As far from the pane's edge as its buttons are, and corners that run along the pane's. */}
          <GlassImageCropper ref={cropper} src={source} shape="round" minWidth={128} className="-mx-2 w-auto" stageClassName="rounded-[24px]" />
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose
              variant="solid"
              action={async () => {
                const file = await cropper.current?.getCropped({ type: 'image/webp', width: 512 })
                if (file) setPicture([file])
              }}
            >
              Save
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
