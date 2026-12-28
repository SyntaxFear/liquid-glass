import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { V as deriveFromOptions, n as createParts, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { C as watchFormDisabled, p as isDisabled } from "./form-BsPiX7lj.js";
import { r as openAttrs } from "./attrs-0kpTBztJ.js";
import { n as direct } from "./live-DZF8lU4H.js";
import { n as createChange } from "./input-source-DasRPhVJ.js";
import { i as settleFlag } from "./bound-keys-ymtEjDSv.js";
import { Ot as still, V as SLIDE, Vt as useValue, bt as ownWidth, d as FOCUS_INSIDE, g as Glyph, gt as onlyChild, q as TURNS } from "./glass-parts-DyUxHPok.js";
import { i as stateAndRenders, n as bindPanel, r as hiddenAttrs } from "./panel-BwFKRBTo.js";
import { i as triggerKeydown, n as createPendingReason, r as focusPressedTrigger, t as bindTriggerElement } from "./disclosure-BUlxBRgL.js";
import { a as GlassStyles, l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/collapsible.js
var parts = createParts(/* @__PURE__ */ definePrimitive({
	name: "collapsible",
	options: {
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		disabled: "boolean",
		controller: "value"
	},
	state: (options) => ({
		open: options.defaultOpen ?? false,
		disabled: false,
		formDisabled: false,
		exiting: false,
		panel: null
	}),
	sync: (options) => ({
		disabled: options.disabled ?? false,
		...options.open === void 0 ? {} : { open: options.open }
	}),
	api(context) {
		const { id, store, options, element } = context;
		const change = createChange(context);
		let openedBy;
		const reason = createPendingReason("imperative");
		deriveFromOptions(context, ["exiting"], (synced, state) => "open" in synced && synced.open !== state.open ? { exiting: !synced.open && state.panel === true } : void 0);
		let previous = store.get().open;
		store.subscribe(() => {
			const { open } = store.get();
			if (open === previous) return;
			previous = open;
			const why = reason.take();
			openedBy = open ? why : void 0;
			store.set({ exiting: !open && store.get().panel === true });
		});
		function setOpen(open, { reason: why = "imperative", event } = {}) {
			if (store.get().open === open) return false;
			reason.set(why);
			const changed = change("open", open, {
				reason: why,
				event
			});
			if (!changed) reason.take();
			return changed;
		}
		return {
			id,
			options,
			isOpen: () => store.get().open,
			setOpen,
			open: (cause) => setOpen(true, cause),
			close: (cause) => setOpen(false, cause),
			toggle: (cause) => setOpen(!store.get().open, cause),
			focus: () => element("trigger")?.focus(),
			internal: {
				triggerElement: () => element("trigger"),
				opening: () => openedBy === void 0 ? "mount" : openedBy === "find-in-page" ? "instant" : "animate",
				registerPanel() {
					store.set({ panel: true });
					return () => store.set({
						panel: false,
						exiting: false
					});
				},
				exited: () => store.set({ exiting: false }),
				settled(open) {
					openedBy = void 0;
					options().onOpenChangeComplete?.(open);
				}
			}
		};
	},
	slots: (slot) => ({
		root: slot({
			state: (state) => ({
				open: state.open,
				disabled: isDisabled(state)
			}),
			attrs: (state) => ({
				...openAttrs(state.open),
				"data-disabled": isDisabled(state) ? "" : void 0
			}),
			bind: (el, { store }) => watchFormDisabled(el, store)
		}),
		trigger: slot({
			state: (state) => ({
				open: state.open,
				disabled: isDisabled(state)
			}),
			attrs: (state, { id }) => ({
				id: `${id}-trigger`,
				type: "button",
				"aria-expanded": String(state.open),
				"aria-controls": state.panel ?? state.open ? `${id}-panel` : void 0,
				"aria-disabled": isDisabled(state) ? "true" : void 0,
				...openAttrs(state.open),
				"data-disabled": isDisabled(state) ? "" : void 0
			}),
			direct: direct(["aria-controls"]),
			press({ api, el, store }, event) {
				if (isDisabled(store.get())) {
					event?.preventDefault();
					return;
				}
				focusPressedTrigger(el);
				api.toggle({
					reason: "trigger-press",
					event
				});
			},
			on: { keydown: (event, { el }) => triggerKeydown(event, el) },
			bind(el, { store }) {
				settleFlag(store, "panel");
				return bindTriggerElement(el);
			}
		}),
		panel: slot({
			props: {
				keepMounted: "boolean",
				hiddenUntilFound: "boolean"
			},
			present: (state, { props }) => state.open || state.exiting || !!props.keepMounted || !!props.hiddenUntilFound,
			state: (state) => ({
				open: state.open,
				disabled: isDisabled(state)
			}),
			attrs: (state, { id, props }) => ({
				id: `${id}-panel`,
				...hiddenAttrs(state.open || state.exiting, !!props.hiddenUntilFound),
				...openAttrs(state.open),
				"data-disabled": isDisabled(state) ? "" : void 0
			}),
			bind(el, part) {
				const { api, store } = part;
				const unregister = api.internal.registerPanel();
				const unbind = bindPanel(el, {
					size(el2, height, width) {
						el2.style.setProperty("--collapsible-panel-height", height);
						el2.style.setProperty("--collapsible-panel-width", width);
					},
					isOpen: () => store.get().open,
					isExiting: () => store.get().exiting,
					isFindable: () => !!part.props.hiddenUntilFound,
					opening: api.internal.opening,
					reveal: (event) => api.open({
						reason: "find-in-page",
						event
					}),
					trigger: api.internal.triggerElement,
					subscribe: stateAndRenders(store, part),
					settled: api.internal.settled,
					exited: api.internal.exited
				});
				return () => {
					unbind();
					unregister();
				};
			}
		})
	}),
	agent: { actions: ["setOpen"] }
}), {
	root: "div",
	trigger: "button",
	panel: "div"
});
var Collapsible = parts.Root;
var CollapsibleTrigger = parts.Trigger;
var CollapsiblePanel = parts.Panel;
//#endregion
//#region src/components/liquid-glass/glass-collapsible.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-collapsible.tsx";
/**
* How it opens and folds: Alert's and Tree View's curve, between their two times. What it holds has
* faded before it is shut. (UI SDK writes the height, and lets go of it once it is open: it is cut
* only on the way, so that nothing in it loses its shadow or its focus ring. `min-h-0`: in a flex column
* it would otherwise stay as tall as its content, and go all at once at the end.)
*/
var MOTION = "h-(--collapsible-panel-height) min-h-0 overflow-clip [transition:height_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:[transition:height_.2s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-safe:data-[starting-style]:h-0 motion-safe:data-[ending-style]:h-0 motion-reduce:[transition:opacity_.15s_ease-out]! data-open:[&[style*=\"height:_auto\"]]:overflow-visible";
function GlassCollapsible(props) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Collapsible, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 80,
		columnNumber: 10
	}, this);
}
/** The row that shows and hides it: its children, and a chevron at the end. */
function GlassCollapsibleTrigger({ children, asChild = false, className = "", ...rest }) {
	if (asChild) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CollapsibleTrigger, {
		render: onlyChild(children),
		className,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 85,
		columnNumber: 23
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CollapsibleTrigger, {
		"data-glass-item": "",
		className: `flex min-h-11 ${ownWidth(className) ? "" : "w-full"} cursor-pointer items-center gap-2.5 rounded-[14px] px-3.5 py-2 text-start text-sm leading-5 font-medium select-none transition-[background-color] duration-150 hover:bg-current/10 data-disabled:cursor-not-allowed data-disabled:bg-transparent data-disabled:opacity-40 sm:min-h-10 [&_svg]:size-4 [&_svg]:shrink-0 ${FOCUS_INSIDE} ${className}`,
		...rest,
		children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
			name: "chevron-down",
			className: `ms-auto opacity-60 ${TURNS} [[data-open]>&]:rotate-180`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 94,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 87,
		columnNumber: 5
	}, this);
}
/** What is shown and put away. Its words line up with the row's. */
function GlassCollapsibleContent({ children, className = "", hiddenUntilFound = true, onTransitionRun, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CollapsiblePanel, {
		hiddenUntilFound,
		className: MOTION,
		onTransitionRun: (event) => {
			onTransitionRun?.(event);
			if (event.target === event.currentTarget) followGlass(document.body);
		},
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `${/(^|\s)!?p[xytrbse]?-/.test(className) ? "" : "px-3.5 pt-1 pb-3"} ${className}`,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 112,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 102,
		columnNumber: 5
	}, this);
}
/** The last line and a half fade out, by a mask, so it needs no colour of the page behind it. (gradient-ok: a mask.) */
var FADE = "linear-gradient(#000 calc(100% - 1.5lh), rgb(0 0 0 / var(--glass-read-end, 0)))";
/** How much of the last line shows, 0 to 1. Registered, so that it can move; a browser that cannot do that has it at once. */
var CSS = `@property --glass-read-end{syntax:'<number>';inherits:false;initial-value:0}`;
/** A text that is cut after `lines` lines, and a button for the rest of it. */
function GlassReadMore({ children, lines = 3, open: given, defaultOpen = false, onOpenChange, moreLabel = "Read more", lessLabel = "Show less", className = "", ...rest }) {
	const [open, setOpen] = useValue(given, defaultOpen, onOpenChange);
	const root = (0, import_react.useRef)(null);
	const box = (0, import_react.useRef)(null);
	const inside = (0, import_react.useRef)(null);
	const id = (0, import_react.useId)();
	const count = Math.max(1, Math.floor(lines) || 1);
	const [long, setLong] = (0, import_react.useState)(true);
	(0, import_react.useLayoutEffect)(() => {
		const text = inside.current;
		const measure = () => {
			const { lineHeight, fontSize } = getComputedStyle(text);
			const line = parseFloat(lineHeight) || parseFloat(fontSize) * 1.2;
			if (text.offsetWidth) setLong(text.offsetHeight > line * (count + 1) + 1);
		};
		measure();
		const watch = new ResizeObserver(measure);
		watch.observe(text);
		return () => watch.disconnect();
	}, [count]);
	const [whole, setWhole] = (0, import_react.useState)(open);
	const from = (0, import_react.useRef)(0);
	const seen = (0, import_react.useRef)(false);
	const move = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (whole === open) return;
		from.current = box.current.offsetHeight;
		const { top, bottom } = box.current.getBoundingClientRect();
		seen.current = bottom > 0 && top < innerHeight;
		setWhole(open);
	}, [whole, open]);
	(0, import_react.useLayoutEffect)(() => {
		const el = box.current;
		const was = from.current;
		from.current = 0;
		if (!was) return;
		const end = move.current?.playState === "running" ? getComputedStyle(el).getPropertyValue("--glass-read-end") : whole ? "0" : "1";
		move.current?.cancel();
		const now = el.offsetHeight;
		followGlass(document.body);
		if (!whole && seen.current) {
			const top = () => root.current.getBoundingClientRect().top;
			const before = top();
			root.current.scrollIntoView({
				block: "nearest",
				behavior: "instant"
			});
			if (top() !== before) return;
		}
		if (was === now || still()) return;
		const cut = {
			overflow: "clip",
			maskImage: FADE,
			WebkitMaskImage: FADE
		};
		move.current = el.animate([{
			...cut,
			height: `${was}px`,
			maxHeight: "none",
			"--glass-read-end": end
		}, {
			...cut,
			height: `${now}px`,
			maxHeight: "none",
			"--glass-read-end": whole ? 1 : 0
		}], {
			...SLIDE,
			duration: whole ? SLIDE.duration : 200
		});
	}, [whole]);
	const cut = long && !whole;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		className,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
				href: "glass-read-more",
				precedence: "default",
				children: CSS
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 189,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 192,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: box,
				id,
				onScroll: (event) => {
					if (!cut) return;
					event.currentTarget.scrollTop = 0;
					setOpen(true);
				},
				className: cut ? "overflow-hidden" : "",
				style: cut ? {
					maxHeight: `${count}lh`,
					maskImage: FADE,
					WebkitMaskImage: FADE
				} : void 0,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: inside,
					className: "flow-root",
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 205,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 193,
				columnNumber: 7
			}, this),
			long && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
				"aria-expanded": open,
				"aria-controls": id,
				onClick: () => setOpen(!open),
				className: "mt-2",
				children: [open ? lessLabel : moreLabel, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
					name: "chevron-down",
					className: `-me-1 opacity-60 transition-[rotate] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${open ? "rotate-180" : ""}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 212,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 210,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 188,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassReadMore as i, GlassCollapsibleContent as n, GlassCollapsibleTrigger as r, GlassCollapsible as t };
