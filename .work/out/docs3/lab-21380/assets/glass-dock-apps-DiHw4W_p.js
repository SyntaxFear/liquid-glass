import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Calendar03Icon } from "./Calendar03Icon-CKM_i-AH.js";
import { t as Camera01Icon } from "./Camera01Icon-BumqhV4Q.js";
import { t as Mail01Icon } from "./Mail01Icon-gZU4HED7.js";
import { t as MusicNote03Icon } from "./MusicNote03Icon-CX-zI0R-.js";
import { t as Note01Icon } from "./Note01Icon-fecF-q_6.js";
import { n as GlassDockItem, t as GlassDock } from "./glass-dock-CqeWSlNr.js";
//#region src/docs/demos/glass-dock-apps.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-dock-apps.tsx";
var apps = [
	{
		id: "mail",
		label: "Mail",
		icon: Mail01Icon,
		color: "#1e6ef4",
		line: "Ana: the keys are with the neighbour"
	},
	{
		id: "calendar",
		label: "Calendar",
		icon: Calendar03Icon,
		color: "#df2530",
		line: "Lunch with Tom at one"
	},
	{
		id: "notes",
		label: "Notes",
		icon: Note01Icon,
		color: "#b45309",
		line: "Paint for the shed: two tins, green"
	},
	{
		id: "music",
		label: "Music",
		icon: MusicNote03Icon,
		color: "#be185d",
		line: "Side B, third song"
	},
	{
		id: "camera",
		label: "Camera",
		icon: Camera01Icon,
		color: "#52525b",
		line: "Forty new pictures"
	}
];
function Demo() {
	const [open, setOpen] = (0, import_react.useState)(["calendar"]);
	const [news, setNews] = (0, import_react.useState)({
		mail: 12,
		music: 1
	});
	const front = apps.find((app) => app.id === open[0]);
	const start = (id) => {
		setOpen((was) => [id, ...was.filter((one) => one !== id)]);
		setNews((was) => ({
			...was,
			[id]: 0
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[24rem] w-full max-w-xl flex-col items-center justify-between overflow-clip rounded-[28px] bg-[#8ecae6] p-4 text-[#0b2b3a] dark:bg-[#12384a] dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-[#219ebc]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute -right-10 -bottom-32 -z-10 size-80 rounded-full bg-[#ffb703] dark:bg-[#b67d00]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-10 max-w-xs text-center",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block text-[20px] leading-7 font-semibold",
					children: front?.label
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block text-sm leading-6 text-balance",
					children: front?.line
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDock, {
				"aria-label": "Apps",
				children: apps.map((app) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDockItem, {
					label: app.label,
					color: app.color,
					icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: app.icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 35,
						columnNumber: 81
					}, this),
					badge: news[app.id],
					running: open.includes(app.id),
					onSelect: () => start(app.id)
				}, app.id, false, {
					fileName: _jsxFileName,
					lineNumber: 35,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 26,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
