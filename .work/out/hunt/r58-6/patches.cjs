module.exports = [
  // B1 quick-look (and every file mark): a .log is plain text
  ['glass-file.tsx', "text: 'txt md rtf doc docx odt pages epub',", "text: 'txt md log rtf doc docx odt pages epub',"],
  ['glass-quick-look.tsx', 'const PLAIN = /^(txt|md|csv|tsv)$/', 'const PLAIN = /^(txt|md|log|csv|tsv)$/'],
]
