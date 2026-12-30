import L from '@/docs/demos/glass-lightbox-basic'
import Q from '@/docs/demos/glass-quick-look-basic'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { people } from './hand'
export const Box = () => <main className="p-6"><L /></main>
export const Look = () => <main className="p-6"><Q /></main>
export const Story = () => <main className="p-6"><GlassStoryViewer people={people} duration={Infinity} /></main>
