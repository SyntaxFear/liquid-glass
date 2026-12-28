import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassAudioPlayer } from "./glass-audio-player-CxRm_Ugg.js";
//#region src/docs/demos/glass-audio-player-card.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-audio-player-card.tsx";
/** Where you would have an album: a tune for a music box, a note (or a rest) for every beat, written into a WAV file. */
function tune(notes, beat) {
	const rate = 11025;
	const size = Math.floor((notes.length * beat + 1.2) * rate);
	const wav = new DataView(new ArrayBuffer(44 + size));
	[
		1380533830,
		36 + size,
		1463899717,
		1718449184,
		16,
		65537,
		rate,
		rate,
		524289,
		1684108385,
		size
	].forEach((word, i) => wav.setUint32(i * 4, word, word < 1342177280));
	const sound = new Float32Array(size);
	notes.forEach((note, n) => {
		const from = Math.floor(n * beat * rate);
		const turn = 2 * Math.PI * 440 * 2 ** ((note - 69) / 12) / rate;
		for (let i = 0; note && from + i < size && i < rate * 1.2; i++) sound[from + i] += Math.sin(turn * i) * Math.exp(-4.5 * i / rate) * Math.min(1, i / 60) * (n % 4 ? .22 : .34);
	});
	sound.forEach((value, i) => wav.setUint8(44 + i, 128 + 127 * Math.max(-1, Math.min(1, value))));
	return URL.createObjectURL(new Blob([wav], { type: "audio/wav" }));
}
var songs = [
	{
		title: "Night Tram",
		colours: [
			"#24304f",
			"#f7c873",
			"#c8402f"
		],
		beat: .24,
		notes: [
			69,
			0,
			76,
			74,
			72,
			0,
			69,
			0,
			67,
			0,
			72,
			71,
			69,
			0,
			0,
			0,
			69,
			0,
			76,
			74,
			77,
			0,
			76,
			0,
			72,
			71,
			69,
			67,
			69,
			0,
			0,
			0
		]
	},
	{
		title: "Rain on Rustaveli",
		colours: [
			"#2f6f8f",
			"#8cc3d1",
			"#fdf6ea"
		],
		beat: .26,
		notes: [
			64,
			67,
			71,
			67,
			64,
			67,
			71,
			74,
			62,
			66,
			69,
			66,
			62,
			66,
			69,
			72,
			60,
			64,
			67,
			64,
			60,
			64,
			67,
			71,
			59,
			62,
			66,
			69,
			64,
			0,
			0,
			0
		]
	},
	{
		title: "The Long Way Home Along the River",
		colours: [
			"#8f5f7d",
			"#f6b38b",
			"#fff1c9"
		],
		beat: .22,
		notes: [
			72,
			0,
			0,
			71,
			69,
			0,
			67,
			0,
			65,
			0,
			0,
			67,
			69,
			0,
			0,
			0,
			72,
			0,
			0,
			74,
			76,
			0,
			72,
			0,
			71,
			0,
			69,
			0,
			67,
			0,
			0,
			0
		]
	}
];
/** The sleeve: flat shapes in the colours of the song. */
var Cover = ({ colours: [ground, one, two] }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	viewBox: "0 0 64 64",
	"aria-hidden": true,
	children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: ground,
			d: "M0 0h64v64H0z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 31,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
			cx: "42",
			cy: "22",
			r: "11",
			fill: one
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 32,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: two,
			d: "M0 44q8-5 16 0t16 0 16 0 16 0v20H0z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 5
		}, void 0)
	]
}, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 30,
	columnNumber: 3
}, void 0);
function Demo() {
	const [at, setAt] = (0, import_react.useState)(0);
	const [src, setSrc] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const url = tune(songs[at].notes, songs[at].beat);
		setSrc(url);
		return () => URL.revokeObjectURL(url);
	}, [at]);
	const go = (by) => setAt((at + by + songs.length) % songs.length);
	const { title, colours } = songs[at];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAudioPlayer, {
		variant: "card",
		src,
		title,
		artist: "Loma & Co",
		cover: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Cover, { colours }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 49,
			columnNumber: 93
		}, this),
		onPrevious: () => go(-1),
		onNext: () => go(1),
		onEnded: () => go(1)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 49,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
