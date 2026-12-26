import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { t as GlassCardStack } from "./glass-card-stack-y_et1SPX.js";
//#region src/docs/demos/glass-card-stack-review.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-card-stack-review.tsx";
var all = [
	{
		id: "nino",
		name: "Nino",
		ask: "Two nights, 12 to 14 October",
		note: "We come by bicycle. Is there a dry place for three of them?"
	},
	{
		id: "tom",
		name: "Tom",
		ask: "One night, 15 October",
		note: "We arrive late, after ten. Is that all right?"
	},
	{
		id: "aylin",
		name: "Aylin",
		ask: "Four nights, 20 to 24 October",
		note: "Four of us and a small dog, who sleeps a lot."
	}
];
function Demo() {
	const [open, setOpen] = (0, import_react.useState)(all);
	const answer = (id) => setOpen(open.filter((request) => request.id !== id));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full flex-col items-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCardStack, {
			"aria-label": "Requests",
			className: "min-h-60 max-w-80",
			empty: "All answered",
			children: open.map(({ id, name, ask, note }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
				className: "flex h-full flex-col gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						className: "text-[17px] leading-6 font-semibold",
						children: name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 23,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "text-[13px] leading-5 opacity-70",
						children: ask
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 24,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-2 text-sm leading-6",
						children: note
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-auto flex gap-2 pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							size: "lg",
							variant: "solid",
							className: "flex-1",
							onClick: () => answer(id),
							children: "Accept"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 27,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							size: "lg",
							className: "flex-1",
							onClick: () => answer(id),
							children: "Decline"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 30,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 26,
						columnNumber: 13
					}, this)
				]
			}, id, true, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			disabled: open.length === all.length,
			onClick: () => setOpen(all),
			children: "Start again"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 37,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 19,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
