module.exports = [
  ['glass-lightbox.tsx', "inline: 'center', behavior: 'instant' })\n    return", "inline: 'nearest', behavior: 'instant' })\n    return"],
]
module.exports.push(
  ['glass-breadcrumb.tsx', "import { Children, cloneElement,", "import { Children, Fragment, cloneElement, isValidElement,"],
  ['glass-breadcrumb.tsx', "/** One level: a link", "/** The levels, also those in a fragment (`{board && <>…</>}`). */\nconst levelsOf = (children: ReactNode): ReactNode[] => Children.toArray(children).flatMap((child) => (isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment ? levelsOf(child.props.children) : [child]))\n\n/** One level: a link"],
  ['glass-breadcrumb.tsx', 'const levels = Children.toArray(children)', 'const levels = levelsOf(children)'],
)
