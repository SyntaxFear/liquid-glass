import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { F as QUIET, M as PLATE, g as Glyph, y as INK } from "./glass-parts-DyUxHPok.js";
import { i as GlassButton, r as BUTTON_SQUARE } from "./glass-button-CZIWlU7M.js";
import { t as GlassMarquee } from "./glass-marquee-DTTH3eeN.js";
//#region src/docs/demos/glass-marquee-quotes.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-marquee-quotes.tsx";
var quotes = [
	{
		name: "Nino",
		from: "Tbilisi",
		text: "We were in Batumi before the coffee was cold."
	},
	{
		name: "Mateo",
		from: "Oaxaca",
		text: "Changed the date twice, never had to call anyone."
	},
	{
		name: "Aylin",
		from: "Izmir",
		text: "The room looked like its picture. That is rare."
	},
	{
		name: "Tomasz",
		from: "Gdańsk",
		text: "Two bikes, one dog, no questions asked."
	},
	{
		name: "Hana",
		from: "Kyoto",
		text: "The night train is the best hotel I have slept in."
	},
	{
		name: "Kwame",
		from: "Accra",
		text: "My mother booked it herself. She is eighty-one."
	}
];
function Quote({ name, from, text }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figure", {
		className: `flex w-64 flex-col justify-between gap-3 rounded-[20px] p-4 text-sm leading-5 ${PLATE} ${INK}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("blockquote", {
			className: "text-pretty",
			children: text
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figcaption", {
			className: QUIET,
			children: [
				name,
				", ",
				from
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 5
	}, this);
}
function Demo() {
	const [paused, setPaused] = (0, import_react.useState)(false);
	const row = {
		draggable: true,
		paused,
		pauseLabel: null,
		contentClassName: "gap-3 items-stretch"
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full flex-col items-center gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMarquee, {
				"aria-label": "What guests say",
				...row,
				children: quotes.slice(0, 3).map((quote) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Quote, { ...quote }, quote.name, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMarquee, {
				"aria-label": "More of what guests say",
				direction: "end",
				speed: 28,
				...row,
				children: quotes.slice(3).map((quote) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Quote, { ...quote }, quote.name, false, {
					fileName: _jsxFileName,
					lineNumber: 41,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				size: "sm",
				"aria-label": paused ? "Play" : "Pause",
				className: `${BUTTON_SQUARE.sm} motion-reduce:hidden`,
				onClick: () => setPaused(!paused),
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
					name: paused ? "play" : "pause",
					strokeWidth: 2.4
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 45,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 33,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
