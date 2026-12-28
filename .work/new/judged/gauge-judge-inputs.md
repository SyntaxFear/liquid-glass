# Gauge at 1f8c49cb, judge-inputs: 99, no A
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 14 / 15 | 10 / 10 | 15 / 15 | 5 / 5 |

## B
1. The target's dot on the unfilled ring is hard to find at `sm` and in dark: about 2 px across the ring's middle, grey on grey (`glass-gauge.tsx`, `DOT = 0.3`). By eye, not measured. It is the only sign of a target there; `0.36` at `sm`, or leave it.

## Ran
Demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: all three sizes with and without a tube, with zones, a target, a scale of its own, no reading, beside Progress Circle in both themes; frames from 20 to 95.5 across two zones: one length of fill, the colour goes over within the first frames, the digits roll whole.
By reading: the name, the range and the one sentence for a screen reader; the zone's word stands with its colour.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.
