import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { _ as renderElement, f as usePart, m as require_jsx_runtime, n as createParts, p as usePrimitive, t as HandleScope, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { t as createPopupController } from "./popup-DhXuE45d.js";
import { m as popupState, p as createPopup } from "./popup-payload-Ctb2aSzI.js";
import { Ft as useHold, It as useHoldsFocus, N as POP, Pt as useGoesAlong, bt as ownWidth, gt as onlyChild, ht as noWider, n as AsOpen, u as FOCUS, v as Holding, z as SETTLE, zt as usePageBody } from "./glass-parts-DyUxHPok.js";
import { y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { a as popupContent, c as popupTrigger, r as popupArrow } from "./popup-slots-cNcLSQPW.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { n as useGrow } from "./glass-grow-BFu8OtyA.js";
import { t as hoverCardPreset } from "./popup-hover-presets-BrXEWyCr.js";
import { t as useControllerEntry } from "./controller-target-D3hAtaFL.js";
import { c as usePopupContainer, i as renderPopup, s as useOwnContainer, t as Connected } from "./popup-2_P_2ocO.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/hover-card/hover-card.js
function createHoverCardController() {
	return createPopupController();
}
function hoverCardApiBody(context) {
	return createPopup(context, { preset: hoverCardPreset });
}
var hoverCard = /* @__PURE__ */ definePrimitive({
	name: "hover-card",
	options: {
		container: "value",
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		onPayloadChange: "callback",
		delay: "number",
		closeDelay: "number",
		disabled: "boolean",
		controller: "value"
	},
	state: (options) => popupState(options),
	sync: (options) => options.open === void 0 ? {} : { open: options.open },
	api: hoverCardApiBody,
	slots: (slot) => {
		const trigger = popupTrigger(slot);
		const content = popupContent(slot);
		return {
			trigger: slot({
				...trigger,
				props: {
					id: "id",
					payload: "value"
				},
				state: (state, { key }) => ({ open: state.open && (state.trigger === null || state.trigger === key) })
			}),
			content: slot({
				...content,
				props: {
					side: "string",
					align: "string",
					sideOffset: "number",
					alignOffset: "number",
					collisionPadding: "number",
					container: "value",
					arrowPadding: "number",
					anchor: "string",
					keepMounted: "boolean"
				},
				state: (state) => ({
					open: state.open,
					payload: state.payload
				})
			}),
			arrow: popupArrow(slot)
		};
	},
	agent: { actions: ["setOpen"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/hover-card.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(hoverCard, {
	trigger: "a",
	arrow: "div"
});
var ContainerContext = import_react.createContext(void 0);
function HoverCard({ children, container, ...options }) {
	const handle = usePrimitive(hoverCard, options);
	useControllerEntry(options.controller, handle);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandleScope, {
		handle,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContainerContext.Provider, {
			value: container,
			children
		})
	});
}
function HoverCardTrigger({ controller, ...props }) {
	const { payload: _, render, ...rest } = props;
	const unconnected = () => renderElement("a", rest, render, { open: false });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Connected, {
		primitive: hoverCard,
		controller,
		fallback: unconnected,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Trigger, { ...props })
	});
}
function HoverCardContent({ side, align, sideOffset, alignOffset, collisionPadding, arrowPadding, anchor, keepMounted, container, ...props }) {
	const target = usePopupContainer(useOwnContainer(container, ContainerContext));
	const element = usePart(hoverCard, "content", {
		side,
		align,
		sideOffset,
		alignOffset,
		collisionPadding,
		arrowPadding,
		anchor,
		keepMounted
	}, props);
	return element && renderPopup(element, target);
}
parts.Arrow;
//#endregion
//#region src/components/liquid-glass/glass-hover-card.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-hover-card.tsx";
/** Room (px) in its picture of the page: most neighbours are nearer than this, and on the way to one no new picture is taken. */
var SLACK = {
	x: 160,
	y: 64,
	fixedWidth: true
};
var LINK = "data-glass-hover-link";
var Card = (0, import_react.createContext)(void 0);
function GlassHoverCard({ children, delay = 400, disabled = false, container, ...given }) {
	const body = usePageBody();
	const options = useGoesAlong(given, createHoverCardController);
	const card = options.controller;
	const [change, hold] = useHoldsFocus(options.onOpenChange);
	(0, import_react.useEffect)(() => {
		if (disabled) card.close();
	}, [disabled, card]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HoverCard, {
		delay,
		disabled,
		container: container ?? body,
		...options,
		onOpenChange: change,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Holding, {
			value: hold,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Card.Provider, {
				value: card,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 90,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 89,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 88,
		columnNumber: 5
	}, this);
}
/** The link the card is about. Several of them share the card they stand in: tell them apart with `payload`. */
function GlassHoverCardTrigger({ children, asChild = false, className = "", ...rest }) {
	const id = (0, import_react.useId)();
	const around = (0, import_react.useContext)(Card);
	const card = rest.controller ?? around;
	(0, import_react.useLayoutEffect)(() => () => {
		const link = document.querySelector(`[${LINK}="${id}"][data-open]`);
		if (link) queueMicrotask(() => link.isConnected || card?.close());
	}, [id, card]);
	const mark = { [LINK]: id };
	if (asChild) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HoverCardTrigger, {
		...mark,
		render: onlyChild(children),
		className: className || void 0,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 110,
		columnNumber: 23
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HoverCardTrigger, {
		...mark,
		className: `rounded-[2px] font-medium underline decoration-current/30 underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-current ${FOCUS} ${className}`,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 112,
		columnNumber: 5
	}, this);
}
/** The card, under its link unless `side` says otherwise (it flips when there is no room). It is as tall as what it holds. */
function GlassHoverCardContent({ children, className = "", sideOffset = 8, ...rest }) {
	const width = ownWidth(className) ? "" : "w-72";
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-[26px]";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HoverCardContent, {
		"data-glass-skip": "",
		sideOffset,
		render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
			...SURFACE_CARD,
			slack: SLACK,
			className: `group/glass max-h-(--available-height) ${noWider(className, "max-w-[calc(100vw-1rem)]")} text-start text-[15px] leading-5 wrap-break-word overflow-visible! outline-none ${width} ${corners} ${POP} ${className}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 127,
			columnNumber: 15
		}, this),
		...rest,
		children: ({ open, payload }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Inside, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AsOpen, {
			open: open || !!rest.keepMounted,
			children: typeof children === "function" ? children(payload) : children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 132,
			columnNumber: 11
		}, this) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 131,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 123,
		columnNumber: 5
	}, this);
}
/** What is in the card, cut to the glass while that is on its way to a new size. */
function Inside({ children }) {
	const card = (0, import_react.useRef)(null);
	const inside = (0, import_react.useRef)(null);
	useGrow(card, inside);
	(0, import_react.useLayoutEffect)(() => {
		const el = card.current;
		if (!el) return;
		const [x, y] = [{
			x: 0,
			v: 0
		}, {
			x: 0,
			v: 0
		}];
		let release = null;
		const write = () => {
			el.style.translate = x.x || y.x ? `${x.x.toFixed(2)}px ${y.x.toFixed(2)}px` : "";
			el.dispatchEvent(new Event("glass-measure"));
		};
		const place = (link = null) => {
			const { left, top } = getComputedStyle(el);
			return {
				left: parseFloat(left),
				top: parseFloat(top),
				link: document.querySelector(`[${LINK}]:hover`) ?? document.querySelector(`[${LINK}]:focus`) ?? link
			};
		};
		let was = place();
		const watch = new MutationObserver(() => {
			const from = was;
			const now = place(from.link);
			if (now.left === from.left && now.top === from.top) return;
			was = now;
			if (now.link === from.link || !from.link) return;
			inside.current?.animate({ opacity: [0, 1] }, {
				duration: 150,
				easing: "ease-out"
			});
			const engine = getGlassEngine();
			if (!engine || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			x.x += from.left - now.left;
			y.x += from.top - now.top;
			write();
			release ??= engine.drive((dt) => {
				const moving = [x, y].map((spring) => stepSpring(spring, 0, SETTLE, Math.min(dt, 1 / 30))).some(Boolean);
				if (!moving) release = null;
				write();
				return moving;
			});
		});
		watch.observe(el, {
			attributes: true,
			attributeFilter: ["style"]
		});
		return () => {
			watch.disconnect();
			release?.();
			el.style.translate = "";
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: (el) => {
			card.current = el?.parentElement ?? null;
		},
		className: `h-full overflow-x-hidden overflow-y-auto overscroll-contain rounded-[inherit] ${NO_BARS}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: inside,
			onFocusCapture: useHold()?.onFocusCapture,
			className: "p-4",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 197,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 191,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 201,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 190,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassHoverCardContent as n, GlassHoverCardTrigger as r, GlassHoverCard as t };
