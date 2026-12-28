# Barcode Scanner: judge-2, 90 (at 3de59ba1). Goes back.

| | |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 14 of 20 (A2) |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 11 of 15 (A1) |
| demos and page | 5 of 5 |

## A
1. `glass-barcode-scanner.tsx`, `other` and `begin`: once Use another camera was pressed its name is asked for with `exact`, for good. With that camera pulled out (a webcam on a laptop) Try again asks for the one that is gone each time and says "No camera found", though the first one is still there; only a new page helps. From: `device` stays after a problem. To: `setDevice(undefined)` in `fail('missing')`, or as a named camera is not found ask once more by `facingMode`. A case: change to the other, take it out of `cameras`, `ended`, Try again: it is on.
2. The pill's glass keeps the picture of the stage from when it came. In a dialog with `defaultActive` it came while the stage was black, and stays black over the light picture of the camera for as long as it is on; the other way round it stays blue-grey over the black stage once a code was typed. From: nothing tells the glass that the picture has changed. To: what GlassVideoPlayer does, a `scroll` on the stage for the frames the video presents (`requestVideoFrameCallback`, one here and there is enough), and one as `view` changes.

No B.

## Ran
`check`, `consistent`, `scenes` and `eye` pass; the nine pictures looked at. Mine, with a camera that is a canvas: another camera, pulled out, Try again (A1); seven quick presses on Start and Stop, four asked for and three stopped with one on; with the glass on, light and dark, waiting, read and typed, sixty digits; in a dialog from the start (A2).
Not seen: a real camera, Safari, Firefox, a phone, a screen reader.
