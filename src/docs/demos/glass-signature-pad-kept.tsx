import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSignaturePad, signatureToPng, signatureToSvg, type GlassSignature } from '@/components/liquid-glass/glass-signature-pad'

/** Hands the browser a file to save. */
const save = (name: string, address: string) => Object.assign(document.createElement('a'), { download: name, href: address }).click()

// What you get is data, not a picture: sign on the large pad and the small one shows the same signature, on its
// own line. Undo there follows too. PNG and SVG are made from it when you ask, black, and cut to the ink.
export default function Demo() {
  const [signature, setSignature] = useState<GlassSignature | null>({ text: 'Lucía Ortega' })
  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6">
      <GlassSignaturePad aria-label="Signature of the tenant" value={signature} onValueChange={setSignature} className="h-52 w-[28rem] max-w-full" />
      <div className="flex max-w-full flex-wrap items-center justify-center gap-4">
        <GlassSignaturePad readOnly aria-label="The same, on the contract" value={signature} className="h-32 w-56" />
        <div className="flex gap-2">
          <GlassButton disabled={!signature} onClick={() => save('signature.png', signatureToPng(signature, { scale: 3 }))}>
            PNG
          </GlassButton>
          <GlassButton disabled={!signature} onClick={() => save('signature.svg', `data:image/svg+xml,${encodeURIComponent(signatureToSvg(signature))}`)}>
            SVG
          </GlassButton>
        </div>
      </div>
    </div>
  )
}
