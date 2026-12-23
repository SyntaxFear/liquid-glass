import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { d as MenuSeparator, g as MenuTrigger, r as MenuContent, s as MenuItem, t as Menu, v as createMenuController } from "./menu-CucYNL6h.js";
import { Ct as selects, D as OPENED_ROOM, Pt as useGoesAlong, Z as cutWords, et as giveWay, gt as onlyChild, ht as noWider } from "./glass-parts-DyUxHPok.js";
import { a as OVER_CENTER, c as spellLabel, i as GlassPopupSurface, l as useGlassPopup, n as GlassPopupContext, o as OVER_EDGE, r as GlassPopupPoint, s as OVER_ROOM, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
//#region src/components/liquid-glass/glass-dropdown-menu.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-dropdown-menu.tsx";
/** Where this menu lies over its control, if it does. */
var OverContext = (0, import_react.createContext)(void 0);
function GlassDropdownMenu({ children, over, from = "top", tempo, surface, ...options }) {
	const popup = useGlassPopup({
		opening: over ? "morph" : "stretch",
		from,
		tempo,
		surface
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Menu, {
		...useGoesAlong(options, createMenuController),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OverContext.Provider, {
			value: over,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupContext.Provider, {
				value: popup,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 79,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 78,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 77,
		columnNumber: 5
	}, this);
}
/**
* A menu that lies over its control comes up under the pointer that is still down. UI SDK runs the item a held press is
* let go on, and would take the one that is there for it. Until the pointer moves (4 px, UI SDK's measure) the press
* stays the control's, as a finger's does by itself.
*/
function keepPress({ button, isTrusted, pointerId: id, pointerType, clientX, clientY, currentTarget: control }) {
	if (button !== 0 || !isTrusted || pointerType === "touch") return;
	control.setPointerCapture(id);
	const move = (event) => {
		if (event.pointerId !== id || Math.hypot(event.clientX - clientX, event.clientY - clientY) <= 4) return;
		if (control.hasPointerCapture(id)) control.releasePointerCapture(id);
	};
	control.addEventListener("pointermove", move);
	control.addEventListener("lostpointercapture", () => control.removeEventListener("pointermove", move), { once: true });
}
/** The control that opens the menu: a glass button of its own, or with `asChild` your own element inside a GlassButtonGroup. */
function GlassDropdownMenuTrigger({ children, asChild = false, className = "", ...rest }) {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	const over = (0, import_react.useContext)(OverContext);
	const press = { onPointerDown: (event) => {
		rest.onPointerDown?.(event);
		if (event.currentTarget.matches(":disabled") || over && event.pointerType === "pen") event.preventDefault();
		else if (over) keepPress(event);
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
			lineNumber: 117,
			columnNumber: 12
		}, this);
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuTrigger, {
		"data-glass-host": "",
		className: `${giveWay(className, "h-10 px-5")} inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 text-sm font-semibold whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${className}`,
		...rest,
		...press,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, { popup }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 126,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "inline-flex items-center gap-[inherit]",
			children: over ? spellLabel(children) : children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 128,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 120,
		columnNumber: 5
	}, this);
}
/** The list, centred on its control unless `align` says otherwise. Its children are items and separators; they arrive one after another (with `over`, together). */
function GlassDropdownMenuContent({ children, className = "", sideOffset, align = "center", ...rest }) {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	const over = (0, import_react.useContext)(OverContext);
	const centered = over === "center";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuContent, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		sideOffset: sideOffset ?? (over ? 0 : 12),
		align,
		className: `group/glass min-w-44 ${noWider(className, "max-w-[calc(100vw-1rem)]")} rounded-3xl ${/(^|\s)!?p-/.test(className) ? "" : "p-1.5"} text-[15px] text-neutral-900 outline-none dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 flex flex-col ${over && sideOffset === void 0 ? centered ? `${OVER_CENTER} ${OVER_ROOM.center}` : `${OVER_EDGE} ${OVER_ROOM.edge}` : OPENED_ROOM} ${className}`,
		...rest,
		...centered ? { side: "bottom" } : null,
		children: [
			popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupSurface, { popup }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 148,
				columnNumber: 17
			}, this),
			popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupPoint, {
				popup,
				beside: true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 149,
				columnNumber: 17
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"data-glass-list": "",
				className: `flex min-h-0 flex-col overflow-y-auto overscroll-contain rounded-[18px] *:shrink-0 ${NO_BARS}`,
				children: import_react.Children.toArray(children).map((child, i) => (0, import_react.isValidElement)(child) ? (0, import_react.cloneElement)(child, { style: {
					"--glass-i": i,
					...child.props.style
				} }) : child)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 150,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 156,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 139,
		columnNumber: 5
	}, this);
}
/** An action. Pressing it runs `onSelect` and closes the menu. `destructive` paints it red. */
function GlassDropdownMenuItem({ children, className = "", onSelect, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuItem, {
		onSelect: selects(onSelect, rest.closeOnSelect === false),
		className: `relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 data-[destructive]:text-red-600 dark:data-[destructive]:text-red-400 group-data-[glass-tone=light]/glass:data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400 [&_svg]:size-4 [&_svg]:shrink-0 ${className}`,
		...rest,
		children: typeof children === "function" ? children : cutWords(children)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 164,
		columnNumber: 5
	}, this);
}
/** A hairline between items. */
function GlassDropdownMenuSeparator({ className = "", style }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuSeparator, {
		"data-glass-item": "",
		style,
		className: `mx-3.5 my-1 h-px shrink-0 bg-current/15 ${className}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 176,
		columnNumber: 10
	}, this);
}
//#endregion
export { GlassDropdownMenuTrigger as a, GlassDropdownMenuSeparator as i, GlassDropdownMenuContent as n, GlassDropdownMenuItem as r, GlassDropdownMenu as t };
