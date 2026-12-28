import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { g as Glyph } from "./glass-parts-DyUxHPok.js";
import { a as GlassMenuItem, c as GlassMenuRadioItem, i as GlassMenuGroup, l as GlassMenuSeparator, n as GlassMenuCheckboxItem, o as GlassMenuLabel, s as GlassMenuRadioGroup } from "./glass-menu-B3wY9_5Z.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { n as GlassContextMenuContent, r as GlassContextMenuTrigger, t as GlassContextMenu } from "./glass-context-menu-BympPkjT.js";
import { n as GlassItemGroup, t as GlassItem } from "./glass-item-Rmg1cnYV.js";
//#region src/docs/demos/glass-context-menu-rows.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-context-menu-rows.tsx";
var days = [
	{
		id: "mon",
		name: "Fly to Tbilisi",
		note: "Lands at 16:40",
		by: "Plane"
	},
	{
		id: "tue",
		name: "Old town, sulphur baths",
		note: "Booked for 18:00",
		by: "On foot"
	},
	{
		id: "wed",
		name: "Up to Kazbegi",
		note: "Three hours",
		by: "Car"
	}
];
function Demo() {
	const [done, setDone] = (0, import_react.useState)(["tue"]);
	const [by, setBy] = (0, import_react.useState)(Object.fromEntries(days.map((day) => [day.id, day.by])));
	const mark = (id, on) => setDone((last) => on ? [...last, id] : last.filter((one) => one !== id));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "w-full max-w-md overflow-clip",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItemGroup, {
			variant: "bare",
			"aria-label": "Days",
			children: days.map(({ id, name, note }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassContextMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassContextMenuTrigger, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItem, {
					title: name,
					description: `${note}, ${by[id].toLowerCase()}`,
					meta: done.includes(id) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "check" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 115
					}, this),
					onClick: () => mark(id, !done.includes(id))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 13
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassContextMenuContent, {
				"aria-label": name,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuCheckboxItem, {
						value: "done",
						checked: done.includes(id),
						onCheckedChange: (on) => mark(id, on),
						children: "Done"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSeparator, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuGroup, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuLabel, { children: "Getting there" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 36,
						columnNumber: 17
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioGroup, {
						value: by[id],
						onValueChange: (way) => setBy((last) => ({
							...last,
							[id]: way
						})),
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
								value: "Plane",
								children: "Plane"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 38,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
								value: "Car",
								children: "Car"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 39,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
								value: "On foot",
								children: "On foot"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 40,
								columnNumber: 19
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 37,
						columnNumber: 17
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 35,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSeparator, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 43,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Move to another day" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 44,
						columnNumber: 15
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 13
			}, this)] }, id, true, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 23,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
