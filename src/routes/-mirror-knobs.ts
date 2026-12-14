import type { MIRROR } from '@/components/liquid-glass/engine'

// What the rim mirrors of its surroundings (MIRROR in engine.ts), as sliders: shared by the labs
// that tune it (/mirror-lab, /pull-lab). Not a route: the leading dash keeps the router off it.

export type MirrorKey = keyof typeof MIRROR

// Bumped when the set of values changes, so stale saved ones do not override the kit's.
export const MIRROR_STORE = 'glass-mirror-tuning-5'

// Each knob: its range and what it does.
export const MIRROR_KNOBS: { key: MirrorKey; min: number; max: number; step: number; label: string; hint: string; }[] = [
  { key: 'line', min: 0, max: 1, step: 0.05, label: 'On the rim line', hint: 'How much of the neighbour shows on the line at the rim. The line is as thin as the rim light under the cursor, and gets no thicker' },
  { key: 'band', min: 0, max: 2, step: 0.05, label: 'Picture inside the rim', hint: 'How much of it shows just inside the line; it fades inwards from there' },
  { key: 'depth', min: 0.05, max: 2, step: 0.01, label: 'Picture depth', hint: 'How deep the picture goes (× half the glass): deepest where the neighbour is nearest, thinner round the sides' },
  { key: 'fall', min: 0.2, max: 6, step: 0.05, label: 'Fade inwards', hint: 'How fast it fades from the rim inwards: higher keeps it closer to the rim' },
  { key: 'soft', min: 0, max: 1, step: 0.01, label: 'Softness', hint: 'How blurred the picture is (0 = a sharp mirror image of the neighbour)' },
  { key: 'gain', min: 0, max: 4, step: 0.05, label: 'Gain', hint: 'How much more than its plain difference from the surface a neighbour counts' },
  { key: 'dim', min: 0, max: 1, step: 0.05, label: 'Darker neighbours', hint: 'How much a neighbour darker than the surface dims the rim (0 = not at all)' },
  { key: 'reach', min: 0.1, max: 3, step: 0.05, label: 'Reach', hint: 'How far the rim\'s edge looks (× the glass\'s height): a further neighbour still shows, as a thinner crescent' },
  { key: 'reachMin', min: 0, max: 96, step: 1, label: 'Reach, at least (px)', hint: 'Small glass looks at least this far' },
  { key: 'reachMax', min: 16, max: 240, step: 1, label: 'Reach, at most (px)', hint: 'Tall glass looks no further than this' },
  { key: 'near', min: 0, max: 1, step: 0.05, label: 'Share: near', hint: 'How much of what a point gathers comes from the near end of its look' },
  { key: 'mid', min: 0, max: 1, step: 0.05, label: 'Share: halfway', hint: 'How much comes from halfway along its look' },
  { key: 'far', min: 0, max: 1, step: 0.05, label: 'Share: far end', hint: 'How much comes from the far end of its look' },
  { key: 'bounce', min: 0, max: 1.5, step: 0.05, label: 'Far side of the rim light', hint: 'Its brightness, against the lit side (the old blue edge sat here)' },
  { key: 'tint', min: 0, max: 1, step: 0.05, label: 'Far side takes colour', hint: 'How much of the surroundings\' colour that side takes (0 = always white)' },
]
