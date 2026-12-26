import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { l as isApple, n as ariaKeyshortcuts, o as formatShortcut } from "./platform-CvsGJywT.js";
import { a as MenuGroup, c as MenuItemIndicator, d as MenuSeparator, f as MenuShortcut, g as MenuTrigger, h as MenuSubTrigger, l as MenuRadioGroup, m as MenuSubContent, n as MenuCheckboxItem, o as MenuGroupLabel, p as MenuSub, r as MenuContent, s as MenuItem, t as Menu, u as MenuRadioItem, v as createMenuController } from "./menu-CucYNL6h.js";
import { Ct as selects, D as OPENED_ROOM, Pt as useGoesAlong, Z as cutWords, et as giveWay, gt as onlyChild } from "./glass-parts-DyUxHPok.js";
import { y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { i as GlassPopupSurface, l as useGlassPopup, n as GlassPopupContext, r as GlassPopupPoint, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
//#region src/components/liquid-glass/glass-menu.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-menu.tsx";
/** One row of the menu: an action, a checkbox, a radio or the trigger of a submenu. */
var ROW = "relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 [&_svg]:size-4 [&_svg]:shrink-0";
/** The surface's own words: the menu's, and a submenu's. */
var SURFACE = "min-w-44 max-w-[calc(100vw-1rem)] rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900";
/** With a room of yours at the edges (`p-0`) ours goes: Tailwind writes `p-0` first. */
var roomy = (className) => /(^|\s)!?p-/.test(className) ? SURFACE.replace(" p-1.5", "") : SURFACE;
/** What every menu is laid out by: longer than the room it has, it scrolls inside its glass. (A list in a panel of another part takes it too.) */
var MENU_SCROLLS = `flex ${OPENED_ROOM} flex-col *:data-glass-list:min-h-0 *:data-glass-list:overflow-y-auto *:data-glass-list:overscroll-contain *:data-glass-list:rounded-[18px] *:data-glass-list:[scrollbar-width:none] [&>[data-glass-list]::-webkit-scrollbar]:hidden [&>[data-glass-list]>*]:shrink-0`;
var icon = {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
function GlassMenu({ children, tempo, surface, ...options }) {
	const popup = useGlassPopup({
		opening: "grow",
		tempo,
		surface
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Menu, {
		...useGoesAlong(options, createMenuController),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupContext.Provider, {
			value: popup,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 119,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 118,
		columnNumber: 5
	}, this);
}
/**
* The button whose glass becomes the menu. Round it for a single icon (`className="w-12 px-0"`, with an `aria-label`).
* With `asChild`, an item of a GlassButtonGroup inside the GlassMenu: the group's glass is the one that grows.
*/
function GlassMenuTrigger({ children, asChild = false, className = "", ...rest }) {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	const press = { onPointerDown: (event) => {
		rest.onPointerDown?.(event);
		if (event.currentTarget.matches(":disabled")) event.preventDefault();
	} };
	if (asChild || !popup) {
		const child = onlyChild(children);
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuTrigger, {
			render: child,
			...rest,
			disabled: rest.disabled ?? child.props.disabled,
			...press
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 140,
			columnNumber: 12
		}, this);
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuTrigger, {
		"data-glass-host": "",
		className: `${giveWay(className, "h-12 px-5")} inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 text-[15px] font-medium whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${className}`,
		...rest,
		...press,
		children: [popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, { popup }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 149,
			columnNumber: 17
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "inline-flex items-center gap-[inherit]",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 151,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 143,
		columnNumber: 5
	}, this);
}
/** The menu. `side` (default `bottom`) and `align` (default `start`) say where it lies against its button; it flips when there is no room. */
function GlassMenuContent({ children, className = "", side = "bottom", align = "start", sideOffset = 8, behind, ...rest }) {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuContent, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		side,
		align,
		sideOffset,
		className: `group/glass ${roomy(className)} ${MENU_SCROLLS} ${className}`,
		...rest,
		children: [
			popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupSurface, { popup }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 172,
				columnNumber: 17
			}, this),
			behind ?? (popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupPoint, { popup }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 173,
				columnNumber: 28
			}, this)),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupContext.Provider, {
				value: null,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"data-glass-list": "",
					className: "flex flex-col",
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 176,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 179,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 175,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 171,
		columnNumber: 5
	}, this);
}
/** The keys of the item around, as they are written on the visitor's keyboard. */
var Keys = (0, import_react.createContext)("");
var noChange = () => () => {};
/** An action. Pressing it runs `onSelect` and closes the menu. `destructive` paints it red. */
function GlassMenuItem({ children, asChild = false, shortcut, className = "", onSelect, ...rest }) {
	const own = asChild ? onlyChild(children) : void 0;
	const apple = (0, import_react.useSyncExternalStore)(noChange, isApple, () => false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Keys.Provider, {
		value: shortcut ? formatShortcut(shortcut, apple) : "",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuItem, {
			render: own,
			onSelect: selects(onSelect, rest.closeOnSelect === false),
			"aria-keyshortcuts": shortcut ? ariaKeyshortcuts(shortcut, apple) : void 0,
			className: `${ROW} data-[destructive]:text-red-600 dark:data-[destructive]:text-red-400 group-data-[glass-tone=light]/glass:data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400 ${className}`,
			...rest,
			children: typeof children === "function" ? children : cutWords(own ? own.props.children : children)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 196,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 195,
		columnNumber: 5
	}, this);
}
/** An option that is on or off: `checked` / `defaultChecked` / `onCheckedChange`. The menu stays open unless `closeOnSelect`. */
function GlassMenuCheckboxItem({ children, className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuCheckboxItem, {
		"data-glass-item": "",
		className: `${ROW} ${className}`,
		...rest,
		children: [cutWords(children), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuItemIndicator, {
			className: "ms-auto ps-4",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
				...icon,
				strokeWidth: 2.4,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M5 12.5l4.5 4.5L19 7.5" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 210,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 209,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 208,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 206,
		columnNumber: 5
	}, this);
}
/** Radio items that share one value: `value` / `defaultValue` / `onValueChange`. */
function GlassMenuRadioGroup({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuRadioGroup, {
		className: `flex flex-col ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 219,
		columnNumber: 10
	}, this);
}
/** One choice in a GlassMenuRadioGroup. The menu stays open unless `closeOnSelect`: give it where the choice is all the menu is for. */
function GlassMenuRadioItem({ children, className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuRadioItem, {
		"data-glass-item": "",
		className: `${ROW} ${className}`,
		...rest,
		children: [cutWords(children), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuItemIndicator, {
			className: "ms-auto ps-4",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "block size-2 rounded-full bg-current"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 228,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 227,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 225,
		columnNumber: 5
	}, this);
}
/** Items that belong together, named by a GlassMenuLabel inside. */
function GlassMenuGroup({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuGroup, {
		className: `flex flex-col ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 236,
		columnNumber: 10
	}, this);
}
/** The quiet heading of a group. (An arrow key that brings the row after it into sight brings it too.) */
function GlassMenuLabel({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuGroupLabel, {
		className: `px-3.5 pt-2 pb-1 text-xs font-medium opacity-55 select-none [&+*]:scroll-mt-7 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 241,
		columnNumber: 10
	}, this);
}
/** The keys of its item's `shortcut`, at the item's end: `⌘S`, or `Ctrl+S`. With children it says those. */
function GlassMenuShortcut({ children, className = "", ...rest }) {
	const keys = (0, import_react.useContext)(Keys);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuShortcut, {
		className: `ms-auto ps-6 text-[13px] font-normal tracking-wide opacity-50 ${className}`,
		...rest,
		children: children ?? keys
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 248,
		columnNumber: 5
	}, this);
}
/** A hairline between items. */
function GlassMenuSeparator({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuSeparator, { className: `mx-3.5 my-1 h-px shrink-0 bg-current/15 ${className}` }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 256,
		columnNumber: 10
	}, this);
}
/** A submenu: a GlassMenuSubTrigger and a GlassMenuSubContent, inside a menu's content. */
function GlassMenuSub(props) {
	const row = (0, import_react.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SubRow.Provider, {
		value: row,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuSub, { ...props }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 264,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 263,
		columnNumber: 5
	}, this);
}
/** The row of the submenu around. */
var SubRow = (0, import_react.createContext)(null);
/**
* Tells a submenu that no side of its row has room for it, and where it then lies along the row
* (`alignOffset`): as far to the roomier side as the window lets it. Asked before it is painted, and again
* as the window or the submenu changes. (It stands in the submenu, so it is there as long as that is open.)
*/
function Beside({ list, offset, onShift }) {
	const row = (0, import_react.useContext)(SubRow);
	(0, import_react.useLayoutEffect)(() => {
		const surface = list.current?.closest("[role=menu]");
		if (!surface) return;
		const measure = () => {
			if (!row?.current?.isConnected) return;
			const { left, right } = row.current.getBoundingClientRect();
			const start = visualViewport?.offsetLeft ?? 0;
			const end = start + (visualViewport?.width ?? document.documentElement.clientWidth);
			const wide = surface.offsetWidth;
			const rtl = getComputedStyle(surface).direction === "rtl";
			const [before, after] = [left - start, end - right];
			if (Math.max(before, after) >= wide + offset + 8) return onShift(null);
			const x = after > before || after === before && !rtl ? right + offset : left - offset - wide;
			onShift(rtl ? right - wide - x : x - left);
		};
		measure();
		const size = new ResizeObserver(measure);
		size.observe(surface);
		addEventListener("resize", measure);
		return () => {
			size.disconnect();
			removeEventListener("resize", measure);
		};
	}, [
		list,
		offset,
		onShift,
		row
	]);
	return null;
}
/** The row that opens its submenu, on hover, a press or the arrow key. */
function GlassMenuSubTrigger({ children, className = "", ...rest }) {
	const row = (0, import_react.useContext)(SubRow);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuSubTrigger, {
		"data-glass-item": "",
		className: `${ROW} data-[open]:bg-current/10 ${className}`,
		...rest,
		children: [cutWords(children), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			...icon,
			ref: (el) => {
				if (row && el) row.current = el.parentElement;
			},
			className: "ms-auto opacity-50 rtl:-scale-x-100",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M9 6l6 6-6 6" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 320,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 313,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 311,
		columnNumber: 5
	}, this);
}
/**
* The submenu: a card of the same glass beside its row. It fades in where it lies, and out again.
* On a phone there is no room beside a menu: it then hangs from its row's lower edge, as far to the side as
* the window lets it, so that the rows after it are still in reach. (Never over the row itself: it would
* come up under the finger or the pointer, and a press meant for the row would take its first choice.)
*/
function GlassMenuSubContent({ children, className = "", side, sideOffset = 14, alignOffset = -6, ...rest }) {
	const list = (0, import_react.useRef)(null);
	const [shift, setShift] = (0, import_react.useState)(null);
	const under = shift !== null && side !== "top" && side !== "bottom";
	const tone = "data-[glass-tone=light]:[&_[data-destructive]]:text-red-600 data-[glass-tone=dark]:[&_[data-destructive]]:text-red-400";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuSubContent, {
		"data-glass-skip": "",
		side: under ? "bottom" : side,
		sideOffset: under ? 0 : sideOffset,
		alignOffset: under ? shift : alignOffset,
		render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
			...SURFACE_CARD,
			className: `${roomy(className)} ${OPENED_ROOM} flex flex-col overflow-visible! origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:duration-100 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 motion-reduce:scale-100! ${tone} ${className}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 347,
			columnNumber: 15
		}, this),
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: list,
				className: `flex min-h-0 flex-col overflow-y-auto overscroll-contain rounded-[18px] *:shrink-0 ${NO_BARS}`,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 350,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Beside, {
				list,
				offset: sideOffset,
				onShift: setShift
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 354,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 355,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 338,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassMenuItem as a, GlassMenuRadioItem as c, GlassMenuSub as d, GlassMenuSubContent as f, MENU_SCROLLS as h, GlassMenuGroup as i, GlassMenuSeparator as l, GlassMenuTrigger as m, GlassMenuCheckboxItem as n, GlassMenuLabel as o, GlassMenuSubTrigger as p, GlassMenuContent as r, GlassMenuRadioGroup as s, GlassMenu as t, GlassMenuShortcut as u };
