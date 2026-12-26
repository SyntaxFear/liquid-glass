import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { t as GlassTimeline } from "./glass-timeline-ZJgRY1PA.js";
//#region src/docs/demos/glass-timeline-days.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-timeline-days.tsx";
var HOUR = 36e5;
var now = Date.now();
var By = ({ name, did }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
	name,
	" ",
	/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "font-normal opacity-70",
		children: did
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 10,
		columnNumber: 12
	}, void 0)
] }, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 9,
	columnNumber: 3
}, void 0);
var event = (id, name, did, hours, body) => ({
	id,
	title: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(By, {
		name,
		did
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 13,
		columnNumber: 102
	}, void 0),
	time: now - hours * HOUR,
	icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
		name,
		"aria-hidden": true
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 13,
		columnNumber: 164
	}, void 0),
	body
});
var pages = [
	[event("1", "Lena", "moved the ferry to Friday", .4), event("2", "Tariq", "added a note", 3, "The hut has no stove. Bring the small one.")],
	[event("3", "Mei", "put in six photos", 25), event("4", "Lena", "made the plan", 29)],
	[event("5", "Tariq", "asked who is coming", 98)]
];
var wait = () => new Promise((done) => setTimeout(done, 900));
function Demo() {
	const [shown, setShown] = (0, import_react.useState)(1);
	const more = async () => {
		await wait();
		setShown((count) => count + 1);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[26rem] w-full max-w-md",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTimeline, {
			reversed: true,
			groupByDay: true,
			"aria-label": "What changed",
			items: pages.slice(0, shown).flat(),
			onLoadMore: shown < pages.length ? more : void 0,
			className: "text-neutral-900 dark:text-white"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 32,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
