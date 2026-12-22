import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as MenuContextTrigger } from "./menu-CucYNL6h.js";
import { gt as onlyChild, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { n as GlassPopupContext, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { r as GlassMenuContent, t as GlassMenu } from "./glass-menu-B3wY9_5Z.js";
//#region src/components/liquid-glass/glass-context-menu.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-context-menu.tsx";
function GlassContextMenu(props) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 56,
		columnNumber: 10
	}, this);
}
/**
* The wash on what the menu is about, over everything in it, so it shows on a picture too; and on a
* touch screen a long press opens the menu and selects no text. A GlassItem's own wash under the pointer
* steps aside for it: there is one, not two.
*/
var TARGET = "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-current/10 after:opacity-0 after:transition-opacity after:duration-150 data-[open]:after:opacity-100 data-[open]:[&_[data-glass-item-press]]:before:bg-transparent! pointer-coarse:select-none pointer-coarse:[-webkit-touch-callout:none]";
/** What the menu is about: an area, or your own element (`asChild`). Where nothing in it takes the focus, give it a `tabIndex={0}` for the keyboard. */
function GlassContextMenuTrigger({ children, asChild = false, className = "", onContextMenu, ...rest }) {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	const own = asChild ? onlyChild(children) : void 0;
	const place = /(^|\s)!?(absolute|fixed|sticky)(\s|$)/.test(`${own?.props.className ?? ""} ${className}`) ? "" : "relative";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuContextTrigger, {
		render: own,
		onContextMenu: (event) => {
			onContextMenu?.(event);
			popup?.again();
		},
		className: `${place} ${TARGET} ${FOCUS} ${className}`,
		...rest,
		children: own ? void 0 : children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 73,
		columnNumber: 5
	}, this);
}
/** The menu, at the point that was pressed: below it and after it, or on the other side where there is no room. Longer than the screen, it scrolls. */
function GlassContextMenuContent({ className = "", sideOffset = 4, "aria-label": label = "Context menu", ...rest }) {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, {
		"aria-label": label,
		sideOffset,
		className,
		behind: popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "pointer-events-none absolute -top-6 -left-6 size-12 [translate:var(--transform-origin)]",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
				popup,
				bare: true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 100,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 99,
			columnNumber: 11
		}, this),
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 92,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassContextMenuContent as n, GlassContextMenuTrigger as r, GlassContextMenu as t };
