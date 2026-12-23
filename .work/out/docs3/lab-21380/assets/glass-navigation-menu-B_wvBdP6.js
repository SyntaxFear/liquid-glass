import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as require_react_dom } from "./index-D1FPASuO.js";
import { K as whenKept, O as onProps, U as createController, V as deriveFromOptions, a as readIn, d as useNearest, f as usePart, m as require_jsx_runtime, n as createParts, p as usePrimitive, u as useHandle, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as animateOut, r as writeOpen, t as animateIn } from "./presence-Cx7BgBB4.js";
import { n as on, t as isComposing } from "./events-CO15QhpM.js";
import { a as isAfter, r as documentOrder } from "./trusted-fmhufAZS.js";
import { n as idPart, r as openAttrs } from "./attrs-0kpTBztJ.js";
import { l as restoreFocus, n as createChange } from "./input-source-DasRPhVJ.js";
import { i as orientationOf } from "./collection-C1b1s1N_.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { n as ownsEvent, r as registerPopupElement } from "./popup-elements-DW4kuBu6.js";
import { a as modalTriple, l as prepareReset, o as openerOf, u as resetPopoverStyles } from "./popup-DhXuE45d.js";
import { i as nextTabbable, s as tabbables } from "./tabbable-CcuqwzWl.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { d as createHoverIntent, f as position, h as createSteppedPopup, n as contentAnchor, o as placementOptions } from "./popup-payload-Ctb2aSzI.js";
import { n as itemIconPart } from "./item-icon-C6Ec0KXT.js";
import { y as createSafeArea } from "./menu-CucYNL6h.js";
import { Ft as useHold, I as QUIET_ON_GLASS, It as useHoldsFocus, T as LIST_SURFACE, V as SLIDE, bt as ownWidth, d as FOCUS_INSIDE, et as giveWay, g as Glyph, gt as onlyChild, ht as noWider, q as TURNS, v as Holding } from "./glass-parts-DyUxHPok.js";
import { a as supportsHiddenUntilFound, t as bindFindable } from "./panel-BwFKRBTo.js";
import { i as triggerKeydown, r as focusPressedTrigger } from "./disclosure-BUlxBRgL.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { t as BUTTON_FALLBACK } from "./glass-button-CZIWlU7M.js";
import { i as GlassPopupSurface, l as useGlassPopup, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { c as usePopupContainer, i as renderPopup, s as useOwnContainer } from "./popup-2_P_2ocO.js";
import { t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { h as MENU_SCROLLS } from "./glass-menu-B3wY9_5Z.js";
import { t as useSideFade } from "./glass-side-fade-Dm5ktdGt.js";
import { r as layoutSize, t as layoutBox } from "./layout-CXXX7JPy.js";
import { a as MENUBAR_SIZES, o as createJourney } from "./glass-menubar-CkatFT_v.js";
import { c as NavbarAnchor, l as WITH_ROOM, s as GlassNavbarMenu, u as useNavbar } from "./glass-navbar-BlfBV5Dg.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/navigation-menu/navigation-menu-keyboard.js
function listKey(key, orientation, rtl) {
	const inlineEnd = rtl ? "ArrowLeft" : "ArrowRight";
	const [next, previous, enter] = orientation === "vertical" ? [
		"ArrowDown",
		"ArrowUp",
		inlineEnd
	] : [
		inlineEnd,
		rtl ? "ArrowRight" : "ArrowLeft",
		"ArrowDown"
	];
	if (key === next) return 1;
	if (key === previous) return -1;
	if (key === "Home") return "first";
	if (key === "End") return "last";
	if (key === enter) return "enter";
}
function panelKey(key, rtl) {
	if (key === "ArrowDown" || key === (rtl ? "ArrowLeft" : "ArrowRight")) return 1;
	if (key === "ArrowUp" || key === (rtl ? "ArrowRight" : "ArrowLeft")) return -1;
	if (key === "Home") return "first";
	if (key === "End") return "last";
}
function isModified(event) {
	return event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
}
function stepIndex(index, step, count) {
	if (step === "first") return 0;
	if (step === "last") return count - 1;
	return Math.max(0, Math.min(count - 1, index + step));
}
function motionOf(key, state) {
	if (state.forward === null) return;
	if (key === state.value) return state.forward ? "from-end" : "from-start";
	if (key === state.previous) return state.forward ? "to-start" : "to-end";
}
function opensElsewhere(event) {
	if (!("button" in event)) return false;
	const press = event;
	return press.metaKey || press.ctrlKey || press.shiftKey || press.altKey || press.button === 1;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/navigation-menu/navigation-menu-dom.js
function createViewportSize(config) {
	const sizes = /* @__PURE__ */ new WeakMap();
	const resize = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver((entries) => {
		for (const entry of entries) {
			const box = entry.borderBoxSize?.[0];
			sizes.set(entry.target, box ? {
				width: box.inlineSize,
				height: box.blockSize
			} : {
				width: entry.contentRect.width,
				height: entry.contentRect.height
			});
		}
		write();
	});
	function write() {
		const viewport = config.viewport();
		const content = config.content();
		const size = content && sizes.get(content);
		if (!viewport || !size) return;
		const frame = frameOf(viewport);
		viewport.style.setProperty("--viewport-width", `${size.width + frame.width}px`);
		viewport.style.setProperty("--viewport-height", `${size.height + frame.height}px`);
	}
	return {
		write,
		observe(el) {
			resize?.observe(el);
			return () => {
				resize?.unobserve(el);
				sizes.delete(el);
			};
		},
		measure(el) {
			sizes.set(el, layoutSize(el));
			write();
		},
		disconnect: () => resize?.disconnect()
	};
}
function frameOf(el) {
	const style = getComputedStyle(el);
	if (style.boxSizing !== "border-box") return {
		width: 0,
		height: 0
	};
	const sum = (...names) => names.reduce((total, name) => total + (parseFloat(style.getPropertyValue(name)) || 0), 0);
	return {
		width: sum("border-left-width", "border-right-width"),
		height: sum("border-top-width", "border-bottom-width")
	};
}
var collapsed = {
	position: "absolute",
	width: "0",
	height: "0",
	padding: "0",
	"border-width": "0",
	overflow: "hidden",
	"pointer-events": "none"
};
function collapseWhileHidden(el, shown, store) {
	const styles = supportsHiddenUntilFound() ? collapsed : {
		...collapsed,
		display: "none"
	};
	const set = /* @__PURE__ */ new Map();
	const release = () => {
		for (const [name, { before, after }] of set) {
			if (el.style.getPropertyValue(name) !== after) continue;
			if (before) el.style.setProperty(name, before);
			else el.style.removeProperty(name);
		}
		set.clear();
	};
	const update = () => {
		const hide = !shown();
		if (hide === set.size > 0) return;
		if (!hide) return release();
		for (const [name, value] of Object.entries(styles)) {
			const before = el.style.getPropertyValue(name);
			el.style.setProperty(name, value);
			set.set(name, {
				before,
				after: el.style.getPropertyValue(name)
			});
		}
	};
	update();
	const unsubscribe = store.subscribe(update);
	return () => {
		unsubscribe();
		release();
	};
}
function bindIndicator(el, config) {
	const update = () => {
		const target = config.target();
		const container = el.offsetParent ?? el.parentElement;
		if (!target || !container) {
			el.removeAttribute("data-visible");
			return;
		}
		const box = layoutBox(target, container);
		el.style.setProperty("--active-item-left", `${box.left}px`);
		el.style.setProperty("--active-item-right", `${box.right}px`);
		el.style.setProperty("--active-item-top", `${box.top}px`);
		el.style.setProperty("--active-item-bottom", `${box.bottom}px`);
		el.style.setProperty("--active-item-width", `${box.width}px`);
		el.style.setProperty("--active-item-height", `${box.height}px`);
		el.setAttribute("data-visible", "");
	};
	const sized = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(update);
	const current = typeof MutationObserver === "undefined" ? void 0 : new MutationObserver(update);
	const root = config.root();
	if (root) current?.observe(root, {
		subtree: true,
		attributeFilter: ["aria-current"]
	});
	const unsubscribe = config.onChange(update);
	let observed = /* @__PURE__ */ new Set();
	const watch = () => {
		const next = new Set(config.watched().filter((target) => !!target));
		for (const target of observed) if (!next.has(target)) sized?.unobserve(target);
		for (const target of next) if (!observed.has(target)) sized?.observe(target);
		observed = next;
	};
	const items = typeof MutationObserver === "undefined" ? void 0 : new MutationObserver(watch);
	let bound = true;
	queueMicrotask(() => {
		if (!bound) return;
		watch();
		const list = config.watched()[0];
		if (list) items?.observe(list, {
			childList: true,
			subtree: true
		});
		update();
	});
	return () => {
		bound = false;
		unsubscribe();
		sized?.disconnect();
		current?.disconnect();
		items?.disconnect();
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/navigation-menu/navigation-menu-focus.js
var fields = "input:not([type=\"checkbox\"], [type=\"button\"], [type=\"submit\"], [type=\"reset\"], [type=\"image\"]), textarea, select";
function createFocus(config) {
	let pending = null;
	function enterPanel(key) {
		const content = config.content(key);
		if (content && config.value() === key && !content.hidden) {
			pending = null;
			tabbables(content)[0]?.focus();
		} else pending = key;
	}
	function topLevel() {
		const list = config.list();
		if (!list) return [];
		return [...config.triggers().map((entry) => entry.el), ...config.links()].filter((el) => {
			const panel = el.closest("[data-slot=\"navigation-menu-content\"]");
			return list.contains(el) && !(panel && list.contains(panel)) && !el.matches(":disabled");
		}).sort(documentOrder);
	}
	return {
		topLevel,
		listKeydown(event, list) {
			const target = event.target;
			if (isModified(event) || !ownsEvent(list, event)) return;
			const items = topLevel();
			const index = items.findIndex((item) => item === target || item.contains(target));
			if (index === -1) return;
			const step = listKey(event.key, config.orientation(), isRTL(list));
			if (step === void 0) return;
			if (step !== "enter") {
				event.preventDefault();
				items[stepIndex(index, step, items.length)]?.focus();
				return;
			}
			const trigger = config.triggers().find((entry) => entry.el === items[index]);
			if (!trigger || trigger.props?.disabled) return;
			event.preventDefault();
			config.open(trigger.key, event);
			enterPanel(trigger.key);
		},
		panelKeydown(event, panel) {
			const target = event.target;
			const origin = target.shadowRoot ? event.composedPath()[0] : target;
			const field = origin instanceof HTMLElement ? origin : target;
			const inField = field.isContentEditable || field.matches(fields);
			if (isModified(event) || !ownsEvent(panel, event) || inField) return;
			const step = panelKey(event.key, isRTL(panel));
			if (step === void 0) return;
			const links = tabbables(panel);
			const index = links.findIndex((link) => link === target || link.contains(target));
			if (index === -1) return;
			event.preventDefault();
			links[stepIndex(index, step, links.length)]?.focus();
		},
		rootKeydown(event) {
			const value = config.value();
			if (event.key !== "Tab" || value === null) return;
			const panel = config.panel();
			const trigger = config.trigger(value);
			const target = event.target;
			if (!panel || !trigger || panel.contains(target)) return;
			if (!event.shiftKey) {
				const next = nextTabbable(target);
				const after = nextTabbable(panel, panel);
				if (next && panel.contains(next) && isAfter(trigger, target) && after) {
					event.preventDefault();
					after.focus();
				}
				return;
			}
			if (isAfter(trigger, panel) && isAfter(panel, target)) return;
			if (nextTabbable(trigger, panel) !== target) return;
			const last = tabbables(panel).at(-1);
			if (!last) return;
			event.preventDefault();
			last.focus();
		},
		contentBound(key, el) {
			if (pending !== key || config.value() !== key) return;
			pending = null;
			queueMicrotask(() => tabbables(el)[0]?.focus());
		}
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/navigation-menu/navigation-menu-api.js
var popupSelectors = ["[data-slot=\"navigation-menu-viewport\"]", "[data-slot=\"navigation-menu-content\"]"];
var warmFor = 300;
function navigationMenuApiBody(context) {
	const { store, options, element } = context;
	const change = createChange(context);
	whenKept(() => prepareReset(popupSelectors));
	let closedAt = -Infinity;
	let asked = null;
	let changed = false;
	let reportedOpen = store.get().value !== null;
	let openedSinceClose = reportedOpen;
	const triggerOf = (key) => key === null ? void 0 : element("trigger", key);
	const shownItem = () => store.get().value ?? store.get().active;
	function followUp(from, state) {
		if (state.value === null) return {
			previous: null,
			forward: null
		};
		const order = elements(context, "trigger").map((entry) => entry.key);
		const switching = from !== null;
		return {
			active: state.value,
			previous: switching ? from : null,
			forward: switching ? order.indexOf(state.value) > order.indexOf(from) : null,
			exiting: [...state.exiting.filter((key) => key !== state.value && key !== from), ...switching && state.viewport ? [from] : []]
		};
	}
	deriveFromOptions(context, [
		"active",
		"previous",
		"forward",
		"exiting"
	], (synced, state) => "value" in synced && synced.value !== state.value ? followUp(state.value, {
		...state,
		value: synced.value ?? null
	}) : void 0);
	let lastValue = store.get().value;
	store.subscribe(() => {
		const state = store.get();
		if (state.value === lastValue) return;
		const from = lastValue;
		lastValue = state.value;
		store.set(followUp(from, state));
		if (state.value === null) {
			closedAt = performance.now();
			return;
		}
		if (from === null) openedSinceClose = true;
		ensureSurface(state.value);
		writeViewportSize();
	});
	const parent = options().parent;
	if (parent) context.onDestroy(parent.api.internal.watch((value) => {
		if (value !== parent.item && store.get().value !== null) close({
			reason: "parent-close",
			focus: false
		});
	}));
	function createSurface(key) {
		const view = (state) => key === null ? {
			open: state.value !== null,
			mounted: state.mounted
		} : {
			open: state.value === key,
			mounted: state.contents.includes(key)
		};
		function mountedPatch(mounted, state) {
			if (key === null) return mounted ? { mounted } : {
				mounted,
				exiting: []
			};
			const others = state.contents.filter((other) => other !== key);
			return { contents: mounted ? [...others, key] : others };
		}
		const lens = {
			get: () => view(store.get()),
			set({ mounted }) {
				if (mounted !== void 0) store.set(mountedPatch(mounted, store.get()));
			},
			subscribe: store.subscribe
		};
		const { popup, steps } = createSteppedPopup({
			preset: "navigationMenu",
			position,
			owner: {
				component: "navigation-menu",
				id: context.id
			},
			store: lens,
			trigger: () => triggerOf(key ?? shownItem()),
			close: (reason, { event, focus }) => close({
				reason,
				event,
				focus
			}),
			modal: () => modalTriple(false),
			contains: (target) => !!element("root")?.contains(target),
			onOpenChange(open2) {
				if (!open2) stopHover();
			},
			onOpenChangeComplete(open2) {
				if (key === null && !open2) detachViewport();
				if (surface() !== surfaces.get(key) || open2 !== (store.get().value !== null)) return;
				if (open2 ? reportedOpen : !openedSinceClose) return;
				reportedOpen = open2;
				if (!open2) openedSinceClose = false;
				options().onOpenChangeComplete?.(open2);
			}
		}, {
			change(open2, { reason, event }) {
				changed = change("value", open2 ? key ?? asked : null, {
					reason,
					event
				});
				return changed;
			},
			onDestroy: context.onDestroy,
			rules: { reopen(_request, open2) {
				if (store.get().value !== asked) open2();
			} }
		});
		deriveFromOptions(context, key === null ? ["mounted", "exiting"] : ["contents"], (synced, state) => {
			const next = {
				...state,
				...synced
			};
			const { open: open2 } = view(next);
			if (open2 === view(state).open || popup.mountedAs(open2) !== open2) return;
			return mountedPatch(open2, next);
		});
		return {
			...popup,
			show: steps.show,
			hide: steps.hide
		};
	}
	const surfaces = /* @__PURE__ */ new Map();
	function ensureSurface(key) {
		if (surfaces.has(key)) return;
		if (store.get().value === key && !store.get().contents.includes(key)) store.set({ contents: [...store.get().contents, key] });
		surfaces.set(key, createSurface(key));
	}
	surfaces.set(null, createSurface(null));
	if (store.get().value !== null) ensureSurface(store.get().value);
	function surface() {
		if (store.get().viewport) return surfaces.get(null);
		const key = shownItem();
		return key !== null && surfaces.get(key) || surfaces.get(null);
	}
	const intent = createHoverIntent({
		trigger: () => triggerOf(store.get().value),
		popup: () => surface().element(),
		closesOnLeave: () => store.get().value !== null && surface().opener() === "hover",
		closeDelay: () => options().closeDelay ?? 50,
		close(event) {
			if (surface().element()?.contains(document.activeElement)) return;
			close({
				reason: "trigger-hover",
				event,
				focus: false
			});
		}
	});
	const aim = createSafeArea();
	let pointerOn = null;
	context.onDestroy(stopHover);
	function stopHover() {
		intent.clear();
		aim.stop();
	}
	function open(key, { reason = "imperative", event, by = "imperative" } = {}) {
		stopHover();
		ensureSurface(key);
		asked = key;
		changed = store.get().value === key;
		(store.get().viewport ? surfaces.get(null) : surfaces.get(key)).show({
			reason,
			event,
			by
		});
		return changed;
	}
	function close({ reason = "imperative", event, focus = true } = {}) {
		if (store.get().value === null) return false;
		changed = false;
		surface().hide({
			reason,
			event,
			focus
		});
		return changed;
	}
	function leavePanel(event) {
		const target = event.relatedTarget;
		if (target && triggerOf(store.get().value)?.contains(target)) return;
		intent.leave(event);
	}
	function enterPanel(event) {
		aim.stop();
		intent.enter(event);
	}
	function leaveTrigger(event, key) {
		if (pointerOn === key) pointerOn = null;
		const panel = surface().element();
		if (store.get().value === key && panel && event.pointerType !== "touch") {
			const along = store.get().orientation === "horizontal" ? "y" : "x";
			aim.start({
				x: event.clientX,
				y: event.clientY
			}, panel, along);
		}
		intent.leave(event);
	}
	function hoverEnter(event, key, disabled) {
		if (options().openOnHover === false || disabled) return;
		pointerOn = key;
		if (store.get().value !== null) {
			intent.enter(event);
			if (store.get().value === key) return;
			const switchTo = () => open(key, {
				reason: "trigger-hover",
				event,
				by: "hover"
			});
			if (aim.contains({
				x: event.clientX,
				y: event.clientY
			}, () => pointerOn === key && switchTo())) return;
			switchTo();
			return;
		}
		const delay = store.get().mounted || store.get().contents.length > 0 || performance.now() - closedAt < warmFor ? 0 : options().delay ?? 50;
		intent.enter(event, () => !context.props("trigger", key)?.disabled && options().openOnHover !== false && open(key, {
			reason: "trigger-hover",
			event,
			by: "hover"
		}), delay);
	}
	function triggerPress(key, el, event) {
		focusPressedTrigger(el);
		const by = openerOf(event);
		if (store.get().value !== key) return open(key, {
			reason: "trigger-press",
			event,
			by
		});
		if (surface().opener() === "hover" && (by === "pointer" || by === "touch")) return open(key, {
			reason: "trigger-press",
			event,
			by
		});
		close({
			reason: "trigger-press",
			event
		});
	}
	const keys = createFocus({
		orientation: () => store.get().orientation,
		value: () => store.get().value,
		list: () => element("list"),
		triggers: () => elements(context, "trigger"),
		links: () => elements(context, "link").map((entry) => entry.el),
		trigger: triggerOf,
		content: (key) => element("content", key),
		panel: () => surface().element(),
		open: (key, event) => open(key, {
			reason: "trigger-press",
			event,
			by: "keyboard"
		})
	});
	const topLevel = keys.topLevel;
	function linkPress(event, closeOnSelect) {
		if (opensElsewhere(event)) return;
		if (!(closeOnSelect ?? options().closeOnSelect ?? true)) return;
		close({
			reason: "link-press",
			event
		});
		parent?.api.internal.linkPress(event, true);
	}
	function bindLink(el, key) {
		let cancelPress = () => {};
		const unlisten = on(el, "click", (event) => {
			cancelPress = afterDispatch(el, event, () => linkPress(event, context.props("link", key)?.closeOnSelect));
		});
		return () => {
			unlisten();
			cancelPress();
		};
	}
	const viewportSize = createViewportSize({
		viewport: () => element("viewport"),
		content: () => store.get().value === null ? void 0 : element("content", store.get().value)
	});
	const writeViewportSize = viewportSize.write;
	context.onDestroy(viewportSize.disconnect);
	function placement(el, props, key, part) {
		return {
			anchor: () => contentAnchor(el, props().anchor, () => triggerOf(key ?? shownItem())),
			rendered(listener) {
				let { orientation } = store.get();
				const offState = store.subscribe(() => {
					if (store.get().orientation === orientation) return;
					orientation = store.get().orientation;
					listener();
				});
				const offProps = onProps(part, listener);
				return () => {
					offState();
					offProps();
				};
			},
			position: () => placementOptions(props(), {
				side: store.get().orientation === "vertical" ? "end" : "bottom",
				align: "start"
			})
		};
	}
	let viewportPopup;
	function attachViewport() {
		if (!viewportPopup || viewportPopup.unbind) return false;
		viewportPopup.unbind = surfaces.get(null).bind(viewportPopup.el, viewportPopup.config);
		return true;
	}
	function showViewport(content) {
		if (!attachViewport()) return;
		viewportSize.measure(content);
		surfaces.get(null).place();
	}
	function detachViewport() {
		viewportPopup?.unbind?.();
		if (viewportPopup) viewportPopup.unbind = void 0;
	}
	function bindViewport(el, part) {
		resetPopoverStyles(el.ownerDocument, popupSelectors);
		const props = () => elements(context, "viewport")[0]?.props ?? context.props("viewport") ?? {};
		const viewport = surfaces.get(null);
		viewportPopup = {
			el,
			config: {
				...placement(el, props, null, part),
				initialFocus: () => void 0
			}
		};
		store.set({ viewport: true });
		const { value } = store.get();
		const shown = value === null ? void 0 : element("content", value);
		if (shown && el.contains(shown)) showViewport(shown);
		const listeners = [
			on(el, "keydown", (event) => {
				if (ownsEvent(el, event) && !event.defaultPrevented && !isComposing(event)) viewport.keydown(event);
			}),
			on(el, "pointerenter", enterPanel),
			on(el, "pointerleave", leavePanel)
		];
		return () => {
			listeners.forEach((stop) => stop());
			detachViewport();
			viewportPopup = void 0;
			store.set({ viewport: false });
		};
	}
	function bindContent(el, key, props, part) {
		ensureSurface(key);
		const cleanups = [];
		const viewport = element("viewport");
		if (viewport?.contains(el)) cleanups.push(bindInViewport(el, key));
		else {
			let unbind;
			let cancelled = false;
			queueMicrotask(() => {
				if (cancelled || store.get().viewport) return;
				resetPopoverStyles(el.ownerDocument, popupSelectors);
				const placed = placement(el, () => context.props("content", key) ?? {}, key, part);
				unbind = surfaces.get(key).bind(el, {
					...placed,
					initialFocus: () => void 0
				});
			});
			cleanups.push(() => {
				cancelled = true;
				unbind?.();
			});
		}
		const isFindable = () => !!(context.props("content", key) ?? props).hiddenUntilFound;
		let stopFinding;
		const follow = () => {
			if (isFindable() === !!stopFinding) return;
			if (stopFinding) {
				stopFinding();
				stopFinding = void 0;
				return;
			}
			const findable = bindFindable(el, {
				shown: () => isShown(store.get(), key),
				findable: isFindable,
				reveal: (event) => open(key, {
					reason: "find-in-page",
					event
				})
			});
			const stops = [findable, store.subscribe(findable.check)];
			if (!viewport?.contains(el)) stops.push(collapseWhileHidden(el, () => isShown(store.get(), key), store));
			stopFinding = () => {
				findable.check();
				stops.forEach((stop) => stop());
			};
		};
		follow();
		cleanups.push(onProps(part, follow), () => stopFinding?.());
		keys.contentBound(key, el);
		return () => cleanups.forEach((cleanup) => cleanup());
	}
	function bindInViewport(el, key) {
		const stopObserving = viewportSize.observe(el);
		showViewport(el);
		let leaving = false;
		let stopAnimation = animateIn(el);
		const unsubscribe = store.subscribe(() => {
			const state = store.get();
			const exiting = state.exiting.includes(key);
			if (exiting && !leaving) {
				leaving = true;
				stopAnimation();
				const trigger = triggerOf(key);
				if (el.contains(document.activeElement) && trigger) restoreFocus(trigger);
				writeOpen(el, false);
				stopAnimation = animateOut(el, () => store.set({ exiting: store.get().exiting.filter((other) => other !== key) }));
			} else if (!exiting && leaving && state.value === key) {
				leaving = false;
				stopAnimation();
				writeOpen(el, true);
				stopAnimation = animateIn(el);
			}
		});
		return () => {
			unsubscribe();
			stopAnimation();
			stopObserving();
		};
	}
	function indicator(el) {
		return bindIndicator(el, {
			target: () => triggerOf(store.get().value) ?? topLevel().find((item) => item.matches("[data-slot=\"navigation-menu-link\"][aria-current=\"page\"]")),
			watched: () => [element("list"), ...topLevel()],
			root: () => element("root"),
			onChange: api.internal.watch
		});
	}
	const api = {
		/** The open item's value, or null when every panel is closed. */
		getValue: () => store.get().value,
		/** Opens an item's panel, or closes the open one with `null`. Returns false when canceled. */
		setValue(value, { reason = "imperative", event } = {}) {
			return value === null ? close({
				reason,
				event
			}) : open(value, {
				reason,
				event
			});
		},
		/** Whether a panel is open. */
		isOpen: () => store.get().value !== null,
		/** Closes the open panel. Returns false when canceled or already closed. */
		close: ({ reason = "imperative", event } = {}) => close({
			reason,
			event
		}),
		/** Moves focus to an item's trigger: the open one, or the first one, without a value. */
		focus(value) {
			const key = value ?? store.get().value;
			(key === null ? elements(context, "trigger")[0]?.el : triggerOf(key))?.focus();
		},
		internal: {
			options,
			viewportElement: () => element("viewport"),
			surface,
			ensureSurface,
			surfaces,
			hoverEnter,
			hoverMove(event, key, disabled) {
				if (aim.active() && store.get().value !== key) hoverEnter(event, key, disabled);
			},
			leaveTrigger,
			enterPanel,
			triggerPress,
			listKeydown: keys.listKeydown,
			panelKeydown: keys.panelKeydown,
			rootKeydown: keys.rootKeydown,
			linkPress,
			leavePanel,
			watch(listener) {
				let value = store.get().value;
				return store.subscribe(() => {
					if (store.get().value === value) return;
					value = store.get().value;
					listener(value);
				});
			},
			bindViewport,
			bindContent,
			bindLink,
			bindIndicator: indicator,
			inViewport(key) {
				const state = store.get();
				return state.viewport && state.mounted && isShownInViewport(state, key);
			}
		}
	};
	return api;
}
var navigationMenuApi = navigationMenuApiBody;
function isShownInViewport(state, key) {
	return key === state.value || state.value === null && key === state.active || state.exiting.includes(key);
}
function isShown(state, key) {
	if (state.viewport) return state.mounted && isShownInViewport(state, key);
	return key === state.value || state.contents.includes(key);
}
function afterDispatch(el, event, run) {
	const view = el.ownerDocument.defaultView;
	if (!view || !el.isConnected) {
		run();
		return () => {};
	}
	const cancel = () => {
		view.removeEventListener(event.type, finish);
		view.clearTimeout(timer);
	};
	const finish = () => {
		cancel();
		run();
	};
	const timer = view.setTimeout(finish);
	view.addEventListener(event.type, finish, { once: true });
	return cancel;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/navigation-menu/navigation-menu.js
function createNavigationMenuController() {
	return createController();
}
var contentId = (id, key) => `${id}-content-${idPart(key)}`;
var navigationMenu = /* @__PURE__ */ definePrimitive({
	name: "navigation-menu",
	options: {
		container: "value",
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		onOpenChangeComplete: "callback",
		delay: "number",
		closeDelay: "number",
		openOnHover: "boolean",
		closeOnSelect: "boolean",
		orientation: "string",
		controller: "value",
		parent: "value"
	},
	state: (options) => {
		const value = options.value ?? options.defaultValue ?? null;
		return {
			value,
			orientation: orientationOf(options.orientation, "horizontal"),
			mounted: value !== null,
			active: value,
			previous: null,
			forward: null,
			exiting: [],
			contents: value === null ? [] : [value],
			viewport: false,
			nested: !!options.parent
		};
	},
	sync: (options) => ({
		orientation: orientationOf(options.orientation, "horizontal"),
		...options.value !== void 0 && { value: options.value }
	}),
	api: navigationMenuApi,
	slots: (slot) => ({
		root: slot({
			state: (state) => ({
				value: state.value,
				open: state.value !== null,
				orientation: state.orientation,
				nested: state.nested
			}),
			attrs: (state) => ({
				"data-orientation": state.orientation,
				"data-nested": state.nested ? "" : void 0
			}),
			on: { keydown: (event, { api }) => api.internal.rootKeydown(event) }
		}),
		list: slot({
			state: (state) => ({
				open: state.value !== null,
				orientation: state.orientation
			}),
			attrs: (state) => ({ "data-orientation": state.orientation }),
			on: { keydown: (event, { api, el }) => api.internal.listKeydown(event, el) }
		}),
		item: slot({
			props: { value: "id" },
			state: (state, { key }) => ({ open: state.value === key }),
			attrs: (state, { key }) => openAttrs(state.value === key),
			bind: (el, { api, key }) => api.internal.ensureSurface(key)
		}),
		trigger: slot({
			props: {
				value: {
					kind: "string",
					from: "item"
				},
				disabled: "boolean"
			},
			state: (state, { key, props }) => ({
				open: state.value === key,
				disabled: !!props.disabled
			}),
			attrs: (state, { id, key, props }) => ({
				id: `${id}-trigger-${idPart(key)}`,
				type: "button",
				"aria-expanded": String(state.value === key),
				"aria-controls": isShown(state, key) ? contentId(id, key) : void 0,
				disabled: props.disabled ? "" : void 0,
				"data-disabled": props.disabled ? "" : void 0,
				...openAttrs(state.value === key)
			}),
			on: {
				pointerenter: (event, { api, key, props }) => api.internal.hoverEnter(event, key, props.disabled),
				pointermove: (event, { api, key, props }) => api.internal.hoverMove(event, key, props.disabled),
				pointerleave: (event, { api, key }) => api.internal.leaveTrigger(event, key),
				keydown(event, { api, el, key, store }) {
					triggerKeydown(event, el);
					if (store.get().value === key) api.internal.surface().triggerKeydown(event);
				}
			},
			press(context, event) {
				if (!context.props.disabled) context.api.internal.triggerPress(context.key, context.el, event);
			},
			bind: (el, { api, key }) => api.internal.ensureSurface(key)
		}),
		content: slot({
			props: {
				side: "string",
				align: "string",
				sideOffset: "number",
				alignOffset: "number",
				collisionPadding: "number",
				arrowPadding: "number",
				anchor: "string",
				container: "value",
				value: {
					kind: "string",
					from: "item"
				},
				keepMounted: "boolean",
				hiddenUntilFound: "boolean"
			},
			connect: registerPopupElement,
			state: (state, { key }) => ({
				open: state.value === key,
				motion: motionOf(key, state) ?? null,
				orientation: state.orientation
			}),
			present: (state, { key, props }) => isShown(state, key) || !!props.keepMounted || !!props.hiddenUntilFound,
			attrs: (state, { id, key, props }) => {
				const shown = isShown(state, key);
				return {
					id: contentId(id, key),
					tabindex: state.viewport ? void 0 : "-1",
					hidden: shown ? void 0 : props.hiddenUntilFound ? "until-found" : "",
					"data-motion": motionOf(key, state),
					"data-orientation": state.orientation,
					...openAttrs(state.value === key)
				};
			},
			on: {
				keydown(event, { api, el, store }) {
					api.internal.panelKeydown(event, el);
					if (ownsEvent(el, event) && !store.get().viewport) api.internal.surface().keydown(event);
				},
				pointerenter(event, { api, store }) {
					if (!store.get().viewport) api.internal.enterPanel(event);
				},
				pointerleave(event, { api, store }) {
					if (!store.get().viewport) api.internal.leavePanel(event);
				}
			},
			bind: (el, part) => part.api.internal.bindContent(el, part.key, part.props, part)
		}),
		link: slot({
			props: {
				id: "id",
				current: "boolean",
				closeOnSelect: "boolean"
			},
			state: (_, { props }) => ({ current: !!props.current }),
			attrs: (_, { props }) => ({
				"aria-current": props.current ? "page" : void 0,
				"data-current": props.current ? "" : void 0
			}),
			bind: (el, { api, key }) => api.internal.bindLink(el, key)
		}),
		"link-icon": slot(itemIconPart({
			component: "navigation-menu",
			item: "[data-slot=\"navigation-menu-link\"]",
			list: "[data-slot=\"navigation-menu-content\"], [data-slot=\"navigation-menu-list\"]"
		})),
		viewport: slot({
			props: {
				side: "string",
				align: "string",
				sideOffset: "number",
				alignOffset: "number",
				collisionPadding: "number",
				arrowPadding: "number",
				anchor: "string",
				container: "value"
			},
			state: (state) => ({
				open: state.value !== null,
				orientation: state.orientation
			}),
			attrs: (state, { id }) => ({
				id: `${id}-viewport`,
				tabindex: "-1",
				hidden: state.mounted ? void 0 : "",
				"data-orientation": state.orientation,
				...openAttrs(state.value !== null)
			}),
			bind: (el, part) => part.api.internal.bindViewport(el, part)
		}),
		indicator: slot({
			state: (state) => ({
				open: state.value !== null,
				orientation: state.orientation
			}),
			attrs: (state) => ({
				"aria-hidden": "true",
				"data-orientation": state.orientation,
				...openAttrs(state.value !== null)
			}),
			bind: (el, { api }) => api.internal.bindIndicator(el)
		})
	}),
	agent: {
		actions: ["setValue", "close"],
		reveals: true
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/navigation-menu.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(navigationMenu, {
	list: "ul",
	trigger: "button",
	link: "a",
	"link-icon": "span",
	indicator: "div"
});
var ItemContext$1 = import_react.createContext(null);
var ContainerContext = import_react.createContext(void 0);
function useItem(part) {
	const value = import_react.useContext(ItemContext$1);
	if (value === null) throw new Error(`<NavigationMenu${part}> must be used inside <NavigationMenuItem>.`);
	return value;
}
function NavigationMenu({ value, defaultValue, onValueChange, onOpenChangeComplete, delay, closeDelay, openOnHover, closeOnSelect, orientation, controller, debug, container, ...props }) {
	const parentMenu = useNearest(navigationMenu);
	const parentItem = import_react.useContext(ItemContext$1);
	const options = {
		value,
		defaultValue,
		onValueChange,
		onOpenChangeComplete,
		delay,
		closeDelay,
		openOnHover,
		closeOnSelect,
		orientation,
		controller,
		debug,
		parent: parentMenu && parentItem !== null ? {
			api: parentMenu.api,
			item: parentItem
		} : void 0
	};
	const menu = usePrimitive(navigationMenu, options);
	const element = usePart(menu, "root", {}, props, parentMenu && parentItem !== null ? "div" : "nav");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemContext$1.Provider, {
		value: null,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContainerContext.Provider, {
			value: container,
			children: element
		})
	});
}
var NavigationMenuList = parts.List;
function NavigationMenuItem({ value, ...props }) {
	const generated = import_react.useId();
	const item = { value: value ?? generated };
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemContext$1.Provider, {
		value: item.value,
		children: usePart(navigationMenu, "item", item, props, "li")
	});
}
var NavigationMenuTrigger = parts.Trigger;
function NavigationMenuContent({ side, align, sideOffset, alignOffset, collisionPadding, arrowPadding, anchor, keepMounted, hiddenUntilFound, container, render, ...props }) {
	const menu = useHandle(navigationMenu);
	const target = usePopupContainer(useOwnContainer(container, ContainerContext));
	const content = {
		value: useItem("Content"),
		side,
		align,
		sideOffset,
		alignOffset,
		collisionPadding,
		arrowPadding,
		anchor,
		keepMounted,
		hiddenUntilFound
	};
	const element = usePart(menu, "content", content, {
		...props,
		render
	});
	if (!element) return null;
	const viewport = menu.api.internal.viewportElement();
	if (viewport && readIn(menu, () => menu.api.internal.inViewport(content.value))) return (0, import_react_dom.createPortal)(element, viewport);
	return menu.state.viewport ? element : renderPopup(element, target);
}
var NavigationMenuLink = parts.Link;
parts.LinkIcon;
parts.Indicator;
//#endregion
//#region src/components/liquid-glass/glass-navigation-menu.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-navigation-menu.tsx";
/** How far (px) the contents of two panels slide as one gives way to the other, and how: the new one as every plain part of the kit moves, the old one gone sooner. */
var CROSS = {
	by: 12,
	in: SLIDE,
	out: {
		duration: 150,
		easing: "cubic-bezier(0.23,1,0.32,1)"
	}
};
var PanelsContext = (0, import_react.createContext)(null);
/** Its size, where it is a bar of its own; null in a GlassNavbar. */
var BarContext = (0, import_react.createContext)(null);
/** Its panel is around: not in the bar any more. */
var InPanel = (0, import_react.createContext)(false);
var ItemContext = (0, import_react.createContext)({ popup: null });
/** What was in the panel before leaves this one as a copy, on the way it goes; what is in this one comes from the other side. */
function cross(list, inside, before, by) {
	inside.animate({
		opacity: [0, 1],
		translate: [`${by}px 0`, "0 0"]
	}, CROSS.in);
	if (!before.isConnected) return;
	const copy = before.cloneNode(true);
	copy.inert = true;
	copy.ariaHidden = "true";
	for (const el of [copy, ...copy.querySelectorAll("[id]")]) el.removeAttribute("id");
	Object.assign(copy.style, {
		position: "absolute",
		top: "0",
		left: "0",
		width: `${before.offsetWidth}px`,
		maxWidth: "none"
	});
	list.append(copy);
	copy.animate({
		opacity: [1, 0],
		translate: ["0 0", `${-by}px 0`]
	}, {
		...CROSS.out,
		fill: "forwards"
	}).onfinish = () => copy.remove();
}
/** In a panel that has opened: brings the glass over from the one before it. */
function Arrival({ popup }) {
	const panels = (0, import_react.useContext)(PanelsContext);
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const el = ref.current?.parentElement;
		const list = el?.querySelector("[data-glass-list]");
		const inside = list?.firstElementChild;
		if (!panels || !el || !list || !inside) return;
		const { journey, taken, last } = panels;
		const before = last.current;
		last.current = inside;
		const stop = journey.arrive(el, popup, taken.current, false);
		if (taken.current && before && before !== inside) cross(list, inside, before, CROSS.by * (el.dataset.motion === "from-start" ? -1 : 1) * (getComputedStyle(el).direction === "rtl" ? -1 : 1));
		return stop;
	}, [panels, popup]);
	(0, import_react.useEffect)(() => panels?.journey.ready(popup), [panels, popup]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref,
		hidden: true
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 148,
		columnNumber: 10
	}, this);
}
var byKey = (event) => event instanceof KeyboardEvent || event instanceof MouseEvent && event.type === "click" && event.detail === 0;
/**
* As wide as its words, and no wider than its place: said by its most, which also holds where it stands at `left-1/2`.
* With a width of yours of any kind (`max-w-md`, `sm:w-60`, `grow`) it is `fit`, round a track that may be nothing:
* `w-max`, or words that count as its least, would hold the track of a grid around it open.
*/
var barWidth = (className) => {
	const has = (what) => new RegExp(`(^|\\s)([^\\s&*]*:)?!?(${what})`).test(className);
	return `grid grid-cols-[minmax(0,max-content)] ${!has("(max-)?w-|size-|basis-|flex-|grow") ? "w-full max-w-max" : `${ownWidth(className) || has("flex-1") ? "" : "w-fit"} ${noWider(className)}`}`;
};
function GlassNavigationMenu({ children, size = "md", surface, menuLabel, closeLabel, className = "", value, defaultValue, onValueChange, controller, "aria-label": label = "Main", ...rest }) {
	const { inBar } = useNavbar();
	const taken = (0, import_react.useRef)(false);
	const last = (0, import_react.useRef)(null);
	const [panels] = (0, import_react.useState)(() => ({
		journey: createJourney(),
		popups: /* @__PURE__ */ new Map(),
		taken,
		last
	}));
	const at = (0, import_react.useRef)(value ?? defaultValue ?? null);
	if (value !== void 0) at.current = value;
	const [change, hold] = useHoldsFocus((next, details) => {
		onValueChange?.(next, details);
		if (details.canceled) return;
		const [from, to] = [at.current, next].map((one) => one === null ? void 0 : panels.popups.get(one));
		if (value === void 0) at.current = next;
		const goes = !!from && !!to && from !== to && !byKey(details.event);
		if (goes) panels.journey.leave(from);
		else panels.journey.clear();
		taken.current = goes && panels.journey.enter(to);
		const word = document.activeElement;
		if (from && to && from !== to && word?.closest("[data-slot=navigation-menu-trigger]")) queueMicrotask(() => word.focus({ preventScroll: true }));
		if (goes && document.activeElement === document.body) queueMicrotask(() => document.activeElement?.blur());
	});
	const glass = useGlassSurface(surface, DEFAULT_SURFACE);
	const [own] = (0, import_react.useState)(createNavigationMenuController);
	const menu = controller ?? own;
	const list = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = list.current;
		if (!inBar || !el) return;
		const observer = new ResizeObserver(() => {
			if (!el.offsetWidth) menu.close();
		});
		observer.observe(el);
		return () => observer.disconnect();
	}, [inBar, menu]);
	useSideFade(list, !inBar, 0, 72);
	const state = {
		value,
		defaultValue,
		onValueChange: change,
		controller: menu,
		"aria-label": label
	};
	const words = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavigationMenuList, {
		ref: list,
		className: `flex items-center ${inBar ? "gap-1" : "overflow-x-auto overflow-y-hidden rounded-full [scrollbar-width:none] [@media(scripting:none)]:overflow-visible"}`,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 206,
		columnNumber: 17
	}, this);
	if (inBar) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PanelsContext.Provider, {
		value: panels,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavigationMenu, {
			...state,
			className: `col-start-2 row-start-1 mx-3 ${WITH_ROOM} ${className}`,
			...rest,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Holding, {
				value: hold,
				children: words
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 212,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 211,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarMenu, {
			label: menuLabel,
			closeLabel,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
				"aria-label": label,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
					className: "flex flex-col gap-1",
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 216,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 215,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 214,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 210,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PanelsContext.Provider, {
		value: panels,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BarContext.Provider, {
			value: size,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavigationMenu, {
				...state,
				"data-glass-host": "",
				className: `${barWidth(className)} min-w-0 items-center rounded-full ${MENUBAR_SIZES[size].body} ${BUTTON_FALLBACK} ${className}`,
				...rest,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
					surface: glass,
					swell: false
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 231,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Holding, {
					value: hold,
					children: words
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 232,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 224,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 223,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 222,
		columnNumber: 5
	}, this);
}
/** One word of the bar: a link, or a trigger with its panel. */
function GlassNavigationMenuItem({ value, className = "", ...rest }) {
	const id = (0, import_react.useId)();
	const name = value ?? id;
	const panels = (0, import_react.useContext)(PanelsContext);
	const { closeSheet } = useNavbar();
	const popup = useGlassPopup({ opening: "grow" });
	(0, import_react.useLayoutEffect)(() => {
		if (closeSheet || !panels) return;
		panels.popups.set(name, popup);
		return () => void panels.popups.delete(name);
	}, [
		closeSheet,
		panels,
		name,
		popup
	]);
	const item = (0, import_react.useMemo)(() => ({ popup }), [popup]);
	if (closeSheet) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
		className,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 252,
		columnNumber: 26
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ItemContext.Provider, {
		value: item,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavigationMenuItem, {
			value: name,
			className: `group/word relative shrink-0 ${className}`,
			...rest
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 255,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 254,
		columnNumber: 5
	}, this);
}
/** A word in the bar: Menubar's at each size, or a link's of the GlassNavbar, which has no fill under the pointer, as Tabs'. */
var useWord = (className = "") => {
	const size = (0, import_react.useContext)(BarContext);
	return `relative inline-flex shrink-0 cursor-pointer items-center rounded-full whitespace-nowrap select-none transition-[background-color] duration-150 ${giveWay(className, size ? `font-medium hover:bg-current/10 ${MENUBAR_SIZES[size].word}` : "h-10 gap-1.5 px-4 text-sm font-semibold")} ${FOCUS_INSIDE}`;
};
/** The word that opens a panel: under the pointer, with a press, or with ↓. */
function GlassNavigationMenuTrigger({ children, className = "", ...rest }) {
	const { closeSheet } = useNavbar();
	const { popup } = (0, import_react.useContext)(ItemContext);
	const size = (0, import_react.useContext)(BarContext);
	const word = useWord(className);
	if (closeSheet) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
		"data-off": rest.disabled ? "" : void 0,
		className: `px-4 pt-4 pb-1 text-[13px] leading-5 font-medium ${rest.disabled ? "opacity-40" : QUIET_ON_GLASS}`,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 273,
		columnNumber: 26
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavigationMenuTrigger, {
		className: `group/open ${word} disabled:cursor-not-allowed disabled:bg-transparent disabled:opacity-40 data-[open]:bg-current/10 ${className}`,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "pointer-events-none absolute inset-x-0 top-1/2 h-full",
				children: popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
					popup,
					bare: true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 278,
					columnNumber: 19
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 277,
				columnNumber: 7
			}, this),
			children,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
				name: "chevron-down",
				className: `-me-1 ${size === "sm" ? "size-3.5!" : "size-4!"} opacity-60 ${TURNS} group-data-[open]/open:rotate-180`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 281,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 275,
		columnNumber: 5
	}, this);
}
var INSIDE = "grid max-w-[calc(100vw-2rem)] gap-1";
/** The panel of a word, in line with the bar, or under the middle of its word in a GlassNavbar. It is as large as what is in it; longer than the screen, it scrolls. */
function GlassNavigationMenuContent({ children, className = "", align, sideOffset, alignOffset, ...rest }) {
	const { closeSheet } = useNavbar();
	const { popup } = (0, import_react.useContext)(ItemContext);
	const size = (0, import_react.useContext)(BarContext);
	const hold = useHold();
	if (closeSheet || !popup) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col gap-1 [[data-off]+&]:hidden",
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 294,
		columnNumber: 36
	}, this);
	const pad = size ? MENUBAR_SIZES[size].pad : 8;
	const inside = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InPanel.Provider, {
		value: true,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `${INSIDE} ${/(^|\s)!?(min-|max-)?w-/.test(className) ? "" : "w-80"} ${className}`,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 298,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 297,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavigationMenuContent, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		align: align ?? (size ? "start" : "center"),
		sideOffset: sideOffset ?? 8 + pad,
		alignOffset: alignOffset ?? (size ? -pad : 0),
		collisionPadding: 8,
		className: `group/glass ${LIST_SURFACE} ${MENU_SCROLLS} p-2!`,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupSurface, { popup }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 304,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Arrival, { popup }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 305,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"data-glass-list": "",
				onFocusCapture: hold?.onFocusCapture,
				className: "relative",
				children: inside
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 306,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 309,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 303,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("noscript", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "absolute start-0 top-full z-10 hidden rounded-3xl border border-black/10 bg-white/90 p-2 text-[15px] text-neutral-900 backdrop-blur-xl group-focus-within/word:block group-hover/word:block dark:border-white/15 dark:bg-[#282828]/90 dark:text-white",
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 313,
		columnNumber: 9
	}, this) }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 312,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 302,
		columnNumber: 5
	}, this);
}
/** Your element or an `<a>`, as UI SDK's link: pressed, it closes the panel. */
function Anchor({ asChild, children, inside, current, className, row = false, ...rest }) {
	const child = asChild ? onlyChild(children) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 323,
		columnNumber: 75
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavigationMenuLink, {
		current,
		render: child,
		className,
		...row ? { "data-glass-item": "" } : { "data-glass-pick": "" },
		...rest,
		children: inside(asChild ? child.props.children : children)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 325,
		columnNumber: 5
	}, this);
}
/** The child of yours with an icon before its words. */
var withIcon = (icon, asChild, children) => {
	if (!icon) return children;
	const child = asChild ? onlyChild(children) : null;
	return child ? (0, import_react.cloneElement)(child, void 0, icon, child.props.children) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [icon, children] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 338,
		columnNumber: 5
	}, void 0);
};
/** A link: a word of the bar, or in a panel a row with its icon and a line of text. */
function GlassNavigationMenuLink({ children, icon, description, current = false, asChild = false, className = "", ...rest }) {
	const { inBar, closeSheet } = useNavbar();
	const panel = (0, import_react.useContext)(InPanel);
	const word = useWord(className);
	if (closeSheet) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavbarAnchor, {
		current,
		asChild,
		className: `[&>svg]:size-5 [&>svg]:shrink-0 ${className}`,
		...rest,
		children: withIcon(icon, asChild, children)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 352,
		columnNumber: 7
	}, this);
	if (!panel && inBar) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavigationMenuLink, {
		current,
		render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavbarAnchor, {
			current,
			asChild,
			className,
			...rest
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 358,
			columnNumber: 53
		}, this),
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 358,
		columnNumber: 7
	}, this);
	if (!panel) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Anchor, {
		current,
		asChild,
		className: `${word} aria-[current]:bg-current/10 ${className}`,
		inside: (words) => words,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 362,
		columnNumber: 22
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Anchor, {
		row: true,
		current,
		asChild,
		className: `flex min-h-12 items-start gap-3 rounded-2xl p-3 text-start transition-[background-color] duration-150 hover:bg-current/10 aria-[current]:bg-current/10 [&_svg]:shrink-0 ${description ? "" : "items-center"} ${FOCUS_INSIDE} ${className}`,
		inside: (words) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [icon && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `grid shrink-0 place-items-center [&_svg]:size-5 ${description ? "h-5" : ""}`,
			children: icon
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 371,
			columnNumber: 20
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `block text-[15px] leading-5 ${current ? "font-semibold" : "font-medium"}`,
				children: words
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 373,
				columnNumber: 13
			}, this), description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "mt-0.5 block text-[13px] leading-[18px] text-pretty opacity-60",
				children: description
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 374,
				columnNumber: 29
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 372,
			columnNumber: 11
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 370,
			columnNumber: 9
		}, this),
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 364,
		columnNumber: 5
	}, this);
}
/** FOCUS_INSIDE over what fills the card: an outline of its own would lie under the picture. */
var FOCUS_OVER = "outline-none after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-solid focus-visible:after:-outline-offset-2 focus-visible:after:outline-[#3291FF]";
/** What the panel is proud of: a picture, a name and a line of text, as tall as the links beside it. */
function GlassNavigationMenuCard({ children, media, description, current = false, asChild = false, className = "", ...rest }) {
	const { closeSheet } = useNavbar();
	if (closeSheet) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavbarAnchor, {
		current,
		asChild,
		className,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 393,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Anchor, {
		current,
		asChild,
		className: `relative flex min-h-40 flex-col overflow-clip rounded-2xl bg-current/10 text-start transition-[background-color] duration-150 hover:bg-current/15 ${FOCUS_OVER} ${className}`,
		inside: (words) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "relative block min-h-20 flex-1 overflow-clip",
			children: media
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 404,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "block p-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `block text-[15px] leading-5 ${current ? "font-semibold" : "font-medium"}`,
				children: words
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 406,
				columnNumber: 13
			}, this), description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "mt-0.5 block text-[13px] leading-[18px] text-pretty opacity-60",
				children: description
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 407,
				columnNumber: 29
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 405,
			columnNumber: 11
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 403,
			columnNumber: 9
		}, this),
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 398,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassNavigationMenuLink as a, GlassNavigationMenuItem as i, GlassNavigationMenuCard as n, GlassNavigationMenuTrigger as o, GlassNavigationMenuContent as r, GlassNavigationMenu as t };
