// The components as they stood at 9261d08b: PATCH=.work/out/hunt/r24-8/base.cjs
const cp = require('child_process'), fs = require('fs'), R = '/home/user/liquid-glass', G = (a) => cp.execSync(`git ${a}`, { cwd: R, encoding: 'utf8', maxBuffer: 1 << 28 })
module.exports = G('diff --name-only 9261d08b..HEAD -- src/components').trim().split('\n').map((f) => [f.split('/').pop(), fs.readFileSync(R + '/' + f, 'utf8'), G(`show 9261d08b:${f}`)])
