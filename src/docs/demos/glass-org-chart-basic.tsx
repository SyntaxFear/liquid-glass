import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'

const house: GlassOrgItem[] = [
  {
    value: 'ana',
    label: 'Ana Beridze',
    description: 'Owner',
    children: [
      {
        value: 'mateo',
        label: 'Mateo Silva',
        description: 'Kitchen',
        children: [
          { value: 'yuki', label: 'Yuki Tanaka', description: 'Bread' },
          { value: 'omar', label: 'Omar Haddad', description: 'Wine' },
        ],
      },
      {
        value: 'lena',
        label: 'Lena Vogt',
        description: 'Rooms',
        children: [
          { value: 'ines', label: 'Ines Duarte', description: 'Upper floor' },
          { value: 'paul', label: 'Paul Meyer', description: 'Garden house' },
          { value: 'nia', label: 'Nia Okoye', description: 'Linen' },
        ],
      },
      { value: 'tom', label: 'Tom Lindqvist', description: 'Garden' },
    ],
  },
]

// Press somebody: clear glass lies over them, and the line up to the top turns blue. The disc under a plate
// folds in who stands below it. With the keys it goes as in any tree.
export default function Demo() {
  return <GlassOrgChart aria-label="The house" items={house} defaultValue="ines" />
}
