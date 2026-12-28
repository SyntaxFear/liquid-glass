import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as Checkbox, o as CheckboxGroup, r as useCheckCap } from "./Checkbox-Dy3cCi1M.js";
import { F as QUIET, I as QUIET_ON_GLASS, Lt as useInputShake, bt as ownWidth } from "./glass-parts-DyUxHPok.js";
import { n as tellForm } from "./shared-DukVHxrL.js";
import { y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { n as glide } from "./glass-listbox-DnQ1YnyE.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { i as RadioGroup, n as useRadioCap, r as Radio } from "./RadioGroup-XZu-XlG3.js";
//#region src/components/liquid-glass/glass-choice-card.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-choice-card.tsx";
var NONE = [];
var Group = (0, import_react.createContext)({
	multiple: false,
	glass: false
});
/** The kit's blue, 2 px, over the card's own hairline. (GlassCard's is a border, whose px lies outside what is in it; the panel's is a ring.) */
var EDGE = "pointer-events-none absolute border-2 border-[#0088ff] dark:border-[#0091ff]";
var CARD = "[data-choice-card]";
/** A card's own well, and not one of a group that stands inside the card. */
var OWN = ":scope > div > [data-choice-well]";
/** RadioGroup's and Checkbox's `md`, as tall as the title's line. */
var SIZE = 22;
var same = (a, b) => a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
/** Where a card stands in its group (not on the screen, where a dialog on its way in is smaller than it is). */
function boxOf(card, group) {
	const box = {
		x: 0,
		y: 0,
		width: card.offsetWidth,
		height: card.offsetHeight
	};
	for (let el = card; el instanceof HTMLElement && el !== group; el = el.offsetParent) {
		box.x += el.offsetLeft;
		box.y += el.offsetTop;
	}
	return box;
}
/** The one edge of a group in which one is chosen: it goes to the card that is chosen, and is simply there when the cards themselves move. */
function useEdge(group, edge) {
	(0, import_react.useLayoutEffect)(() => {
		const el = group.current;
		const mark = edge.current;
		if (!el || !mark) return;
		let on = null;
		let at = {
			x: 0,
			y: 0,
			width: 0,
			height: 0
		};
		const cards = () => [...el.querySelectorAll(CARD)].filter((card) => card.parentElement?.closest("[data-choice-group]") === el);
		let all = [];
		const place = (goes) => {
			const card = all.find((one) => one.querySelector(OWN)?.hasAttribute("data-checked")) ?? null;
			el.toggleAttribute("data-choice-edge", !!card);
			if (card) {
				const next = boxOf(card, el);
				const far = Math.hypot(next.x - at.x, next.y - at.y);
				const moves = goes && !!on && on !== card && far > 0;
				if (moves || on !== card || !same(next, at)) {
					const timing = moves && mark.getAnimations().length > 0 ? ".15s cubic-bezier(0.23,1,0.32,1)" : `.6s ${glide(far)}`;
					mark.style.transition = moves ? [
						"translate",
						"width",
						"height"
					].map((what) => `${what} ${timing}`).join() : "opacity .15s ease-out";
				}
				at = next;
				Object.assign(mark.style, {
					translate: `${at.x}px ${at.y}px`,
					width: `${at.width}px`,
					height: `${at.height}px`,
					borderRadius: getComputedStyle(card).borderRadius,
					opacity: card.querySelector(OWN)?.hasAttribute("data-disabled") ? "0.4" : ""
				});
			}
			on = card;
		};
		const size = new ResizeObserver(() => {
			if (on && !same(boxOf(on, el), at)) place(false);
		});
		/** Whether there are other cards than before. (What changes inside one, as it is chosen, is none.) */
		const watch = () => {
			const now = cards();
			if (now.length === all.length && now.every((card, i) => card === all[i])) return false;
			all = now;
			size.disconnect();
			size.observe(el);
			for (const card of all) size.observe(card);
			return true;
		};
		watch();
		place(false);
		const changes = new MutationObserver((list) => place(!(list.some((change) => change.type === "childList") && watch())));
		changes.observe(el, {
			subtree: true,
			childList: true,
			attributeFilter: ["data-checked", "data-disabled"]
		});
		return () => {
			changes.disconnect();
			size.disconnect();
			el.removeAttribute("data-choice-edge");
		};
	}, [group, edge]);
}
function GlassChoiceCardGroup({ children, multiple, variant = "plain", className = "", ref, ...rest }) {
	const group = (0, import_react.useRef)(null);
	const edge = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => group.current, []);
	useEdge(group, edge);
	useInputShake(group, true);
	const context = (0, import_react.useMemo)(() => ({
		multiple: !!multiple,
		glass: variant === "glass"
	}), [multiple, variant]);
	const columns = /(^|\s)!?grid-cols-/.test(className) ? "" : "grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))]";
	const gap = /(^|\s)!?gap-/.test(className) ? "" : "gap-3";
	const shared = {
		ref: group,
		...rest,
		"data-choice-group": "",
		...multiple && rest.value === null && { value: NONE },
		...!multiple && rest.value === null && { onValueChange: (next) => (rest.onValueChange?.(next), tellForm(group.current?.querySelector("input"), "input", "change")) },
		className: `relative grid ${ownWidth(className) ? "" : "w-full"} ${columns} ${gap} ${className}`
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Group.Provider, {
		value: context,
		children: multiple ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckboxGroup, {
			...shared,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 185,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RadioGroup, {
			...shared,
			children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: edge,
				"aria-hidden": true,
				className: `${EDGE} top-0 left-0 z-1 opacity-0 motion-reduce:transition-none! [[data-choice-edge]>&]:opacity-100`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 189,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 187,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 183,
		columnNumber: 5
	}, this);
}
var RadioWell = ({ on, pressed }) => useRadioCap({
	box: SIZE,
	on,
	pressed,
	swell: 1.18
});
var CheckWell = ({ on, pressed }) => useCheckCap({
	box: SIZE,
	on,
	pressed,
	swell: 1.18
});
function GlassChoiceCard({ value, title, description, trailing, media, children, disabled, className = "", onPointerDown, onPointerUp, onPointerLeave, onPointerCancel, ...rest }) {
	const { multiple, glass } = (0, import_react.useContext)(Group);
	const id = (0, import_react.useId)();
	const pressed = (0, import_react.useRef)(false);
	const release = () => void (pressed.current = false);
	const control = {
		id,
		value,
		disabled,
		"data-choice-well": "",
		"aria-describedby": [trailing !== void 0 && `${id}-trailing`, description !== void 0 && `${id}-description`].filter(Boolean).join(" ") || void 0,
		className: `relative z-2 order-last shrink-0 cursor-[inherit] outline-none ${multiple ? "rounded-[6.6px]" : "rounded-full"}`,
		style: {
			width: SIZE,
			height: SIZE
		}
	};
	const card = {
		...rest,
		"data-choice-card": "",
		"data-disabled": disabled ? "" : void 0,
		"data-glass-pick": "",
		onPointerDown: (event) => {
			onPointerDown?.(event);
			const on = event.currentTarget.querySelector(OWN);
			const other = event.target.closest("a, button, [role=button], input, select, textarea, label");
			pressed.current = event.button === 0 && !on?.hasAttribute("data-disabled") && (!other || other === on || other.htmlFor === id);
		},
		onPointerUp: (event) => (onPointerUp?.(event), release()),
		onPointerLeave: (event) => (onPointerLeave?.(event), release()),
		onPointerCancel: (event) => (onPointerCancel?.(event), release())
	};
	const corners = /(^|\s)!?rounded-/.test(className);
	const look = `isolate flex flex-col text-start cursor-pointer has-[>div>[data-choice-well]:focus-visible]:outline-2 has-[>div>[data-choice-well]:focus-visible]:outline-solid has-[>div>[data-choice-well]:focus-visible]:outline-offset-2 has-[>div>[data-choice-well]:focus-visible]:outline-[#3291FF] has-[>div>[data-choice-well][data-readonly]]:cursor-default has-[>div>[data-choice-well][data-disabled]]:cursor-not-allowed has-[>div>[data-choice-well][data-disabled]]:opacity-40`;
	const quiet = glass ? QUIET_ON_GLASS : QUIET;
	const inside = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "pointer-events-none absolute inset-0 -z-1 rounded-[inherit] bg-[#0088ff]/8 opacity-0 transition-opacity duration-150 [:has(>div>[data-choice-well][data-checked])>&]:opacity-100 dark:bg-[#0091ff]/14"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 237,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: `${EDGE} ${glass ? "-inset-px" : "inset-0"} z-1 rounded-[inherit] opacity-0 transition-opacity duration-150 [:has(>div>[data-choice-well][data-checked])>&]:opacity-100 ${multiple ? "" : "[[data-choice-edge]>*>&]:hidden"}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 238,
			columnNumber: 7
		}, this),
		media && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "overflow-clip rounded-t-[inherit] [&>:is(img,svg,picture)]:block [&>:is(img,svg,picture)]:w-full",
			children: media
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 239,
			columnNumber: 17
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-1 items-start gap-3 p-4",
			children: [multiple ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Checkbox, {
				...control,
				children: ({ checked }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckWell, {
					on: checked === true,
					pressed: () => pressed.current
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 242,
					columnNumber: 52
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 242,
				columnNumber: 11
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Radio, {
				...control,
				children: ({ checked }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RadioWell, {
					on: checked,
					pressed: () => pressed.current
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 244,
					columnNumber: 49
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 244,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "min-w-0 flex-1 wrap-anywhere",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-start justify-between gap-3 text-[15px] leading-[22px]",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
							htmlFor: id,
							className: "flex min-w-0 cursor-[inherit] items-center gap-2 font-semibold select-none after:absolute after:inset-0 after:z-1 after:rounded-[inherit] [&_svg]:size-[18px] [&_svg]:shrink-0",
							children: title
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 249,
							columnNumber: 13
						}, this), trailing !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							id: `${id}-trailing`,
							className: "shrink-0 font-medium tabular-nums",
							children: trailing
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 253,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 247,
						columnNumber: 11
					}, this),
					description !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						id: `${id}-description`,
						className: `mt-0.5 text-[13px] leading-5 text-pretty ${quiet}`,
						children: description
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 259,
						columnNumber: 13
					}, this),
					children
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 246,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 240,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 235,
		columnNumber: 5
	}, this);
	if (glass) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
		...SURFACE_CARD,
		...card,
		className: `${look} ${corners ? "" : "rounded-[20px]"} ${className}`,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 270,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		...card,
		className: `${look} ${className}`,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 276,
		columnNumber: 5
	}, this);
}
//#endregion
export { RadioWell as i, GlassChoiceCard as n, GlassChoiceCardGroup as r, CheckWell as t };
