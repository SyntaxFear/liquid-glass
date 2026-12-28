import { useMemo, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCodeEditor, type GlassCodeToken } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'

const w = () => (typeof window === 'undefined' ? {} : window) as unknown as Record<string, unknown>
const CODE = `import { useState } from 'react'

function Pier({ boats = 2 }: { boats?: number }) {
  // Only those that still leave today.
  const [open, setOpen] = useState(false)
  return <Row open={open}>{boats} "boats"</Row>
}
`
export const Basic = () => <GlassCodeEditor aria-label="Code" lang="tsx" defaultValue={CODE} onValueChange={(value) => { w().last = value }} />
export const Many = () => <GlassCodeEditor aria-label="Code" lang="ts" defaultValue={Array.from({ length: 1000 }, (_, i) => `const line${i} = { id: ${i}, name: 'boat ${i}' } // number ${i}`).join('\n')} />
export const Empty = () => <GlassCodeEditor placeholder="Write a query" lang="sql" copy={false} />
export const Long = () => <GlassCodeEditor title={'a-very-long-name-of-a-file-'.repeat(8)} lang="ts" defaultValue={`const text = '${'Donaudampfschifffahrtsgesellschaft '.repeat(12)}'\nconst מילה = 'سلام 👩‍👩‍👧 שלום'`} problems={[{ line: 1, message: 'Donaudampfschifffahrtsgesellschaftskapitänsmütze'.repeat(3) }]} />
export const Wrapped = () => <GlassCodeEditor aria-label="Code" wrap lang="ts" className="w-80" defaultValue={`const text = 'one two three four five six seven eight nine ten eleven twelve'\n${'x'.repeat(120)}\n  end()`} />
export const Plain = () => <GlassCodeEditor aria-label="Code" lang="js" rows={6} onValueChange={(value) => { w().last = value; w().calls = ((w().calls as number) ?? 0) + 1 }} />
export const Json = () => {
  const [text, set] = useState('{\n  "radius": 12,\n  "blur": \n}')
  const problems = useMemo(() => {
    try {
      JSON.parse(text)
      return []
    } catch {
      return [{ line: 3, message: 'A value is missing.' }]
    }
  }, [text])
  w().text = text
  return <GlassCodeEditor title="theme.json" lang="json" value={text} onValueChange={set} problems={problems} />
}
export const Refusing = () => <GlassCodeEditor aria-label="Code" value={'let a = 1'} onValueChange={() => { w().calls = ((w().calls as number) ?? 0) + 1 }} />
export const Late = () => {
  const [text, set] = useState('')
  Object.assign(w(), { text, set })
  return <GlassCodeEditor aria-label="Code" lang="js" value={text} onValueChange={(next) => setTimeout(() => set(next), 80)} />
}
export const InForm = () => {
  const [off, turn] = useState(false)
  w().turn = turn
  return (
    <form
      className="flex w-96 max-w-full flex-col gap-4 text-neutral-900 dark:text-white"
      onSubmit={(event) => { event.preventDefault(); w().sent = new FormData(event.currentTarget).getAll('query') }}
    >
      <fieldset disabled={off} className="contents">
        <GlassField name="query">
          <GlassFieldLabel>Query</GlassFieldLabel>
          <GlassCodeEditor required lang="sql" defaultValue="select 1" onValueChange={() => { w().calls = ((w().calls as number) ?? 0) + 1 }} />
          <GlassInputError match="valueMissing">Write a query.</GlassInputError>
        </GlassField>
      </fieldset>
      <div className="flex gap-2">
        <GlassButton type="submit">Send</GlassButton>
        <GlassButton type="reset">Again</GlassButton>
      </div>
    </form>
  )
}
export const ReadOnly = () => <GlassCodeEditor aria-label="Code" readOnly lang="js" defaultValue={'if (a) {}'} />
const shout = (code: string): GlassCodeToken[][] => code.split('\n').map((line) => line.split(/(\bSELECT\b)/).filter(Boolean).map((text) => (text === 'SELECT' ? { text, kind: 'keyword' } : { text })))
/** Its reader leaves the last lines out. */
export const Reader = () => <GlassCodeEditor aria-label="Code" lang="sql" highlight={(code) => shout(code).slice(0, 2)} defaultValue={'SELECT a\nSELECT b\nSELECT c'} />
export const Own = () => <GlassCodeEditor id="mine" data-mine="yes" aria-label="Code" size="lg" indent="tab" lineNumbers={false} closeBrackets={false} className="h-64 w-80 rounded-[28px]" lang="js" defaultValue={'a\nb'} />
export const InDialog = () => {
  const [open, setOpen] = useState(false)
  w().open = open
  return (
    <>
      <GlassButton onClick={() => setOpen(true)}>Open</GlassButton>
      <GlassDialog open={open} onOpenChange={setOpen}>
        <GlassDialogContent>
          <GlassDialogTitle>Code</GlassDialogTitle>
          <GlassCodeEditor aria-label="In a dialog" lang="css" defaultValue={'a { color: red }'} />
        </GlassDialogContent>
      </GlassDialog>
    </>
  )
}
export const Gone = () => <GlassCodeEditor aria-label="Code" defaultValue={'a\n  b'} problems={[{ line: 9, message: 'Too much' }]} />
