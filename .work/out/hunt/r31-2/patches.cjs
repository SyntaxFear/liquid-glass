module.exports = [
  // 1 bento-grid: a <picture> of yours is cut to fit as an <img> is
  ['glass-bento-grid.tsx', '[&>:is(img,video)]:object-cover`}>{media}', '[&>:is(img,video)]:object-cover [&>picture>img]:absolute [&>picture>img]:inset-0 [&>picture>img]:size-full [&>picture>img]:object-cover`}>{media}'],
  // 2 leaderboard: one alone on the podium stands in the middle
  ['glass-leaderboard.tsx', "face: 'xl', order: 'order-2' }", "face: 'xl', order: 'order-2 col-start-2' }"],
]
