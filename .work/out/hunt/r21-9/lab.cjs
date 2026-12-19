// node lab.cjs <script>: lib.run with scenes.tsx, muted, and Chromium's fake microphone
const fs = require('fs'), path = require('path'), T = '/home/claude/liquid-glass/.work/tools/'
const pw = require((() => { for (const n of ['playwright', 'playwright-core', process.env.PLAYWRIGHT].filter(Boolean)) try { return require.resolve(n, { paths: [T] }) } catch {} })())
const go = pw.chromium.launch.bind(pw.chromium)
pw.chromium.launch = (o) => go({ ...o, args: [...o.args, '--mute-audio', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required'] })
const lib = require(T + 'lib.cjs'), w = fs.writeFileSync
fs.writeFileSync = (f, d, ...o) => { if (/\.lab\/\d+\/main\.tsx$/.test(f)) { for (const n of ['scenes.tsx', 'scroller-new.tsx', 'audio-new.tsx']) fs.copyFileSync(__dirname + '/' + n, path.dirname(f) + '/' + n); d = "import * as mine from './scenes'\n" + d.replace('?.() ??', '?.() ?? ((mine as any)[d] ? Promise.resolve({ default: (mine as any)[d] }) : null) ??') } return w(f, d, ...o) }
lib.run('main', require(path.resolve(process.argv[2])))
