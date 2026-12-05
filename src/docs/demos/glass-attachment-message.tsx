import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassLightbox } from '@/components/liquid-glass/glass-lightbox'
import { GlassMessage } from '@/components/liquid-glass/glass-message'

/** Flat pictures where you would have photos. */
const picture = (shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 120 90">${shapes}</svg>`)}`
const pass = picture('<path fill="#bfe0ea" d="M0 0h120v90H0z"/><circle cx="94" cy="20" r="8" fill="#fff4d2"/><path fill="#8fb3c4" d="m0 58 24-30 16 18 20-32 26 36 14-14 20 24v30H0z"/><path fill="#fff" d="m60 14 9 13-6-1-4 4-5-5-3 3z"/><path fill="#5d8a6b" d="M0 64c30-10 80 8 120-4v30H0z"/>')
const hut = picture('<path fill="#1f2a4d" d="M0 0h120v90H0z"/><path fill="#2c3a66" d="m0 60 30-28 20 16 22-26 48 38v30H0z"/><circle cx="96" cy="18" r="7" fill="#fdf0c8"/><path fill="#16321f" d="M0 68h120v22H0z"/><path fill="#6d4a35" d="M42 50h36v22H42z"/><path fill="#8a3b2c" d="m36 50 24-16 24 16z"/><path fill="#fdf0c8" d="M54 56h12v16H54z"/>')

// The pictures of two messages stand in one Lightbox, put around the whole conversation: press one, and
// the arrow keys go on to the other. The file is a link.
export default function Demo() {
  return (
    <GlassLightbox>
      <div className="w-full max-w-md">
        <GlassMessage
          name="Kwame Mensah"
          avatar={<GlassAvatar name="Kwame Mensah" aria-hidden />}
          time="17:20"
          attachments={
            <GlassAttachmentGroup>
              <GlassAttachment file={{ name: 'IMG_2041.jpg' }} src={pass} alt="The pass, with a little snow" className="h-36 w-48" />
            </GlassAttachmentGroup>
          }
        >
          The pass is behind us.
        </GlassMessage>
        <GlassMessage
          from="me"
          time="17:32"
          status="sent"
          attachments={
            <GlassAttachmentGroup>
              <GlassAttachment file={{ name: 'IMG_0077.jpg' }} src={hut} alt="The hut at night" size="lg" />
              <GlassAttachment file={{ name: 'Beds for three.pdf', size: 86_000 }} href="#beds" />
            </GlassAttachmentGroup>
          }
        >
          And this is where you sleep
        </GlassMessage>
      </div>
    </GlassLightbox>
  )
}
