import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
const pic = (a: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280"><path fill="${a}" d="M0 0h720v1280H0z"/></svg>`)}`
const people = [{ id: 'mia', name: 'Mia', stories: [{ id: '1', src: pic('#23395d'), alt: 'Blue' }, { id: '2', src: pic('#27493c'), alt: 'Green' }] }]
export const Plain = () => <GlassStoryViewer people={people} duration={30} actions={(_, s) => <GlassLikeButton label={`Like ${s.alt}`} size="lg" />} />
export const Keyed = () => <GlassStoryViewer people={people} duration={30} actions={(_, s) => <GlassLikeButton key={s.id} label={`Like ${s.alt}`} size="lg" />} />
