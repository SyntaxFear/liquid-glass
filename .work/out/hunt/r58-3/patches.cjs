// [file, from, to] tried repairs (PATCH=.work/out/hunt/r58-3/patches.cjs)
module.exports = [
 // B1: Product Card whose title is a router's link (docs) and the next product at the same price in the same place: it is another one
 ['glass-product-card.tsx', "typeof title === 'string' ? title : ''", "title && typeof title === 'object' && 'props' in title ? Object.values(title.props as object).filter((part) => typeof part === 'string').join() : title"],
 // B2: Flip Card with an empty required field on its hidden side, and another empty one before it in the form: the first one is asked for first
 ['glass-flip-card.tsx', "children[flipped ? 1 : 0].querySelector(':invalid')) return", "children[flipped ? 1 : 0].querySelector(':invalid') || [...((event.target as HTMLInputElement).form?.elements ?? [event.target as Element])].find((field) => field.matches(':invalid:not(fieldset)')) !== event.target) return"],
]
