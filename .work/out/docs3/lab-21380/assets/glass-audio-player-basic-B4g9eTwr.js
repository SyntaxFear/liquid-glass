import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassAudioPlayer } from "./glass-audio-player-CxRm_Ugg.js";
//#region src/docs/demos/glass-audio-player-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-audio-player-basic.tsx";
/** Where you would have a recording: a murmur with no words in it, as loud as the digits say, written into a WAV file. */
function murmur(syllables) {
	const rate = 8e3;
	const each = .21;
	const size = Math.floor(syllables.length * each * rate);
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
	let turn = 0;
	for (let i = 0; i < size; i++) {
		const at = i / rate / each;
		const loud = Number(syllables[Math.floor(at)]) / 9;
		turn += 2 * Math.PI * (150 + 45 * loud - 12 * (at % 1)) / rate;
		wav.setUint8(44 + i, 128 + 90 * loud * Math.sin(Math.PI * (at % 1)) ** .7 * (.7 * Math.sin(turn) + .3 * Math.sin(2 * turn)));
	}
	return URL.createObjectURL(new Blob([wav], { type: "audio/wav" }));
}
function Demo() {
	const [notes, setNotes] = (0, import_react.useState)({
		hers: "",
		yours: ""
	});
	(0, import_react.useEffect)(() => {
		const made = {
			hers: murmur("0587026430796302574200386740296850037420"),
			yours: murmur("0476305820694037200")
		};
		setNotes(made);
		return () => Object.values(made).forEach((url) => URL.revokeObjectURL(url));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-md flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "ps-4 text-[13px] leading-5 text-neutral-600 dark:text-neutral-400",
				children: "Amara, 9:12"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAudioPlayer, {
				src: notes.hers,
				label: "Voice note from Amara",
				className: "rounded-[28px] rounded-es-[6px]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAudioPlayer, {
				src: notes.yours,
				label: "Your answer",
				tone: "current",
				className: "w-72 self-end rounded-[28px] rounded-ee-[6px] bg-[#1e6ef4] text-white"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 34,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
