module.exports = [
  ['glass-field.tsx', "vertical: 'grid-cols-[minmax(0,1fr)] ", "vertical: 'content-start grid-cols-[minmax(0,1fr)] "],
  ['glass-number-input.tsx', "import { GlassCounter } from", "import { usePageLocale } from './glass-dates'\nimport { GlassCounter } from"],
  ['glass-number-input.tsx', "const [mode, setMode] = useState<Mode>('drums')", "const lang = usePageLocale(locale)\n  const [mode, setMode] = useState<Mode>('drums')"],
  ['glass-number-input.tsx', "format, locale, wheel, disabled", "format, locale: lang, wheel, disabled"],
  ['glass-form.tsx', "import { flushSync } from 'react-dom'", "import { flushSync, useFormStatus } from 'react-dom'"],
  ['glass-form.tsx', "const { state } = useContext(FormContext)\n  const row", "const { state: own } = useContext(FormContext)\n  const state = useFormStatus().pending ? 'pending' : own\n  const row"],
  ['glass-form.tsx', "const { state } = useContext(FormContext)\n  const pending = state === 'pending'", "const { state: own } = useContext(FormContext)\n  const state = useFormStatus().pending ? 'pending' : own\n  const pending = state === 'pending'"],
  ['glass-input.tsx', "useEffect(() => setTyped(!!field.getValue()))", "useEffect(() => { if (!!field.getValue() !== typed) setTyped(!typed) })"],
  ['glass-spinner.tsx', "if (delay <= 0) return setWaiting(false)", "if (delay <= 0) return waiting ? setWaiting(false) : undefined"],
  ['glass-password-input.tsx', "useEffect(() => setTyped(field.getValue() ?? ''))", "useEffect(() => { const now = field.getValue() ?? ''; if (now !== typed) setTyped(now) })"],
]
