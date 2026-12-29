# r22-2
B wheel-picker (docs): options that change under a value kept by the parent (Jan 31 -> Feb): wheel stands quiet on 29, form sends no day, parent still has 31, told nothing. Page says nothing. a/Birthday
B duration-picker (docs): `min / max`: "By default from nothing to under a day": units ['minutes'] alone ends at 59 min, ['minutes','seconds'] too. a/Units
B seat-picker: another hall under the same picker (rows change): a picked seat that is not on the new plan stays picked: sent, counted in max, nowhere seen. Booking Slots lets go in the same case. glass-seat-picker.tsx:232-242, patches.cjs, c/Shows
A gauge: a reading with a decimal and a unit (25.5°C, 98.6°F, 99.5%, 65 mph at md) is cut at its end: glass-gauge.tsx:111 counts every letter as one figure and ° as a point. patches.cjs, e/Scales
B storage-meter: in a Hebrew or Persian page the legend says "GB 41" (the line over the bar is right). glass-storage-meter.tsx:331 span -> bdi. patches.cjs, e/Rtl
