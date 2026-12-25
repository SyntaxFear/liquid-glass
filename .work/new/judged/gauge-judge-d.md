# Gauge, judge-d, second time: 98. Passed.
B only (`glass-gauge.tsx`):
1. 10 px figures for ordinary readings ("12,345" at sm, "1,234,567" at md has room for 12): count `[.,'°\s]` as 0.4 of a character in both lines of 315-316, and `* 10 > wide` → `* 12 > wide`, so that the short form comes before 10 px.
2. The target dot in the plain ring turns white before the fill is there (181): `transition-[fill] duration-150` with a delay of about 200 ms when it turns white, `motion-reduce:transition-none`.
