import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'

export default function X() { return (<>
<GlassStoryViewer
  people={[
    {
      id: 'ana',
      name: 'Ana',
      src: '/people/ana.jpg',
      stories: [
        { id: '1', src: '/bay.jpg', alt: 'A boat in a bay', caption: 'Batumi, in the evening', when: '2h' },
        { id: '2', src: '/still.jpg', video: '/walk.mp4', alt: 'A walk by the sea' },
      ],
    },
  ]}
  onSeen={(story, person) => save(person.id, story.id)}
/>

</>) }
