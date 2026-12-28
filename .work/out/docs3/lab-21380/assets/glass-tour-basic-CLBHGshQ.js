import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { n as CompassIcon, t as GlassTour } from "./glass-tour-F_Dv49Hs.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { n as GlassChipGroup, t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { n as GlassItemGroup, t as GlassItem } from "./glass-item-Rmg1cnYV.js";
import { t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/PlusSignIcon.js
var PlusSignIcon = [["path", {
	d: "M12 4V20M20 12H4",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}]];
//#endregion
//#region src/docs/demos/glass-tour-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-tour-basic.tsx";
var trips = [
	{
		id: "kazbek",
		name: "Kazbek on foot",
		guide: "Ana Beridze",
		when: "9 Jun"
	},
	{
		id: "kakheti",
		name: "Wine in Kakheti",
		guide: "Mateo Silva",
		when: "12 Jun"
	},
	{
		id: "batumi",
		name: "Tbilisi to Batumi",
		guide: "Yuki Tanaka",
		when: "20 Jun"
	},
	{
		id: "svaneti",
		name: "Svaneti towers",
		guide: "Kwame Mensah",
		when: "1 Jul"
	},
	{
		id: "gudauri",
		name: "Ski in Gudauri",
		guide: "Ingrid Dahl",
		when: "14 Dec"
	}
];
var steps = [
	{
		title: "This is your season",
		content: "Every trip you lead, in one place. Four things are worth knowing."
	},
	{
		target: "#tour-filters",
		title: "Narrow it down",
		content: "Press one or more, and only those trips stay in the list."
	},
	{
		target: "#tour-gudauri",
		title: "The far ones are below",
		content: "The list is in the order of the days. It goes on for as long as you have trips.",
		side: "top",
		padding: 0
	},
	{
		target: "#tour-new",
		title: "Plan another",
		content: "A name and a day are enough to begin with. The rest can wait.",
		align: "end"
	}
];
function Demo() {
	const [touring, setTouring] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-md flex-col items-center gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
				className: "w-full p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
							className: "ps-1 text-[17px] leading-6 font-semibold",
							children: "Trips"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 38,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							id: "tour-new",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: PlusSignIcon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 40,
								columnNumber: 13
							}, this), "New trip"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 39,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 37,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChipGroup, {
						id: "tour-filters",
						"aria-label": "Filters",
						className: "mt-3 w-fit",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
								defaultPressed: true,
								children: "Mine"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 45,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
								defaultPressed: false,
								children: "On foot"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 46,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
								defaultPressed: false,
								children: "Full"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 47,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 44,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
						"aria-label": "Trips",
						className: "-mx-3 mt-3 h-44",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItemGroup, {
							variant: "bare",
							"aria-label": "Trips",
							children: trips.map(({ id, name, guide, when }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItem, {
								id: `tour-${id}`,
								size: "sm",
								className: "rounded-[14px]",
								media: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
									"aria-hidden": true,
									name: guide
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 52,
									columnNumber: 97
								}, this),
								title: name,
								description: guide,
								meta: when
							}, id, false, {
								fileName: _jsxFileName,
								lineNumber: 52,
								columnNumber: 15
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 50,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 49,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				size: "lg",
				icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: CompassIcon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 57,
					columnNumber: 36
				}, this),
				iconPosition: "start",
				onClick: () => setTouring(true),
				children: "Show me around"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 57,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTour, {
				steps,
				open: touring,
				onOpenChange: setTouring
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 60,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 35,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
