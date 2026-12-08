import { useState } from 'react'

import { GlassCodeBlock, GlassInlineCode } from '@/components/liquid-glass/glass-code-block'
import { GlassText } from '@/components/liquid-glass/glass-typography'

const add = { npm: 'npm install', pnpm: 'pnpm add', yarn: 'yarn add' }
const run = { npm: 'npm run', pnpm: 'pnpm', yarn: 'yarn' }
const files = (of: typeof add, rest: string, said = '') => Object.entries(of).map(([name, start]) => ({ name, code: `$ ${start} ${rest}${said}` }))

// One choice for both blocks: press a tab in either. A line that begins with $ is a command: the sign is
// not copied, and neither is what the command said, the quiet lines under it.
export default function Demo() {
  const [tool, setTool] = useState('pnpm')
  return (
    <div className="flex w-full max-w-md flex-col gap-4 text-neutral-900 dark:text-white">
      <GlassText>
        Add the package, then start the tides. They listen on <GlassInlineCode>localhost:4100</GlassInlineCode>.
      </GlassText>
      <GlassCodeBlock lang="bash" files={files(add, '@tide/core @tide/react')} value={tool} onValueChange={setTool} />
      <GlassCodeBlock lang="bash" files={files(run, 'tides --port 4100', '\nready in 212 ms\nhigh water at 14:20')} value={tool} onValueChange={setTool} />
    </div>
  )
}
