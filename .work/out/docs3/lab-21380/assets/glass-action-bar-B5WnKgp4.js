import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { Mt as useAsOpen, _ as Going, g as Glyph, ot as hugs, vt as openedOver } from "./glass-parts-DyUxHPok.js";
import { a as useFold } from "./glass-alert-ZK55O8LC.js";
import { a as GlassButtonGroupText } from "./glass-button-group-BhVl92CJ.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { n as GlassToolbarButton, t as GlassToolbar } from "./glass-toolbar-BfX83A4S.js";
//#region src/components/liquid-glass/glass-action-bar.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-action-bar.tsx";
/** GlassSheet's spring. */
var RISE = {
	omega: 16,
	zeta: .82
};
/** The page goes by under it, and it crosses the edge: it reads from one picture of the page for this long a way (px). */
var SLACK = { y: 128 };
/** The bar's way up from under the edge, on the engine's frame. (What was there from the start is there. It goes by fading, where it is: one that comes back before it has gone is still on its way, or in its place.) */
function useRise(bar, there) {
	const away = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		if (!there) away.current = true;
		const el = bar.current;
		const engine = getGlassEngine();
		if (!el || !away.current || !engine || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const spring = {
			x: el.offsetHeight + (parseFloat(getComputedStyle(el.parentElement).bottom) || 0),
			v: 0
		};
		const glass = el.querySelector("[data-glass-host]");
		const write = () => {
			el.style.translate = spring.x ? `0 ${spring.x.toFixed(2)}px` : "";
			glass?.dispatchEvent(new Event("glass-measure"));
		};
		write();
		return engine.drive((dt) => {
			const moving = stepSpring(spring, 0, RISE, Math.min(dt, 1 / 30));
			write();
			return moving;
		});
	}, [bar, there]);
}
/** What can have the focus. */
var STOPS = ":is(a[href],button,input,select,textarea,[tabindex]):not(:disabled,[tabindex=\"-1\"],[type=hidden])";
function GlassActionBar({ children, count, open = count > 0, onClear, selectedLabel = (n) => `${n} selected`, clearLabel = "Clear the selection", moreLabel = "More actions", size = "lg", surface, tempo, tone, disabled, className = "", onFocus, ...rest }) {
	const place = (0, import_react.useRef)(null);
	const bar = (0, import_react.useRef)(null);
	const { there, folded } = useFold(bar, open);
	useRise(bar, there);
	const said = useAsOpen(open, {
		count,
		children
	});
	const words = selectedLabel(said.count);
	const [, before = "", figure, after = ""] = /^(\D*)(\d+)(\D*)$/.exec(words) ?? [];
	/** Where the focus was before it came in here, and all that is around that. */
	const from = (0, import_react.useRef)([]);
	const enter = (event) => {
		onFocus?.(event);
		let el = event.relatedTarget;
		if (!el || place.current?.contains(el) || el.closest("dialog,[role=dialog],[role=alertdialog],[popover]")?.contains(place.current) === false) return;
		from.current = [];
		for (; el; el = el.parentElement) from.current.push(el);
	};
	(0, import_react.useLayoutEffect)(() => {
		if (open || !place.current?.contains(document.activeElement)) return;
		for (const el of from.current) {
			if (!el.isConnected) continue;
			const to = el.matches(STOPS) ? el : [...el.querySelectorAll(STOPS)].find((one) => !place.current?.contains(one));
			if (!to) continue;
			to.focus({ preventScroll: true });
			break;
		}
	}, [open]);
	const clear = (0, import_react.useRef)(onClear);
	clear.current = onClear;
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const layer = "dialog,[role=dialog],[popover]";
		const inside = !!place.current?.closest(layer);
		const key = (event) => {
			if (!clear.current || event.key !== "Escape" || event.defaultPrevented || isComposing(event)) return;
			const at = event.target;
			const over = at.closest?.(layer);
			if (over && !over.contains(place.current)) return;
			if (at.matches?.("input:not([type=checkbox],[type=radio]),textarea,select,[contenteditable]")) return;
			if (place.current && openedOver(place.current)) return;
			event.preventDefault();
			if (inside) event.stopPropagation();
			clear.current();
		};
		document.addEventListener("keydown", key, inside);
		return () => document.removeEventListener("keydown", key, inside);
	}, [open]);
	const has = (what) => new RegExp(`(^|\\s)!?${what}-`).test(className);
	const placed = /(^|\s)!?(fixed|absolute|relative|static)(\s|$)/.test(className) ? "" : "sticky";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [there && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: place,
		"data-glass-skip": "",
		"data-folded": folded ? "" : void 0,
		inert: !open,
		onFocus: enter,
		className: `grid grid-rows-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)] [transition:grid-template-rows_.32s_cubic-bezier(0.2,0.8,0.2,1),margin_.32s_cubic-bezier(0.2,0.8,0.2,1),opacity_.2s_ease-out] data-folded:opacity-0 data-folded:[transition:grid-template-rows_.25s_cubic-bezier(0.2,0.8,0.2,1),margin_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-safe:data-folded:mt-0! motion-safe:data-folded:mb-[calc(-1*var(--glass-fold-gap,0px))]! motion-safe:data-folded:grid-rows-[minmax(0,0fr)] motion-reduce:[transition:opacity_.15s_ease-out]! not-data-folded:[transition:opacity_.15s_ease-out]! ${placed} ${has("z") ? "" : "z-40"} ${has("bottom") ? "" : "bottom-[max(1rem,env(safe-area-inset-bottom))]"} ${has("m") || has("mt") ? "" : "mt-4"} mx-auto ${hugs(className)} ${has("max-w") ? "" : "max-w-[calc(100%-1rem)]"} content-end items-end ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Going, {
			open,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: bar,
				className: "min-h-0",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbar, {
					"aria-label": words,
					moreLabel,
					size,
					surface,
					tempo,
					tone,
					disabled,
					slack: SLACK,
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupText, {
							className: "tabular-nums opacity-100!",
							children: figure ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [
								before,
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
									value: +figure,
									text: figure,
									follow: true
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 186,
									columnNumber: 23
								}, this),
								after
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 184,
								columnNumber: 21
							}, this) : words
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 182,
							columnNumber: 17
						}, this),
						said.children,
						onClear && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
							priority: Infinity,
							label: clearLabel,
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 194,
								columnNumber: 94
							}, this),
							onSelect: onClear
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 194,
							columnNumber: 29
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 180,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 179,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 178,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 168,
		columnNumber: 9
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		role: "status",
		className: "sr-only",
		children: open ? selectedLabel(count) : ""
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 200,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 166,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassActionBar as t };
