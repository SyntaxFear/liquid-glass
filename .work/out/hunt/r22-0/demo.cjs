module.exports = async ({ open, ok }) => { const p = await open('demo/Basic', { nogl: true }); ok('there', (await p.textContent('#root')) !== null, await p.innerHTML('#root')); await p.done() }
