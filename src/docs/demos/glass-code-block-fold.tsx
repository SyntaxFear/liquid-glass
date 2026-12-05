import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'

const code = `
{
  "name": "tide",
  "version": "4.2.0",
  "description": "High and low water for every harbour that has a gauge, and a good guess for the ones that do not",
  "type": "module",
  "scripts": {
    "dev": "vite dev --port 4100",
    "build": "vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "@tide/core": "4.2.0",
    "@tide/react": "4.2.0",
    "react": "^19.2.0"
  },
  "harbours": [
    { "name": "Lisbon", "gauge": true, "mean": 2.08 },
    { "name": "Batumi", "gauge": false, "mean": null }
  ]
}
`

// More than eight lines are folded away: the last of them fade out, and the button brings the rest. The
// long line breaks (`wrap`) in place of scrolling.
export default function Demo() {
  return (
    <div className="flex min-h-[20rem] w-full max-w-md items-start">
      <GlassCodeBlock title="package.json" lang="json" code={code} maxLines={8} wrap />
    </div>
  )
}
