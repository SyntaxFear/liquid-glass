module.exports = [
  // Masonry Grid: what comes while the others stay goes under the column that is shortest in all, not the one that is shortest so far (before the first of them every column is empty: always the first one).
  ['glass-masonry-grid.tsx', "      places.clear()\n      for (const", "      places.clear()\n      // (What comes among others that stay goes by how long the columns are in all: before the first of them each is empty.)\n      const long = stays ? ends.map((_, column) => items.reduce((sum, { item, height }) => sum + (were.get(item)?.column === column ? height + gap : 0), 0)) : ends\n      for (const"],
  ['glass-masonry-grid.tsx', "was.column : ends.findIndex((end) => end <= Math.min(...ends) + 1)", "was.column : long.findIndex((end) => end <= Math.min(...long) + 1)\n        if (!was && stays) long[column] += height + gap"],
]
