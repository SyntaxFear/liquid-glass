import { useSyncExternalStore } from 'react'

import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { HARNESSES } from '@/docs/agents'
import { pageBySlug } from '@/docs/nav'

import { CopyButton } from './code'
import type { Locale } from './i18n'
import { DocLink } from './links'
import { UI } from './ui'

// One choice for the whole site, remembered across visits, as the package manager's (code.tsx).
const KEY = 'liquid-glass-agent'
const listeners = new Set<() => void>()
const readAgent = () => {
  try {
    return HARNESSES.find((h) => h.id === localStorage.getItem(KEY))?.id ?? ''
  } catch {
    return ''
  }
}
const setAgent = (id: string) => {
  try {
    localStorage.setItem(KEY, id)
  } catch {}
  listeners.forEach((l) => l())
}
const listen = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}

/** A component's prompt, written for the harness that is chosen: only its first words change, the call of the skill. */
export function AgentPrompt({ code, locale }: { code: string; locale: Locale }) {
  const t = UI[locale].docs
  const agent = useSyncExternalStore(listen, readAgent, () => '')
  const harness = HARNESSES.find((h) => h.id === agent)
  const text = harness?.call ? `${harness.call} ${code}` : code
  return (
    <div className="flex flex-col gap-3">
      <p className="text-body text-muted-foreground">{t.promptText}</p>
      <div className="overflow-hidden rounded-xl border border-border bg-code">
        <div className="flex h-11 items-center justify-between gap-3 border-b border-border pr-1.5 pl-2">
          <NativeSelect aria-label={t.agent} value={agent} onChange={(e) => setAgent(e.target.value)}>
            <NativeSelectOption value="">{t.anyAgent}</NativeSelectOption>
            {HARNESSES.map((h) => (
              <NativeSelectOption key={h.id} value={h.id}>
                {h.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <CopyButton text={text} locale={locale} />
        </div>
        {/* A prompt is read, not run: its lines wrap. */}
        <pre tabIndex={0} aria-label={t.prompt} className="thin-bar max-h-[320px] overflow-auto px-4 py-3.5 font-mono text-ui leading-[1.7] whitespace-pre-wrap text-foreground [overflow-wrap:anywhere] focus-visible:outline-offset-[-2px]">
          {text}
        </pre>
      </div>
      <p className="text-ui text-muted-foreground">
        <DocLink page={pageBySlug('ai')!} locale={locale} hash={harness?.id} className="underline-offset-4 hover:text-foreground hover:underline">
          {t.promptSetup} →
        </DocLink>
      </p>
    </div>
  )
}
