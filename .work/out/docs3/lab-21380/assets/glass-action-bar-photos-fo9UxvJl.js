import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { g as Glyph, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Copy01Icon } from "./Copy01Icon-sJsSJu32.js";
import { t as Delete02Icon } from "./Delete02Icon-Bh7ZzeQT.js";
import { t as FavouriteIcon } from "./FavouriteIcon-C2200ede.js";
import { t as Share08Icon } from "./Share08Icon-Basx4nEM.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as GlassMenuItem } from "./glass-menu-B3wY9_5Z.js";
import { i as GlassToolbarMenu, n as GlassToolbarButton, r as GlassToolbarGroup } from "./glass-toolbar-BfX83A4S.js";
import { t as GlassActionBar } from "./glass-action-bar-B5WnKgp4.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/FolderAddIcon.js
var FolderAddIcon = [["path", {
	d: "M13 20H8C5.17157 20 3.75736 20 2.87868 19.1213C2 18.2426 2 16.8284 2 14V8.49183C2 6.15409 2 4.98521 2.61604 4.17881C2.7778 3.96706 2.96706 3.7778 3.17881 3.61604C3.98521 3 5.15409 3 7.49183 3C8.16633 3 8.50358 3 8.81392 3.10442C8.8976 3.13257 8.97932 3.16623 9.05854 3.20518C9.35239 3.34965 9.59179 3.58719 10.0706 4.06227L10.8483 4.83389C11.4254 5.4066 11.714 5.69295 12.08 5.8437C12.446 5.99446 12.8525 5.99446 13.6656 5.99446H16C18.8284 5.99446 20.2426 5.99446 21.1213 6.87314C22 7.75182 22 9.16603 22 11.9945V12.5",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}], ["path", {
	d: "M19 15V21M22 18H16",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "1"
}]];
//#endregion
//#region src/docs/demos/glass-action-bar-photos.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-action-bar-photos.tsx";
var PHOTOS = [
	{
		name: "Harbour",
		sky: "#8ecdf0",
		land: "#1d5f8a"
	},
	{
		name: "Dunes",
		sky: "#ffd9a0",
		land: "#d9803a"
	},
	{
		name: "Vineyard",
		sky: "#cfe8b5",
		land: "#4d7a37"
	},
	{
		name: "Evening",
		sky: "#f6a58a",
		land: "#5a3557"
	},
	{
		name: "Lagoon",
		sky: "#b7ecdf",
		land: "#12846f"
	},
	{
		name: "Snow",
		sky: "#dfe6ee",
		land: "#8b9db3"
	},
	{
		name: "Quarry",
		sky: "#f3d3c2",
		land: "#a14a34"
	},
	{
		name: "Night",
		sky: "#27324f",
		land: "#0f1626"
	},
	{
		name: "Meadow",
		sky: "#c9efff",
		land: "#5fa84a"
	}
];
function Demo() {
	const [chosen, setChosen] = (0, import_react.useState)(["Dunes"]);
	const many = chosen.length > 1;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `h-96 w-full max-w-xl overflow-y-auto rounded-[20px] border border-black/10 bg-white p-3 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			role: "group",
			"aria-label": "Pictures",
			className: "grid grid-cols-2 gap-3 sm:grid-cols-3",
			children: PHOTOS.map(({ name, sky, land }) => {
				const on = chosen.includes(name);
				return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					"aria-pressed": on,
					"aria-label": name,
					onClick: () => setChosen(on ? chosen.filter((one) => one !== name) : [...chosen, name]),
					className: `relative flex aspect-[4/3] cursor-pointer items-end overflow-hidden rounded-2xl ${FOCUS} after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:inset-ring-[#0088ff] after:transition-shadow after:duration-150 aria-pressed:after:inset-ring-3`,
					style: { background: sky },
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block h-2/5 w-full rounded-t-[100%]",
						style: { background: land }
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 47,
						columnNumber: 17
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `absolute end-2 top-2 grid size-6 place-items-center rounded-full bg-[#0088ff] text-white transition-opacity duration-150 ease-out ${on ? "" : "opacity-0"}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
							name: "check",
							className: "size-3.5"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 49,
							columnNumber: 19
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 48,
						columnNumber: 17
					}, this)]
				}, name, true, {
					fileName: _jsxFileName,
					lineNumber: 38,
					columnNumber: 15
				}, this);
			})
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassActionBar, {
			count: chosen.length,
			onClear: () => setChosen([]),
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
					priority: 2,
					label: "Share",
					icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Share08Icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 56,
						columnNumber: 64
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 56,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarMenu, {
					priority: 1,
					label: "Add to an album",
					icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: FolderAddIcon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 57,
						columnNumber: 72
					}, this),
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Georgia in May" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 58,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Favourites" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 59,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "New album…" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 60,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 57,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarGroup, {
					label: "Picture",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
							label: "Use as the cover",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: FavouriteIcon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 63,
								columnNumber: 64
							}, this),
							disabled: many
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 63,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
							label: "Copy",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Copy01Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 64,
								columnNumber: 52
							}, this),
							disabled: many
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 64,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
							label: "Delete",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Delete02Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 65,
								columnNumber: 54
							}, this),
							destructive: true,
							onSelect: () => setChosen([])
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 65,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 62,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 55,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 32,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 69,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
