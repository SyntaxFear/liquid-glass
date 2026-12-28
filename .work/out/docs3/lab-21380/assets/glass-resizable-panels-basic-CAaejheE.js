import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassListbox } from "./glass-listbox-DnQ1YnyE.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
import { n as GlassResizablePanel, r as GlassResizablePanels, t as GlassResizableHandle } from "./glass-resizable-panels-IvGPJa2C.js";
//#region src/docs/demos/glass-resizable-panels-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-resizable-panels-basic.tsx";
var mail = [
	{
		from: "Lena Fischer",
		about: "Two more beds",
		at: "09:12",
		text: [
			"There will be six of us now, not four. Is there room for two more beds in the big room, or shall we take the one next to it as well?",
			"We land at 14:20 and need no transfer.",
			"Lena"
		]
	},
	{
		from: "Tariq Aziz",
		about: "The invoice for May",
		at: "08:40",
		text: ["Could you send the invoice once more, with the name of the company on it? The address is the same.", "Thank you, Tariq"]
	},
	{
		from: "Mei Chen",
		about: "A late breakfast",
		at: "Yesterday",
		text: ["Our train is only in at ten. Would there still be something to eat at eleven?", "Mei"]
	},
	{
		from: "Mateo Rojas",
		about: "Bicycles",
		at: "Yesterday",
		text: ["Do you have bicycles, or is there somebody near the harbour who does?", "Mateo"]
	},
	{
		from: "Nino Beridze",
		about: "The key",
		at: "Monday",
		text: ["I found the key of room 1 in my coat. It is in the post.", "Sorry, Nino"]
	}
];
function Demo() {
	const [about, setAbout] = (0, import_react.useState)(mail[0].about);
	const letter = mail.find((one) => one.about === about) ?? mail[0];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "h-80 w-full max-w-2xl text-sm leading-5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanels, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanel, {
				defaultSize: 40,
				minSize: "160px",
				maxSize: 60,
				collapsible: true,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassListbox, {
					"aria-label": "Mail",
					options: mail.map(({ from, about, at }) => ({
						value: about,
						label: from,
						description: about,
						trailing: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "max-sm:hidden",
							children: at
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 29,
							columnNumber: 116
						}, this)
					})),
					value: about,
					onValueChange: setAbout,
					className: "h-full rounded-s-[20px]"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizableHandle, { label: "Resize the list" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanel, {
				minSize: 30,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
					"aria-label": "Letter",
					className: "h-full rounded-e-[20px]",
					contentClassName: "px-5 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
							className: "text-[17px] leading-6 font-semibold",
							children: letter.about
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 38,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-0.5 opacity-70",
							children: letter.from
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 39,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-4 flex max-w-prose flex-col gap-3",
							children: letter.text.map((line) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: line }, line, false, {
								fileName: _jsxFileName,
								lineNumber: 42,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 40,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 37,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 9
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
