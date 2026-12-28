import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { H as deriveState, K as whenKept, P as sameValue, V as deriveFromOptions, _ as renderElement, f as usePart, m as require_jsx_runtime, n as createParts, nt as warn, p as usePrimitive, t as HandleScope, u as useHandle, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { r as openAttrs } from "./attrs-0kpTBztJ.js";
import { r as live } from "./live-DZF8lU4H.js";
import { n as createChange } from "./input-source-DasRPhVJ.js";
import { c as initialApple } from "./platform-CvsGJywT.js";
import { n as ownsEvent, r as registerPopupElement } from "./popup-elements-DW4kuBu6.js";
import { s as popupContentAttrs, t as createPopupController } from "./popup-DhXuE45d.js";
import { i as settleFlag } from "./bound-keys-ymtEjDSv.js";
import { a as drawerPreset } from "./popup-presets-0_HLoJfR.js";
import { n as physicalSide } from "./sides-0Bwfjx_a.js";
import { t as checkName } from "./name-check-24rybc2I.js";
import { Pt as useGoesAlong, et as giveWay, gt as onlyChild, ht as noWider, it as heedlessClick, n as AsOpen, rt as heedless, x as KEEPS_FOCUS, zt as usePageBody } from "./glass-parts-DyUxHPok.js";
import { l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as useControllerEntry } from "./controller-target-D3hAtaFL.js";
import { c as usePopupContainer, i as renderPopup, o as sheetViewport, s as useOwnContainer, t as Connected } from "./popup-2_P_2ocO.js";
import { t as modalAttribute } from "./modal-attribute-BNGAc5cC.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { f as dialogSlots, m as ownContent, p as dialogApi } from "./glass-gutter-CabS3MNF.js";
import { a as GlassDialogFooter, d as paneButton, f as useOpener, l as PANE_GLASS, m as useScrollingWords, n as GlassDialogClose, p as usePaneGlass, u as PANE_SHADOW } from "./glass-dialog-BFibqQsu.js";
import { a as prepareVariables, i as sheetLayers, n as isDragSurface, o as findSnapIndex, r as parentSheet, s as isAtOrBelow, t as attachSheet } from "./sheet-5vynQm4M.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/drawer/drawer-api.js
function defaultSnap(options) {
	return options.defaultSnapPoint ?? options.snapPoints?.[0] ?? "content";
}
function interactiveByOrder(options, point) {
	if (options.modalAbove === void 0 || point === null) return false;
	const points = options.snapPoints ?? ["content"];
	const above = points.findIndex((entry) => sameValue(entry, options.modalAbove));
	const index = points.findIndex((entry) => sameValue(entry, point));
	return above >= 0 && index >= 0 && index <= above;
}
var shapeOf = (options) => [
	options.side ?? "bottom",
	options.driver ?? "auto",
	!!options.preventEdgeSwipe,
	options.driver === void 0 || options.driver === "auto" ? [options.modalAbove === void 0, options.expandOnScroll !== false] : []
].join();
function stepSnapIndex(index, count, action) {
	if (count === 0) return -1;
	if (action === "first") return 0;
	if (action === "last") return count - 1;
	if (action === "cycle") return (index + 1) % count;
	if (action === "expand") return Math.min(count - 1, index + 1);
	return Math.max(0, index - 1);
}
function drawerApiBody(context) {
	const { store, options } = context;
	const change = createChange(context);
	let stackedOn;
	let resolved = [];
	let outlets = [];
	let sheet;
	whenKept(prepareVariables);
	const dialog = dialogApi(context, false, {
		preset: drawerPreset,
		onShow(layer) {
			sheetLayers.set(layer, () => sheet);
			stackedOn = parentSheet(layer);
			if (store.get().open) sheet?.open(popup.opener() !== "initial");
			return () => sheetLayers.delete(layer);
		},
		onOpenChange(open) {
			if (!open) sheet?.close();
		},
		intercept(reason, event) {
			if (reason !== "back") return false;
			const index = findSnapIndex(resolved, store.get().snapPoint);
			if (index <= 0) return false;
			snapTo(resolved[index - 1].value, "back", event);
			return true;
		},
		onRefuse: () => sheet?.nudge()
	});
	const { popup, hide, dismissal } = dialog.internal;
	function snapTo(point, reason, event) {
		return change("snapPoint", point, {
			reason,
			event
		});
	}
	function opened(state, given = options()) {
		const snapPoint = given.snapPoint === void 0 && state.snapPoint === null ? defaultSnap(given) : state.snapPoint;
		return {
			snapPoint,
			interactive: interactiveByOrder(given, snapPoint)
		};
	}
	const forgetsSnap = (state, given = options()) => given.snapPoint === void 0 && state.snapPoint !== null;
	deriveFromOptions(context, ["snapPoint", "interactive"], (synced, state, arriving) => {
		if (synced.open === void 0 || synced.open === state.open) return;
		const next = {
			...state,
			...synced
		};
		if (next.open) return opened(next, arriving);
		if (!next.mounted && forgetsSnap(next, arriving)) return { snapPoint: null };
	});
	deriveFromOptions(context, ["snapPoint"], (synced, state, arriving) => {
		const point = synced.snapPoint ?? state.snapPoint;
		if (arriving.snapPoint !== void 0 || point === null) return;
		const points2 = arriving.snapPoints ?? ["content"];
		const kept = (entry) => points2.some((other) => sameValue(other, entry));
		if (kept(point)) return;
		const fallback = defaultSnap(arriving);
		return { snapPoint: kept(fallback) || !points2.length ? fallback : points2[0] };
	});
	deriveState(context, ["modal"], ({ interactive, modalSetting }) => ({ modal: interactive ? false : modalSetting }));
	let wasOpen = store.get().open;
	let wasMounted = store.get().mounted;
	let lastSnap = store.get().snapPoint;
	let chosenWhileClosed = false;
	store.subscribe(() => {
		const state = store.get();
		if (state.open !== wasOpen) {
			wasOpen = state.open;
			if (state.open) {
				chosenWhileClosed = false;
				store.set(opened(state));
			}
		}
		if (state.snapPoint !== lastSnap) {
			lastSnap = state.snapPoint;
			if (!state.open) chosenWhileClosed = state.snapPoint !== null;
			else if (state.snapPoint !== null) sheet?.snapTo(state.snapPoint, "imperative");
		}
		const unmounted = wasMounted && !state.mounted;
		wasMounted = state.mounted;
		if (unmounted && !state.open && !chosenWhileClosed && forgetsSnap(state)) store.set({ snapPoint: null });
	});
	const events = {
		/** The resting snap point changes, at release or when a move starts. */
		snap(point, reason, event) {
			if (sameValue(point, store.get().snapPoint)) return;
			lastSnap = point;
			if (change("snapPoint", point, {
				reason,
				event
			}) || !store.get().open) return;
			lastSnap = store.get().snapPoint;
			if (lastSnap !== null) sheet?.snapTo(lastSnap, "imperative");
		},
		/** It came to rest. Modality follows the snap point it rests on. */
		rest(point) {
			if (point === null) return;
			store.set({
				interactive: isAtOrBelow(resolved, point, options().modalAbove),
				snapIndex: findSnapIndex(resolved, point),
				snapCount: resolved.length
			});
		},
		/** A swipe dismissed it; it's already settling closed. */
		dismiss(event) {
			hide({
				reason: "swipe",
				event
			});
			requestAnimationFrame(() => {
				const snap = store.get().snapPoint;
				if (store.get().open && snap !== null) sheet?.snapTo(snap, "imperative");
			});
		},
		drag: (dragging) => store.set({ dragging }),
		/** The geometry changed: the resolved side and snap points. */
		layout(side, snapPoints) {
			resolved = snapPoints;
			store.set({
				side,
				snapCount: snapPoints.length,
				snapIndex: findSnapIndex(snapPoints, store.get().snapPoint)
			});
		}
	};
	let attached;
	function attach(el, host, backdrop) {
		attached = [
			el,
			host,
			backdrop
		];
		sheet?.destroy();
		sheet = attachSheet(el, {
			host,
			side: () => options().side ?? "bottom",
			snapPoints: () => options().snapPoints ?? ["content"],
			snapPoint: () => store.get().snapPoint,
			dismissible: dismissal.sheet.dismissible,
			modalAbove: () => options().modalAbove,
			driver: () => options().driver ?? "auto",
			expandOnScroll: () => options().expandOnScroll !== false,
			physics: () => options().physics,
			backdrop,
			outlets: () => outlets,
			parent: () => stackedOn?.(),
			themeColor: () => !!options().themeColor,
			preventEdgeSwipe: () => !!options().preventEdgeSwipe,
			canMouseDrag: (target) => !!target.closest("[data-slot=\"drawer-handle\"]") || isDragSurface(target),
			onSnap: events.snap,
			onRest: events.rest,
			onDismiss: events.dismiss,
			onDismissAttempt: dismissal.sheet.onDismissAttempt,
			onDragChange: events.drag,
			onLayout: ({ side, snapPoints }) => events.layout(side, snapPoints)
		});
		if (options().snapPoints?.length === 0) warn("`snapPoints` is empty, so it rests at its own size.", {
			component: "drawer",
			id: context.id
		});
	}
	function detach() {
		sheet?.destroy();
		sheet = void 0;
		attached = void 0;
	}
	let shape = shapeOf(options());
	let points = String(options().snapPoints);
	context.onOptions((next) => {
		const nextShape = shapeOf(next);
		const nextPoints = String(next.snapPoints);
		const reshaped = nextShape !== shape;
		const moved = nextPoints !== points;
		shape = nextShape;
		points = nextPoints;
		if (!reshaped && !moved) return;
		queueMicrotask(() => {
			if (!sheet || !attached) return;
			if (reshaped) {
				attach(...attached);
				if (store.get().open) sheet?.open(false);
			} else sheet.refresh();
		});
	});
	function stepHandle(action, reason, event) {
		const index = stepSnapIndex(findSnapIndex(resolved, store.get().snapPoint), resolved.length, action);
		if (index >= 0) snapTo(resolved[index].value, reason, event);
	}
	return {
		...dialog,
		getSnapPoint: () => store.get().snapPoint,
		setSnapPoint: (point, { reason = "imperative", event } = {}) => snapTo(point, reason, event),
		internal: {
			...dialog.internal,
			attach,
			detach,
			stepHandle,
			registerOutlet(el, key) {
				const outlet = {
					el,
					get keyframes() {
						return context.props("outlet", key)?.keyframes;
					}
				};
				outlets = [...outlets, outlet];
				return () => {
					outlets = outlets.filter((entry) => entry !== outlet);
				};
			}
		}
	};
}
var drawerApi = drawerApiBody;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/drawer/drawer.js
function createDrawerController() {
	return createPopupController();
}
var handleKeys = {
	bottom: {
		ArrowUp: "expand",
		ArrowDown: "collapse"
	},
	top: {
		ArrowDown: "expand",
		ArrowUp: "collapse"
	},
	left: {
		ArrowRight: "expand",
		ArrowLeft: "collapse"
	},
	right: {
		ArrowLeft: "expand",
		ArrowRight: "collapse"
	}
};
function snapPointOf(value) {
	const trimmed = value.trim();
	return /^[\d.]+$/.test(trimmed) ? Number(trimmed) : trimmed;
}
var snapPointAttribute = (attribute) => attribute === null ? void 0 : snapPointOf(attribute);
var snapPointsAttribute = (attribute) => attribute?.split(",").map(snapPointOf);
function reuse(definition) {
	return definition;
}
var drawer = /* @__PURE__ */ definePrimitive({
	name: "drawer",
	options: {
		container: "value",
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChangeComplete: "callback",
		dismissible: "boolean",
		onDismissAttempt: "callback",
		persistentElements: "list",
		pendingAnnouncement: "string",
		onOpenChange: "callback",
		onPayloadChange: "callback",
		modal: modalAttribute,
		closeOnOutsidePress: "boolean",
		controller: "value",
		snapPoints: snapPointsAttribute,
		snapPoint: snapPointAttribute,
		defaultSnapPoint: snapPointAttribute,
		onSnapPointChange: "callback",
		side: "string",
		modalAbove: snapPointAttribute,
		driver: "string",
		expandOnScroll: "boolean",
		physics: "value",
		themeColor: "boolean",
		preventEdgeSwipe: "boolean"
	},
	state: (options) => {
		const open = options.open ?? options.defaultOpen ?? false;
		const snapPoint = options.snapPoint !== void 0 ? options.snapPoint : open ? defaultSnap(options) : null;
		const interactive = open && interactiveByOrder(options, snapPoint);
		return {
			open,
			mounted: open,
			titled: null,
			described: false,
			trigger: null,
			payload: void 0,
			modal: interactive ? false : options.modal ?? true,
			nested: false,
			stack: 0,
			pending: null,
			errors: {},
			apple: initialApple(),
			presentation: "sheet",
			snapPoint,
			dragging: false,
			interactive,
			modalSetting: options.modal ?? true,
			side: physicalSide(options.side ?? "bottom", false),
			snapIndex: -1,
			snapCount: options.snapPoints?.length ?? 1
		};
	},
	live: ["dragging"],
	controlled: ["open", "snapPoint"],
	sync: (options) => ({
		...options.open !== void 0 && { open: options.open },
		...options.snapPoint !== void 0 && { snapPoint: options.snapPoint },
		modalSetting: options.modal ?? true
	}),
	api: (context) => drawerApi(context),
	slots: (slot) => {
		const shared = dialogSlots((definition) => definition, { name: "drawer" });
		return {
			trigger: reuse(shared.trigger),
			title: reuse(shared.title),
			description: reuse(shared.description),
			close: reuse(shared.close),
			shortcut: reuse(shared.shortcut),
			backdrop: slot({
				state: (state) => ({
					open: state.open,
					nested: state.nested,
					nestedOpen: state.stack > 0,
					interactive: state.interactive
				}),
				present: (state, { api }) => state.mounted || !!api.internal.contentProps().keepMounted,
				role: "presentation",
				attrs: (state) => ({
					hidden: state.mounted ? void 0 : "",
					...openAttrs(state.open),
					"data-nested": state.nested ? "" : void 0,
					"data-nested-open": state.stack > 0 ? "" : void 0,
					"data-interactive": state.interactive ? "" : void 0
				}),
				live: live((state) => ({ "data-dragging": state.dragging ? "" : void 0 })),
				bind(el, { api, store }) {
					api.internal.preset.resetStyles?.bind(el);
					const write = () => el.style.pointerEvents = store.get().interactive ? "none" : "";
					write();
					const off = store.subscribe(write);
					const unbind = api.internal.popup.backdrop(el);
					return () => {
						off();
						unbind();
						el.style.removeProperty("pointer-events");
					};
				}
			}),
			viewport: slot({
				present: (state, { api }) => state.mounted || !!api.internal.contentProps().keepMounted,
				attrs: (state) => ({
					hidden: state.mounted ? void 0 : "",
					"data-side": state.side,
					...openAttrs(state.open)
				})
			}),
			content: slot({
				props: {
					container: "value",
					initialFocus: "string",
					finalFocus: "string",
					keepMounted: "boolean"
				},
				connect: registerPopupElement,
				role: "dialog",
				state: (state) => ({
					open: state.open,
					modal: state.modal,
					nested: state.nested,
					nestedOpen: state.stack > 0,
					stack: state.stack,
					payload: state.payload,
					pending: state.pending !== null,
					snapPoint: state.snapPoint,
					expanded: state.snapCount > 0 && state.snapIndex === state.snapCount - 1,
					dragging: state.dragging,
					side: state.side,
					interactive: state.interactive
				}),
				present: (state, { props }) => state.mounted || !!props.keepMounted,
				attrs: (state, { id, api }) => ({
					...popupContentAttrs(state, id),
					...api.internal.triggerName?.contentAttrs(state, id),
					"aria-describedby": state.described ? `${id}-description` : void 0,
					"data-side": state.side,
					"data-snap-point": state.snapPoint === null ? void 0 : String(state.snapPoint),
					"data-expanded": state.snapCount > 0 && state.snapIndex === state.snapCount - 1 ? "" : void 0,
					"data-interactive": state.interactive ? "" : void 0,
					"data-nested": state.nested ? "" : void 0,
					"data-nested-open": state.stack > 0 ? "" : void 0
				}),
				live: live((state) => ({ "data-dragging": state.dragging ? "" : void 0 })),
				on: { keydown(event, { api, el }) {
					if (ownsEvent(el, event, ownContent)) api.internal.popup.keydown(event);
				} },
				bind(el, { api, id, store }) {
					settleFlag(store, "titled");
					if (el.parentElement?.closest("form")) warn("The content renders inside a form, which nests forms. Pass `container` to render it elsewhere.", {
						component: "drawer",
						id
					});
					let detach;
					let cancelled = false;
					const start = () => {
						const host = el.parentElement;
						if (!host) return;
						api.internal.attach(el, host, api.internal.backdropElement);
						const unbind = api.internal.popup.bind(el, {
							initialFocus: api.internal.initialFocus,
							backdrop: api.internal.backdropElement,
							host: () => host
						});
						detach = () => {
							unbind();
							api.internal.detach();
						};
					};
					if (el.parentElement) start();
					else queueMicrotask(() => {
						if (!cancelled) start();
					});
					return () => {
						cancelled = true;
						detach?.();
					};
				}
			}),
			handle: slot({
				state: (state) => ({
					snapPoint: state.snapPoint,
					canExpand: state.snapIndex >= 0 && state.snapIndex < state.snapCount - 1,
					canCollapse: state.snapIndex > 0
				}),
				attrs: (state, { id }) => ({
					type: "button",
					"aria-controls": state.mounted ? `${id}-content` : void 0,
					"data-snap-point": state.snapPoint === null ? void 0 : String(state.snapPoint),
					"data-expanded": state.snapCount > 0 && state.snapIndex === state.snapCount - 1 ? "" : void 0
				}),
				press: ({ api }, event) => api.internal.stepHandle("cycle", "handle-press", event),
				on: { keydown(event, { api, store }) {
					const action = event.key === "Home" ? "first" : event.key === "End" ? "last" : handleKeys[store.get().side][event.key];
					if (!action) return;
					event.preventDefault();
					api.internal.stepHandle(action, "handle-key", event);
				} },
				bind(el, { id }) {
					el.style.touchAction = "none";
					checkName(el, "The handle", {
						component: "drawer",
						id
					});
					return () => el.style.removeProperty("touch-action");
				}
			}),
			outlet: slot({
				props: {
					id: "id",
					keyframes: "value"
				},
				state: (state) => ({ open: state.open }),
				attrs: (state) => openAttrs(state.open),
				bind(el, { api, key }) {
					return api.internal.registerOutlet(el, key);
				}
			})
		};
	},
	agent: { actions: ["setOpen", "setSnapPoint"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/drawer.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(drawer, {
	trigger: "button",
	handle: "button",
	title: "h2",
	description: "p",
	close: "button",
	outlet: "div"
});
var ContainerContext = import_react.createContext(void 0);
var TriggerContext = import_react.createContext(null);
function Drawer({ children, container, ...options }) {
	const handle = usePrimitive(drawer, options);
	useControllerEntry(options.controller, handle);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandleScope, {
		handle,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContainerContext.Provider, {
			value: container,
			children
		})
	});
}
function DrawerTrigger({ controller, ...props }) {
	const { disabled, focusableWhenDisabled, payload: _, shortcut, render, ...rest } = props;
	const unconnected = () => renderElement("button", {
		type: "button",
		disabled: disabled && !focusableWhenDisabled,
		"aria-disabled": disabled && focusableWhenDisabled || void 0,
		...rest
	}, render, {
		open: false,
		disabled: !!disabled
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriggerContext.Provider, {
		value: { shortcut },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Connected, {
			primitive: drawer,
			controller,
			fallback: unconnected,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Trigger, { ...props })
		})
	});
}
function DrawerBackdrop(props) {
	const target = usePopupContainer(import_react.useContext(ContainerContext));
	const element = usePart(drawer, "backdrop", {}, props);
	return element && renderPopup(element, target);
}
function DrawerContent({ initialFocus, finalFocus, keepMounted, container, render, ...props }) {
	const handle = useHandle(drawer);
	const target = usePopupContainer(useOwnContainer(container, ContainerContext));
	const partProps = {
		...props,
		render: sheetViewport(handle, render)
	};
	const element = usePart(handle, "content", {
		initialFocus,
		finalFocus,
		keepMounted
	}, partProps);
	return element && renderPopup(element, target);
}
var DrawerHandle = parts.Handle;
var DrawerTitle = parts.Title;
var DrawerDescription = parts.Description;
var DrawerClose = parts.Close;
//#endregion
//#region src/components/liquid-glass/glass-sheet.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-sheet.tsx";
/**
* How it travels: the kit's press spring (omega 16, as UI SDK's `response` 2π / 16), damped so a
* pane as tall as the screen lands about 1% past its place: a few px, inside its own margin.
*/
var PHYSICS = {
	response: 2 * Math.PI / 16,
	dampingRatio: .82
};
/**
* The page behind stays where it is while the pane crosses it. The pane takes its picture of that
* page this many px longer than itself, each way along its travel, and reads from it as it moves,
* instead of picturing the page again on every frame; one that goes further takes one more.
*/
var SLACK = {
	vertical: { y: 256 },
	horizontal: {
		x: 256,
		fixedWidth: true
	}
};
/**
* The pane stands 8 px in from the edges of the screen, on every side it can. From the bottom or the
* top it is as tall as what it holds and 32rem wide at most; from a side, as tall as the screen and
* 24rem wide at most. (Its place and its `translate` are UI SDK's: only margins and a size here.)
*/
var PLACE = {
	vertical: "mx-auto w-[min(32rem,calc(100%-1rem))] max-h-[calc(100dvh-var(--keyboard-inset,0px)-2rem-max(0.5rem,env(safe-area-inset-top)+env(safe-area-inset-bottom)))]",
	horizontal: "my-2 w-[min(24rem,calc(100%-3rem))] max-h-[calc(100dvh-max(0.5rem,env(safe-area-inset-top))-max(0.5rem,env(safe-area-inset-bottom)))]"
};
/** Clear of a notch. A margin of yours stands in its place: these would be written after it. */
var CLEAR = "mt-[max(0.5rem,env(safe-area-inset-top))] mb-[max(0.5rem,env(safe-area-inset-bottom))]";
/** A width or a height of yours keeps to the screen as ours do. */
var MOST = {
	vertical: "max-w-[calc(100%-1rem)]",
	horizontal: "max-w-[calc(100%-3rem)]"
};
var EDGE = {
	bottom: "mb-[max(0.5rem,env(safe-area-inset-bottom))]",
	top: "mt-[max(0.5rem,env(safe-area-inset-top))]",
	left: "ml-2",
	right: "mr-2",
	start: "ms-2",
	end: "me-2"
};
/** Dialog's layout, with room for the grabber on the side the pane is pulled by. (And a form of yours in it lets its GlassSheetBody scroll.) */
var PANE_LAYOUT = "flex flex-col gap-4 rounded-[38px] px-[22px] pt-[23px] pb-3.5 wrap-break-word [&>form]:min-h-0";
/**
* Under reduced motion it fades where it stands, on whatever step that is: UI SDK has it at the edge again
* at once, and it is seen until it is gone. (No `!` on the opacity, or it would not fade.)
*/
var HELD = "motion-reduce:data-[closed]:[translate:var(--glass-sheet-held,none)]! motion-reduce:data-[closed]:opacity-0";
var isVertical = (side) => side === "bottom" || side === "top";
var Sheet = (0, import_react.createContext)({
	side: "bottom",
	steps: false,
	dimmed: true
});
function GlassSheet({ children, side = "bottom", snapPoints, modal = true, driver = "pointer", container, physics, onOpenChange, ...options }) {
	const motion = (0, import_react.useMemo)(() => ({
		...PHYSICS,
		...physics
	}), [physics]);
	const body = usePageBody();
	const steps = (snapPoints?.length ?? 1) > 1;
	const dimmed = modal !== false;
	const sheet = (0, import_react.useMemo)(() => ({
		side,
		steps,
		dimmed
	}), [
		side,
		steps,
		dimmed
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Drawer, {
		side,
		snapPoints,
		modal,
		driver,
		container: container ?? body,
		physics: motion,
		...useGoesAlong({
			onOpenChange: heedless(onOpenChange),
			...options
		}, createDrawerController),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sheet.Provider, {
			value: sheet,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 135,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 134,
		columnNumber: 5
	}, this);
}
/** The button that opens the sheet: a GlassButton, with its props. Outside the sheet, connect it with `controller`. */
function GlassSheetTrigger({ children, asChild = false, className, material, size, icon, iconPosition, tint, pull, ...rest }) {
	if (asChild) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DrawerTrigger, {
		render: onlyChild(children),
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 142,
		columnNumber: 23
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DrawerTrigger, {
		render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			material,
			size,
			icon,
			iconPosition,
			tint,
			pull,
			className
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 144,
			columnNumber: 28
		}, this),
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 144,
		columnNumber: 5
	}, this);
}
/** In the pane while it is open (closed there is none to follow), and its shadow. */
function Moving() {
	const inner = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const host = inner.current?.parentElement;
		if (!host) return;
		const follow = () => {
			const { translate } = host.style;
			if (translate && host.hasAttribute("data-open") && host.style.getPropertyValue("--glass-sheet-held") !== translate) host.style.setProperty("--glass-sheet-held", translate);
			followGlass(host);
		};
		follow();
		const watch = new MutationObserver(follow);
		watch.observe(host, {
			attributes: true,
			attributeFilter: ["style"]
		});
		const around = host.parentElement;
		around?.addEventListener("scroll", follow, { passive: true });
		return () => {
			watch.disconnect();
			around?.removeEventListener("scroll", follow);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: inner,
		"aria-hidden": true,
		className: PANE_SHADOW
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 174,
		columnNumber: 10
	}, this);
}
/**
* The pane, at its edge of the screen, and the dim behind it. It is never a scroll box itself (the
* glass is drawn a little past its edge): what is long goes in a GlassSheetBody.
*/
function GlassSheetContent({ children, className = "", grabber, grabberLabel = "Resize", dim = PANE_GLASS.dim, tint = PANE_GLASS.tint, blur = PANE_GLASS.blur, optics, onFocus, onClickCapture, ...rest }) {
	const { side, steps, dimmed } = (0, import_react.useContext)(Sheet);
	const glass = usePaneGlass(optics);
	const opener = useOpener();
	const axis = isVertical(side) ? "vertical" : "horizontal";
	const grabs = grabber ?? axis === "vertical";
	const bar = "block h-[5px] w-9 rounded-full bg-current/25";
	const at = side === "top" ? "bottom-0" : "top-0";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [dimmed && dim > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DrawerBackdrop, {
		...KEEPS_FOCUS,
		"data-glass-skip": "",
		className: "fixed inset-0 m-0 size-auto border-0 bg-black/(--glass-sheet-dim) p-0",
		style: { "--glass-sheet-dim": `${Math.min(1, dim) * 100}%` }
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 195,
		columnNumber: 9
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DrawerContent, {
		"data-glass-skip": "",
		finalFocus: opener.finalFocus,
		onFocus: (event) => {
			opener.seen(event);
			onFocus?.(event);
		},
		onClickCapture: (event) => {
			heedlessClick(event);
			onClickCapture?.(event);
		},
		render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
			surface: "liquid",
			tint,
			blur,
			slack: SLACK[axis],
			optics: glass,
			className: `group/glass relative ${HELD} ${giveWay(className, `${PLACE[axis]} ${PANE_LAYOUT}`)} ${noWider(className, MOST[axis])} ${axis === "horizontal" && !/(^|\s)!?-?m[tby]-/.test(className) ? CLEAR : ""} ${EDGE[side]} ${grabs ? side === "top" ? "pb-7" : "pt-7" : ""} overflow-visible! text-[15px] outline-none ${className}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 215,
			columnNumber: 11
		}, this),
		...rest,
		children: ({ open }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Moving, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 229,
				columnNumber: 13
			}, this),
			grabs && (steps ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DrawerHandle, {
				"aria-label": grabberLabel,
				className: `absolute left-1/2 ${at} grid h-6 w-16 -translate-x-1/2 cursor-grab place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] active:cursor-grabbing`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: bar
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 236,
					columnNumber: 19
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 232,
				columnNumber: 17
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `absolute left-1/2 ${at} grid h-6 w-16 -translate-x-1/2 place-items-center`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: bar }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 240,
					columnNumber: 19
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 239,
				columnNumber: 17
			}, this)),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AsOpen, {
				open: open || !!rest.keepMounted,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 243,
				columnNumber: 13
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 227,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 203,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 193,
		columnNumber: 5
	}, this);
}
/** Names the sheet (an `h2`): what it is for, in a few words. */
function GlassSheetTitle({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DrawerTitle, {
		className: `text-[17px] leading-[22px] font-semibold text-pretty ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 253,
		columnNumber: 10
	}, this);
}
/** Says what the title cannot (a `p`): short, in whole sentences, and only when it adds something. With more than there is room for, it scrolls. */
function GlassSheetDescription({ className = "", ref, ...rest }) {
	const words = useScrollingWords(ref);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DrawerDescription, {
		ref: words.ref,
		className: `-mt-2.5 text-[15px] leading-5 text-pretty opacity-70 ${words.className} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 261,
		columnNumber: 7
	}, this), words.bar] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 260,
		columnNumber: 5
	}, this);
}
/** What the sheet holds. It takes the room that is left and scrolls in it; at its top, pulling on moves the sheet. */
function GlassSheetBody({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `-mx-[22px] -my-1.5 min-h-0 flex-1 overflow-y-auto overscroll-contain px-[22px] py-1.5 ${NO_BARS} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 271,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 272,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 270,
		columnNumber: 5
	}, this);
}
/** The answers, at the end of the pane: Dialog's footer. Write them in the order of a row: Cancel first, the main action last. */
function GlassSheetFooter({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogFooter, {
		className: `shrink-0 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 279,
		columnNumber: 10
	}, this);
}
/**
* A button that closes the sheet; `onClick` runs as it does. An `action` that returns a Promise keeps the sheet open until it settles.
* With `type="submit"` it submits the form around it instead, and a `<form method="dialog">` closes the sheet once it is valid.
*/
function GlassSheetClose({ variant = "quiet", className = "", type, action, ...rest }) {
	if (type === "submit") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogClose, {
		type: "submit",
		variant,
		className,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 287,
		columnNumber: 33
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DrawerClose, {
		"data-glass-pick": "",
		action,
		className: `${giveWay(className, paneButton(variant))} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 289,
		columnNumber: 10
	}, this);
}
//#endregion
export { GlassSheetDescription as a, GlassSheetTrigger as c, GlassSheetContent as i, DrawerClose as l, GlassSheetBody as n, GlassSheetFooter as o, GlassSheetClose as r, GlassSheetTitle as s, GlassSheet as t };
