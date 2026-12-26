// The jobs by keys alone, with what is said. JOB=signup,...
module.exports = async ({ open }) => { const J = {
  signup: 'Tab*12 Enter:500', pay: 'Tab*14' , upload: 'Tab*8', undo: 'Tab*16', shop: 'Tab*22', book: 'Tab*22', settings: 'Tab*30', chat: 'Tab*22', edit: 'Tab*26' }
  for (const j of (process.env.JOB ?? Object.keys(J).join()).split(',')) { const h = await open(j, { width: 1280, height: 800, reduced: true }); console.log('== ' + j); await h.keys(process.env.K ?? J[j]); console.log('log', await h.log(), 'errs', h.errs); await h.close() } }
