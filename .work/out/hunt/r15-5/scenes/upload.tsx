// @ts-nocheck
import { useState } from 'react'
import { wait, log, page } from './shared'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
let lost = false
const send = async (file, { signal, onProgress }) => { for (let i = 1; i < 8; i++) { await wait(120); if (signal.aborted) return; onProgress(i / 8); if (file.name === 'budget.csv' && !lost && i > 4) { lost = true; throw 'The connection was lost' } } return file.name }
export function Upload() {
  const [files, setFiles] = useState([])
  return <div className={page + ' flex flex-col items-center gap-10 py-10'}><h1 className="text-2xl font-semibold">Papers</h1>
    <GlassFileUpload multiple accept="image/*,.pdf,.csv" maxSize={10_000} hint="Up to 10 kB" upload={send} value={files} onValueChange={setFiles} onUploaded={(id) => log('up', id)} />
    <GlassForm onSubmit={async (v) => { log('form', v); await wait(200) }}><GlassField name="cv"><GlassFieldLabel>Your CV</GlassFieldLabel><GlassFileUpload required accept=".pdf" /><GlassFieldError match="valueMissing">Add your CV.</GlassFieldError></GlassField><GlassFormSubmit>Send</GlassFormSubmit></GlassForm></div>
}
