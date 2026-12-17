// The jobs, written out, by keys alone. JOB=...
module.exports = async ({ open }) => { const J = {
  signup: 'Tab*11 Enter:900 "Mina" Tab*3 "mina@example.org" Tab*2 "defgh123" Tab*2 "05031990" Tab Enter:700 Escape:700 Tab Space:200 Tab Enter:1500 Tab*2 "5551" Enter:900 "23456" Enter:1500 Tab "482195" Tab:900 Shift+Tab*2 Tab Control+a "482196" F6:900 Tab*3',
  pay: 'Tab*2 "4242" Tab*2 "04/29" Tab*2 "123" Tab*2 "po" Tab*4 Enter:1500 ArrowRight*2 End:1800 Tab:1500 Tab*2',
  undo: 'Tab*2 Enter:500 ArrowDown Enter:900 F6:300 Tab Enter:900 Tab*9 Space:500 Tab*3 Space:500 Tab*9 Tab ArrowRight*2 Enter:900 Tab*2 F6:300 Tab Enter:900 Tab*2',
  upload: 'Tab Enter:900 Tab Enter:500 Tab ArrowDown:300 Tab:300 Enter:1500 Tab:300 Shift+Tab*2 Delete:700 Delete:700 Tab',
  book: 'Tab "02012027" "02052027" Tab*2 Enter:900 Tab ArrowUp Tab ArrowUp Escape:900 Tab*2 ArrowRight*2 Tab "Ana" Tab*2 "0430P" Tab Enter:900 ArrowDown*2 Enter:700 Tab "Late" Control+Enter:300 Tab Enter:1500 ArrowRight End:1500 Escape:900 Tab',
  edit: 'Tab*3 "oak" Tab*3:300 Tab Enter:500 Tab*4 Enter:500 Control+a "New name" Enter:900 Tab ArrowDown:500 ArrowDown Enter:700 Tab ArrowUp:300 Tab*5 Space:300 Tab Enter:500 ArrowDown Enter:1200 F6:300 Tab Enter:900 Tab',
  edit2: 'Tab Enter:700 "Lamp" Tab*3 Tab Enter:500 "03052027" Enter:1300 F6:300 Escape:300 Tab Enter:500 ArrowDown Enter:500 Space:300 ArrowDown Space:300 Escape:600 Tab Backspace:500 Tab*2 Enter:500 Escape:400 Tab*2 Space:400 Tab*4',
  edit3: 'Tab*5 Space:500 Tab*60:20 Tab*10',
  chat: 'Tab "kw":400 Tab*2 Shift+Tab Enter:900 Tab*3 Enter:500 Enter:700 Tab:300 ArrowUp:300 ArrowUp:300 Tab*3 "Hello" Enter:2500 Tab Enter:900 Tab:700 Tab Enter:900 Shift+Tab*6',
  settings: 'Tab*2 Enter:500 Tab*4 Space:300 Tab*2 Tab Enter:500 ArrowDown Enter:500 Tab "1130P" Tab Tab ArrowDown Tab ArrowRight:300 Shift+Tab*7',
  settings2: 'Tab*3 Enter:500 Tab*3 Enter:500 Tab Enter:1200 Tab*2 Tab Enter:700 "DELETE" Tab*2 Enter:900 Tab',
  settings3: 'Tab*8 Tab*2 "x" Tab Control+a "lis":500 ArrowDown Enter:500 Tab*2 "ger":500 ArrowDown Enter:500 Backspace:300 Backspace:300 Tab "Food" Enter:300 ArrowLeft Backspace:400 Tab Enter:600 Tab*2 Escape:600 Tab Enter:700' }
  for (const j of (process.env.JOB ?? Object.keys(J).join()).split(',')) { const h = await open(j.replace(/\d$/, ''), { width: 1280, height: 800, reduced: !process.env.MOVE }); console.log('== ' + j); h.p.on('filechooser', (f) => f.setFiles([{ name: 'plan.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(900, 1) }, { name: 'budget.csv', mimeType: 'text/csv', buffer: Buffer.alloc(900, 1) }, { name: 'huge.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(90000, 1) }].slice(0, f.isMultiple() ? 3 : 1))); await h.keys(process.env.K ?? J[j]); console.log('log', await h.log(), 'errs', h.errs); process.env.SHOT && await h.shot(process.env.SHOT); await h.close() } }
