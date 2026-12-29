# Round 31, hunter 5: findings as found

## B1 masonry-grid: a search over it, with the pointer lying on the grid
Who: somebody types in the search field over a board, having moved the mouse out of the way, onto the cards. What stays, stays in the column it had: four cards in one column and two empty, or the first column empty; it does not close up after the pointer has left either.
glass-masonry-grid.tsx:117 `lay(isInUse(grid))`: only when the focus is not somewhere else (patches.cjs 1). Script: ONLY=search ./go.sh a b: 2 fail, pass with PATCH; standing test ALL PASS.
Nearest thing to an A here, but nothing is lost and all is read.

## B2 masonry-grid: printed, the cards lie over each other
Who: somebody prints a board (A4 is narrower than the window). The margins measured for the window stay, the words wrap in narrower columns: each card covers the foot of the one above it.
glass-masonry-grid.tsx:126: + `print:[&>*]:mt-0! print:[&>*]:row-auto! print:[&>*]:col-auto!`: rows, as before the script (patches.cjs 2). ONLY=print ./go.sh a b writes Board.pdf: look.

## B3 page-header: printed from half way down, its bar covers a line and the page's name is missing
Who: somebody scrolls an order or an invoice and prints it. The bar lies where it stood, over "Item 8"; at the head of the sheet there is an empty place, for the large name and the line under it are faded away.
glass-page-header.tsx, `print:` words in 7 class names (patches.cjs 3-9): on paper the header stands at the head of the page, whole, without glass. S=Order ONLY=print ./go.sh d e writes p-Order-light.pdf: look.

## B4 download-button (docs): closed away while it runs, the download stops without a word
Who: somebody presses "Export the year" in a dialog and shuts the dialog. Nothing is saved, nothing says so. It is meant so (the type says it, standing test "Leaves"), but the page does not say it. Repair: one sentence in the docs (patches.cjs `.docs`). ONLY=bills ./go.sh g g.

## B5 map: a `value` that is told many times a second is not followed
Who: a developer who lets a Joystick (its page: "a camera, a crane") or a clock move the map through `value`. While the stick is held the map goes 43 px where 245 were asked for, and the rest comes in one go once it is let go; a taxi in the middle runs 7 to 11 px ahead and back. Each first small step begins a flight, and what comes during it is left out.
glass-map.tsx, the effect on [lat, lng, zoom]: a step under 12 px at the same zoom is taken at once (patches.cjs 10). ./go.sh g h: fails, also in docs3; passes with PATCH; Map's standing test passes with it (run in three parts).
