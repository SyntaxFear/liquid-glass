import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import {
  Airplane01Icon,
  AnchorIcon,
  Apple01Icon,
  BankIcon,
  Basketball01Icon,
  Bicycle01Icon,
  Bread01Icon,
  Briefcase01Icon,
  Bus01Icon,
  CakeIcon,
  Calculator01Icon,
  Camera01Icon,
  Car01Icon,
  CarrotIcon,
  ChartLineIcon,
  ChessKnightIcon,
  CloudIcon,
  Coffee01Icon,
  CompassIcon,
  DiceFaces01Icon,
  DropletIcon,
  Film01Icon,
  FireIcon,
  FishIcon,
  Flag01Icon,
  Flower01Icon,
  FootballIcon,
  GameController01Icon,
  GiftIcon,
  GuitarIcon,
  HeadphonesIcon,
  HeartIcon,
  Home01Icon,
  IceCream01Icon,
  Idea01Icon,
  Key01Icon,
  Lamp01Icon,
  Leaf01Icon,
  Mail01Icon,
  MailboxIcon,
  Medal01Icon,
  MoonIcon,
  MountainIcon,
  MusicNote01Icon,
  Notebook01Icon,
  PaintBrush01Icon,
  Pen01Icon,
  PinIcon,
  PineTreeIcon,
  Pizza01Icon,
  Plant01Icon,
  Rocket01Icon,
  SailboatIcon,
  Scissor01Icon,
  ShoppingCart01Icon,
  SnowflakeIcon,
  StarIcon,
  Sun01Icon,
  TentIcon,
  Ticket01Icon,
  Train01Icon,
  Tree01Icon,
  TreePalmIcon,
  UmbrellaIcon,
  Wrench01Icon,
} from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'

const SETS: Record<string, [string, IconSvgElement, string][]> = {
  Places: [
    ['home', Home01Icon, 'house'],
    ['bank', BankIcon, 'money'],
    ['mailbox', MailboxIcon, 'post'],
    ['tent', TentIcon, 'camping'],
    ['shopping-cart', ShoppingCart01Icon, 'shop'],
    ['mountain', MountainIcon, 'hike'],
    ['compass', CompassIcon, 'travel way'],
    ['flag', Flag01Icon, 'goal'],
    ['pin', PinIcon, 'place map'],
    ['tree-palm', TreePalmIcon, 'holiday beach'],
  ],
  Nature: [
    ['plant', Plant01Icon, 'garden'],
    ['leaf', Leaf01Icon, 'green'],
    ['flower', Flower01Icon, 'garden'],
    ['tree', Tree01Icon, 'forest'],
    ['pine-tree', PineTreeIcon, 'forest'],
    ['sun', Sun01Icon, 'day weather'],
    ['moon', MoonIcon, 'night'],
    ['cloud', CloudIcon, 'weather'],
    ['snowflake', SnowflakeIcon, 'winter cold'],
    ['umbrella', UmbrellaIcon, 'rain'],
    ['fire', FireIcon, 'hot'],
    ['droplet', DropletIcon, 'water'],
    ['fish', FishIcon, 'animal sea'],
  ],
  Food: [
    ['coffee', Coffee01Icon, 'cup breakfast'],
    ['pizza', Pizza01Icon, 'dinner'],
    ['bread', Bread01Icon, 'bakery'],
    ['ice-cream', IceCream01Icon, 'summer'],
    ['apple', Apple01Icon, 'fruit'],
    ['carrot', CarrotIcon, 'vegetable'],
    ['cake', CakeIcon, 'birthday'],
  ],
  Travel: [
    ['airplane', Airplane01Icon, 'flight'],
    ['train', Train01Icon, 'rail'],
    ['bus', Bus01Icon, 'public'],
    ['car', Car01Icon, 'drive'],
    ['bicycle', Bicycle01Icon, 'bike ride'],
    ['sailboat', SailboatIcon, 'sea'],
    ['rocket', Rocket01Icon, 'space launch'],
    ['anchor', AnchorIcon, 'harbour sea'],
    ['ticket', Ticket01Icon, 'trip'],
  ],
  Hobbies: [
    ['camera', Camera01Icon, 'photo'],
    ['music-note', MusicNote01Icon, 'song'],
    ['guitar', GuitarIcon, 'band'],
    ['headphones', HeadphonesIcon, 'listen'],
    ['paint-brush', PaintBrush01Icon, 'art'],
    ['film', Film01Icon, 'cinema'],
    ['game-controller', GameController01Icon, 'play'],
    ['dice-faces', DiceFaces01Icon, 'game'],
    ['chess-knight', ChessKnightIcon, 'game horse'],
    ['football', FootballIcon, 'sport'],
    ['basketball', Basketball01Icon, 'sport'],
    ['medal', Medal01Icon, 'prize'],
  ],
  Work: [
    ['briefcase', Briefcase01Icon, 'job'],
    ['notebook', Notebook01Icon, 'notes'],
    ['pen', Pen01Icon, 'write'],
    ['calculator', Calculator01Icon, 'sum'],
    ['chart-line', ChartLineIcon, 'figures'],
    ['mail', Mail01Icon, 'letter'],
    ['lamp', Lamp01Icon, 'light desk'],
    ['idea', Idea01Icon, 'bulb light'],
    ['key', Key01Icon, 'lock'],
    ['wrench', Wrench01Icon, 'tool repair'],
    ['scissor', Scissor01Icon, 'cut'],
    ['gift', GiftIcon, 'present'],
    ['star', StarIcon, 'favourite'],
    ['heart', HeartIcon, 'love'],
  ],
}
const ICONS: GlassIcon[] = Object.entries(SETS).flatMap(([group, list]) => list.map(([name, icon, words]) => ({ name, group, keywords: words.split(' '), icon: <HugeiconsIcon icon={icon} strokeWidth={1.8} /> })))

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the plant: the pane swells out of its button, at the icon that is chosen. Write a word (`sea`, `game`) and
// go down with the arrow keys, or scroll: the kinds at the foot follow. The bin beside the search takes the icon
// away. Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its own
// top and left line, fainter towards the edge.
export default function Demo() {
  const [icon, setIcon] = useState<string | null>('plant')
  return (
    <div className="relative isolate flex h-[33rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex h-fit w-78 max-w-full items-center gap-3">
        <GlassIconPicker size="lg" aria-label="Icon of the project" icons={ICONS} value={icon} onValueChange={setIcon} />
        <div className="text-neutral-900 dark:text-white">
          <p className="text-[17px] leading-6 font-semibold">Harbour garden</p>
          <p className="text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">Amara, Jonas and 9 others</p>
        </div>
      </div>
    </div>
  )
}
