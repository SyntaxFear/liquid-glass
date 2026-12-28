/** What a piece of code in the docs is, by its title: `terminal`, `prompt`, a file's name, or nothing for the usual TSX. */
export type CodeLang = 'tsx' | 'css' | 'bash' | 'json' | 'text'

export const langOf = (title?: string): CodeLang =>
  title === 'terminal' ? 'bash' : title === 'prompt' || title?.endsWith('.md') ? 'text' : title?.endsWith('.json') ? 'json' : title?.endsWith('.css') ? 'css' : 'tsx'
