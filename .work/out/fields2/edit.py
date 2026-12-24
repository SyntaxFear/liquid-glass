def ed(f, *pairs):
    s=open(f).read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: print('!!',f,n,a[:90]); continue
        s=s.replace(a,b)
    open(f,'w').write(s)
ed('glass-multi-select.tsx',
("\n  return (\n    <Combobox<V, true>","\n  // Nothing more can be chosen and nothing is typed: the input asks for no room, or it would hold a line of its own open, empty.\n  const spent = full && !summary && !list.query\n  return (\n    <Combobox<V, true>"),
("flexBasis: `${list.query.length + 1}ch`","flexBasis: spent ? 0 : `${list.query.length + 1}ch`"),
("max-w-full min-w-8! grow text-ellipsis ${s.input} ${values.length && !summary ? 'ms-1' : ''}","max-w-full ${spent ? 'min-w-0!' : 'min-w-8!'} grow text-ellipsis ${s.input} ${spent ? '-ms-1' : values.length && !summary ? 'ms-1' : ''}"),
)
ed('glass-field-list.tsx',
("import { useEffect, useMemo,","import { SelectInput } from '@ui-sdk/react/select'\nimport { useEffect, useMemo,"),
("type Side = 'top' | 'bottom'\n","""/** The search over a list of Select's (`parts`), as GlassSelect has it: its `header`. `label` is its placeholder and its name. */
export const GlassFieldListSearch = ({ label }: { label: string }) => (
  <div data-glass-item="" style={placed(0)}>
    <div className="flex h-10 items-center gap-2.5 px-3.5">
      <Glyph name="search" className="opacity-60" />
      <SelectInput
        aria-label={label}
        placeholder={label}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        className="h-full min-w-0 flex-1 bg-transparent text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-[15px]"
      />
    </div>
    {/* (Select's own hairline: 10%, and not LINE's 15.) */}
    <div aria-hidden className="mx-3.5 mb-1.5 h-px bg-current/10" />
  </div>
)

type Side = 'top' | 'bottom'
"""),
)
s=open('glass-phone-input.tsx').read()
a=s.index("        header={\n"); b=s.index("        }\n      >\n",a)
s=s[:a]+"        header={<GlassFieldListSearch label={searchLabel} />}\n"+s[b+len("        }\n"):]
s=s.replace("SelectGroupLabel, SelectInput, SelectItem","SelectGroupLabel, SelectItem").replace("type ClipboardEvent, type CSSProperties, type FormEvent","type ClipboardEvent, type FormEvent").replace("import { GlassFieldList, type","import { GlassFieldList, GlassFieldListSearch, type")
open('glass-phone-input.tsx','w').write(s)
ed('glass-password-input.tsx',("const TURN = { all","// kit-ok: the turn of the dots is the component's own motion\nconst TURN = { all"))
ed('glass-otp-input.tsx',("const CARET = '@key","// kit-ok: a caret's own blink\nconst CARET = '@key"))
ed('../../docs/demos/glass-textarea-basic.tsx',
("import { Field, FieldLabel } from '@ui-sdk/react/field'\nimport { useLayoutEffect, useRef, useState }","import { useState }"),
("import { GlassInputError } from '@/components/liquid-glass/glass-input'\nimport { followGlass } from '@/components/liquid-glass/glass-layer'\n","import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'\n"),
("// Press Send with the field empty: the Field shakes and the message rises in under it, and Send\n// makes room for it (`onShownChange`); the glass of what moves is told (`followGlass`).\n","// Press Send with the field empty: the field shakes and the message rises in under it, and Send\n// makes room for it.\n"),
("""  const [missing, setMissing] = useState(false)
  const row = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (row.current) followGlass(row.current)
  }, [missing])
""",""),
('"flex w-80 max-w-full flex-col"','"flex w-80 max-w-full flex-col gap-3"'),
('<Field name="note" className="flex flex-col gap-2">','<GlassField name="note">'),
('<FieldLabel className="px-4 text-sm font-medium text-neutral-900 dark:text-white">Note for the driver</FieldLabel>','<GlassFieldLabel>Note for the driver</GlassFieldLabel>'),
("""          <GlassInputError match="valueMissing" onShownChange={setMissing}>
            Write a note first.
          </GlassInputError>
        </Field>
""","""          <GlassFieldError match="valueMissing">Write a note first.</GlassFieldError>
        </GlassField>
"""),
("""        <div ref={row} className={`mt-3 flex justify-end transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${missing ? 'translate-y-9' : ''}`}>
          <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
            {sent ? 'Sent' : 'Send'}
          </GlassButton>
        </div>
""","""        <GlassButton type="submit" material="tinted" className="self-end bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {sent ? 'Sent' : 'Send'}
        </GlassButton>
"""),
)
