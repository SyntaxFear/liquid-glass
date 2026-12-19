import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { D as OPENED_ROOM, Ft as useHold, It as useHoldsFocus, Pt as useGoesAlong, bt as ownWidth, et as giveWay, ht as noWider, n as AsOpen, v as Holding } from "./glass-parts-DyUxHPok.js";
import { a as OVER_CENTER, c as spellLabel, i as GlassPopupSurface, l as useGlassPopup, n as GlassPopupContext, o as OVER_EDGE, s as OVER_ROOM, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as PopoverTitle, i as PopoverDescription, n as PopoverClose, o as PopoverTrigger, r as PopoverContent, s as createPopoverController, t as Popover } from "./popover-Do2Qpl-V.js";
//#region src/components/liquid-glass/glass-popover.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-popover.tsx";
/**
* The popover lies over its button, whatever the button's height: UI SDK keeps that height on the
* content (`--anchor-height`). Edge on edge, it is pulled back by all of it, from whichever side
* it landed on. Centred, by half of it and then by half of its own height. Always with a
* transform: UI SDK places the box as if it had none, while a margin it would take for its own
* error and undo the moment the button moves (a hover's swell), a button's height off.
*/
var OVER = {
	center: OVER_CENTER,
	edge: OVER_EDGE
};
/**
* Taller than the window, its content scrolls. Only then is it a box that scrolls: one cuts what stands out
* over its edge, and a focus ring or the glass of a button of yours does.
*/
function scrollsWhenCut(list) {
	if (!list) return;
	const size = new ResizeObserver(() => list.toggleAttribute("data-cut", list.scrollHeight > list.clientHeight + 1));
	size.observe(list);
	return () => size.disconnect();
}
function GlassPopover({ children, from = "bottom", tempo, surface, ...options }) {
	const popup = useGlassPopup({
		opening: "morph",
		from,
		tempo,
		surface
	});
	const [change, hold] = useHoldsFocus(options.onOpenChange);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Popover, {
		...useGoesAlong(options, createPopoverController),
		onOpenChange: change,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Holding, {
			value: hold,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupContext.Provider, {
				value: popup,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 95,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 94,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 93,
		columnNumber: 5
	}, this);
}
/** The button that unfolds into the popover: Select's button, in Button's glass with its light and shadow. */
function GlassPopoverTrigger({ children, className = "", ...rest }) {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTrigger, {
		"data-glass-host": "",
		className: `${giveWay(className, "h-12 px-5")} inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 text-[15px] font-medium whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${className}`,
		...rest,
		children: [popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, { popup }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 110,
			columnNumber: 17
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "inline-flex items-center gap-[inherit]",
			children: spellLabel(children)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 112,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 105,
		columnNumber: 5
	}, this);
}
/** The popover, around its button (`over="edge"`: from its edge) and centred on it unless `align` says otherwise. Its children are yours. Pass `sideOffset` to place it yourself. */
function GlassPopoverContent({ children, className = "", over = "center", side = "bottom", align = "center", sideOffset, ...rest }) {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	const hold = useHold();
	const thin = /(^|\s)!?px?-(0|px|[012]\.5|[12])(\s|$)/.test(className);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverContent, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		side: over === "center" ? "bottom" : side,
		align,
		sideOffset: sideOffset ?? 0,
		className: `group/glass flex ${ownWidth(className) ? "" : "w-72 has-[[data-slot=calendar]:not([data-slot=popover-content]_[data-slot=popover-content]_*)]:w-min [[data-slot=popover-content]_&]:has-data-[slot=calendar]:w-min"} ${noWider(className, "max-w-[calc(100vw-1rem)]")} flex-col rounded-[26px] ${/(^|\s)!?p-/.test(className) ? "" : "p-4"} text-[15px] wrap-break-word text-neutral-900 outline-none dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${sideOffset === void 0 ? `${OVER[over]} ${OVER_ROOM[over]}` : OPENED_ROOM} ${className}`,
		...rest,
		children: ({ open }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupSurface, { popup }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 135,
			columnNumber: 21
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupContext.Provider, {
			value: null,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: scrollsWhenCut,
				"data-glass-list": "",
				onFocusCapture: hold?.onFocusCapture,
				className: `flex min-h-0 flex-col gap-3 *:shrink-0 ${thin ? "" : "data-cut:-mx-3 data-cut:px-3"} data-cut:overflow-x-hidden data-cut:overflow-y-auto data-cut:overscroll-contain ${NO_BARS}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AsOpen, {
					open: open || !!rest.keepMounted,
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 139,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 138,
				columnNumber: 13
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 141,
				columnNumber: 13
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 137,
			columnNumber: 11
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 134,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 124,
		columnNumber: 5
	}, this);
}
/** Names the popover (an `h2`). */
function GlassPopoverTitle({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTitle, {
		className: `px-1 text-base font-semibold tracking-tight ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 151,
		columnNumber: 10
	}, this);
}
/** Says what the popover is for (a `p`). */
function GlassPopoverDescription({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverDescription, {
		className: `-mt-2 px-1 text-sm leading-relaxed opacity-70 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 156,
		columnNumber: 10
	}, this);
}
/**
* A button that closes the popover; `onClick` runs as it does. With `type="submit"` it submits the form around it
* instead, and a `<form method="dialog">` closes the popover once it is valid.
*/
function GlassPopoverClose({ variant = "quiet", className = "", type, ...rest }) {
	const look = variant === "solid" ? "bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 group-data-[glass-tone=light]/glass:bg-neutral-900 group-data-[glass-tone=light]/glass:text-white group-data-[glass-tone=light]/glass:hover:bg-neutral-800 group-data-[glass-tone=dark]/glass:bg-white group-data-[glass-tone=dark]/glass:text-neutral-900 group-data-[glass-tone=dark]/glass:hover:bg-neutral-200" : "bg-current/10 hover:bg-current/15";
	const classes = `${giveWay(className, "h-10 px-5")} inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold whitespace-nowrap outline-none transition-[background-color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 [&_svg]:size-4 [&_svg]:shrink-0 ${look} ${className}`;
	if (type === "submit") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		"data-glass-pick": "",
		type: "submit",
		className: classes,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 170,
		columnNumber: 33
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverClose, {
		"data-glass-pick": "",
		className: classes,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 171,
		columnNumber: 10
	}, this);
}
//#endregion
export { GlassPopoverTitle as a, GlassPopoverDescription as i, GlassPopoverClose as n, GlassPopoverTrigger as o, GlassPopoverContent as r, GlassPopover as t };
