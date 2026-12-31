import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
export const Emoji = () => <><GlassCodeEditor aria-label="plain" defaultValue={'xx (a) b'} /><GlassCodeEditor aria-label="emoji" defaultValue={'\u{1F600} (a) b'} /><GlassCodeEditor aria-label="tsx" lang="tsx" defaultValue={'const a = <p>\u{1F600} (new)</p>'} /></>
