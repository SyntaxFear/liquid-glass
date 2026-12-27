import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCodeEditor, type GlassCodeToken } from '@/components/liquid-glass/glass-code-editor'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'

const WORDS = /('[^'\n]*'?)|(--.*)|\b(select|from|where|and|or|order by|group by|limit|join|on|as|desc|asc|insert|into|values|update|set|delete)\b|(\b\d+(?:\.\d+)?\b)/gi

/** A language the kit does not know: a few lines that say what each word is. */
const sql = (code: string): GlassCodeToken[][] =>
  code.split('\n').map((line) => {
    const tokens: GlassCodeToken[] = []
    let at = 0
    for (const found of line.matchAll(WORDS)) {
      if (found.index > at) tokens.push({ text: line.slice(at, found.index) })
      tokens.push({ text: found[0], kind: found[1] ? 'string' : found[2] ? 'comment' : found[3] ? 'keyword' : 'number' })
      at = found.index + found[0].length
    }
    if (at < line.length) tokens.push({ text: line.slice(at) })
    return tokens
  })

// In a form it is a field as every other. Send it empty: it shakes and says what is missing. The colours are from a
// reader of the page's own, for SQL.
export default function Demo() {
  const [sent, setSent] = useState(0)
  return (
    <form
      className="flex w-full max-w-md flex-col gap-4 text-neutral-900 dark:text-white"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(String(new FormData(event.currentTarget).get('query')).split('\n').length)
      }}
    >
      <GlassField name="query">
        <GlassFieldLabel>Query</GlassFieldLabel>
        <GlassCodeEditor required lang="sql" highlight={sql} rows={6} defaultValue={"select name, seats\nfrom boats\nwhere pier = 4 and seats > 30\norder by name -- the large ones"} />
        <GlassFieldHint>Reads only. Nothing is changed.</GlassFieldHint>
        <GlassInputError match="valueMissing">Write a query first.</GlassInputError>
      </GlassField>
      <div className="flex items-center justify-between gap-4">
        <span role="status" className="min-w-0 text-sm text-neutral-600 dark:text-neutral-400">
          {sent ? `Sent: ${sent} lines` : 'Not sent yet'}
        </span>
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          Run
        </GlassButton>
      </div>
    </form>
  )
}
