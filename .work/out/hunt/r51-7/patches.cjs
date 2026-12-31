module.exports = [
  // story-viewer:566: the focus was in an action that went with the story, not only with the person
  ['glass-story-viewer.tsx', `    if (document.activeElement === document.body) focusPane()
  }, [person.id])`, `    if (document.activeElement === document.body) focusPane()
  }, [person.id, idOf(story)])`],
]
