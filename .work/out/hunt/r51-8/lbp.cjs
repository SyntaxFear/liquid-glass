module.exports=[['glass-lightbox.tsx',"if (bottom < 0 || top > innerHeight || right < 0 || left > innerWidth) thumb.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' })",
`let away = bottom < 0 || top > innerHeight || right < 0 || left > innerWidth
    // (Or in a box that scrolls: a carousel, a strip.)
    for (let box = thumb.parentElement; box && box !== document.body && !away; box = box.parentElement) {
      if (getComputedStyle(box).overflowX === 'visible') continue
      const cut = box.getBoundingClientRect()
      const [x, y] = [(left + right) / 2, (top + bottom) / 2]
      away = x < cut.left || x > cut.right || y < cut.top || y > cut.bottom
    }
    if (away) thumb.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' })`]]
