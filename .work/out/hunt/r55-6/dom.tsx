import { useState } from 'react'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
export const Door = () => {
  const [pin, setPin] = useState(''), [phone, setPhone] = useState(''), [sent, setSent] = useState<string[]>([])
  return <div className="w-72"><p data-pin="">{pin}</p><p data-sent="">{sent.join()}</p>
    <GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={(c) => { setSent((s) => [...s, c]); setPin('') }} corner={<GlassDialog><GlassDialogTrigger render={<GlassSoftButton variant="bare" size="sm" />}>No PIN</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Your phone number</GlassDialogTitle><output data-phone="">{phone}</output><GlassNumberKeypad type="phone" letters value={phone} onValueChange={setPhone} className="w-full" /><GlassDialogFooter><GlassDialogClose>Call me</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>} /></div>
}
