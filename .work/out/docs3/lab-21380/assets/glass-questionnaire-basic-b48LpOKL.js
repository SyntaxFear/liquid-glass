import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassQuestionnaire } from "./glass-questionnaire-CkqsS_Sm.js";
//#region src/docs/demos/glass-questionnaire-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-questionnaire-basic.tsx";
var questions = [
	{
		id: "who",
		title: "Who is coming along?",
		required: true,
		options: [
			{
				value: "one",
				label: "Just me"
			},
			{
				value: "two",
				label: "Two of us"
			},
			{
				value: "family",
				label: "A family",
				description: "Rooms next to each other, dinner at seven"
			}
		],
		other: true
	},
	{
		id: "likes",
		type: "multiple",
		title: "What should there be time for?",
		description: "As many as you like.",
		options: [
			{
				value: "walks",
				label: "Long walks"
			},
			{
				value: "food",
				label: "Good food"
			},
			{
				value: "old",
				label: "Old towns"
			},
			{
				value: "nothing",
				label: "Nothing at all"
			}
		]
	},
	{
		id: "pace",
		type: "scale",
		title: "How full should a day be?",
		minLabel: "One thing",
		maxLabel: "Every hour"
	},
	{
		id: "more",
		type: "text",
		title: "Anything we should know?",
		placeholder: "A knee, a birthday, a fear of boats"
	}
];
var COLS = 13;
var ROWS = 7;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 3) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
/** Sends the answers. Yours asks a server. */
var send = () => new Promise((done) => setTimeout(done, 1200));
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex min-h-[26rem] w-full max-w-xl items-start justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
			children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative size-10",
				style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 54,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 55,
					columnNumber: 13
				}, this)]
			}, i, true, {
				fileName: _jsxFileName,
				lineNumber: 53,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 51,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassQuestionnaire, {
			"aria-label": "About your trip",
			questions,
			onComplete: send
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 59,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 50,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
