# Round 51, list 7
Apps: trip.tsx (travel: story viewer, page header, language, radar, quick look, pdf, share, book, result, ticket), work.tsx (a firm's books), home.tsx (a house on a phone), fest.tsx (parts in parts). Scripts of the same name; run with run.sh <tsx> <cjs>.
## B1 story-viewer: `actions` that differ from story to story: the focus on such a button is lost as the next story comes, and the arrows and the space bar (pause) do nothing until Tab
fest.tsx App, foc.cjs: fails now, passes patched. glass-story-viewer.tsx, the layout effect that says "The focus was in what is gone with the person": `[person.id]` -> `[person.id, idOf(story)]`.
No A. Seen, left: a Page Header without `back` or `actions` right under a Navbar stands about 6 px from it (room of the page's own); a figure of a chart's pane rolls about a second (its counter); a Popover in a header's bar covers the button beside it; an unseen PDF Viewer in a Sheet does not take the keys until Tab.
