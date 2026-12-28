import { a as __toESM, n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
import { O as onProps, R as isDismissal, _ as renderElement, d as useNearest, f as usePart, m as require_jsx_runtime, n as createParts, nt as warn, p as usePrimitive, t as HandleScope, u as useHandle, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { r as openAttrs } from "./attrs-0kpTBztJ.js";
import { t as changeSource } from "./input-source-DasRPhVJ.js";
import { n as log } from "./change-DaOVyaQy.js";
import { t as isBrowser } from "./env-BNJVh5id.js";
import { c as initialApple, n as ariaKeyshortcuts, t as activeElement } from "./platform-CvsGJywT.js";
import { n as ownsEvent, r as registerPopupElement } from "./popup-elements-DW4kuBu6.js";
import { d as measureScrollerEarly, s as popupContentAttrs, t as createPopupController } from "./popup-DhXuE45d.js";
import { r as isTabbable } from "./tabbable-CcuqwzWl.js";
import { i as settleFlag } from "./bound-keys-ymtEjDSv.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { i as runAction, t as announcePending } from "./action-B_LDj0Sq.js";
import { p as createPopup } from "./popup-payload-Ctb2aSzI.js";
import { i as dialogPreset, t as alertDialogPreset } from "./popup-presets-0_HLoJfR.js";
import { i as shortcutSlot, n as bindPartShortcut, r as shortcutOf, t as adoptPlatform } from "./shortcut-slot-C2ETXBnG.js";
import { n as trackKeyboard, t as measureViewportEarly } from "./keyboard-Dp7gn0PV.js";
import { c as popupTrigger, l as popupViewport, o as popupDescription, s as popupTitle, t as bindPopupContent } from "./popup-slots-cNcLSQPW.js";
import { t as useControllerEntry } from "./controller-target-D3hAtaFL.js";
import { c as usePopupContainer, i as renderPopup, o as sheetViewport, s as useOwnContainer, t as Connected } from "./popup-2_P_2ocO.js";
import { t as modalAttribute } from "./modal-attribute-BNGAc5cC.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/dialog/dialog-api.js
var dialogLayers = /* @__PURE__ */ new WeakMap();
var ownContent = [
	"[data-slot=\"dialog-content\"]",
	"[data-slot=\"alert-dialog-content\"]",
	"[data-slot=\"drawer-content\"]"
].join(",");
var closesWhilePending = [
	"imperative",
	"action",
	"parent-close"
];
function dialogRefusal(reason, policy) {
	const dismissal = isDismissal(reason);
	if (!(policy.pending && !closesWhilePending.includes(reason) || dismissal && (!policy.dismissible || reason === "outside-press" && !policy.outsidePress))) return;
	return dismissal && !(reason === "outside-press" && policy.beside) ? "attempt" : "silent";
}
function resolveElements(list) {
	if (!list || !isBrowser) return [];
	if (typeof list === "function") return list();
	return list.flatMap((item) => typeof item === "string" ? Array.from(document.querySelectorAll(item)) : [item]);
}
function dialogApiBody(context, alert, extra = {}) {
	const { store, element } = context;
	const options = context.options;
	announcePending(context, () => store.get().pending !== null);
	const modal = () => store.get().modal;
	let session = 0;
	const closesOnOutsidePress = () => !alert && (options().closeOnOutsidePress ?? modal() !== false);
	let parent;
	const children = /* @__PURE__ */ new Set();
	function restack() {
		const stack = children.size ? Math.max(...[...children].map((child) => child.stack() + 1)) : 0;
		if (stack === store.get().stack) return;
		store.set({ stack });
		parent?.add(nesting);
	}
	const nesting = {
		close: (reason) => control.hide({ reason }),
		stack: () => store.get().stack,
		add(child) {
			children.add(child);
			restack();
		},
		remove(child) {
			children.delete(child);
			restack();
		}
	};
	const popup = createPopup(context, {
		preset: extra.preset ?? alertDialogPreset,
		role: alert ? "alertdialog" : "dialog",
		rules: (core) => ({
			persistent: () => resolveElements(options().persistentElements),
			onEscape(event) {
				if (modal() === false && !core.popup.element()?.contains(activeElement())) return;
				core.control.hide({
					reason: "escape-key",
					event
				});
			},
			onShow(layer) {
				dialogLayers.set(layer, nesting);
				parent = void 0;
				for (let up = layer.parent; up && !parent; up = up.parent) parent = dialogLayers.get(up);
				parent?.add(nesting);
				store.set({ nested: !!parent });
				const cleanup = extra.onShow?.(layer);
				return () => {
					cleanup?.();
					dialogLayers.delete(layer);
				};
			},
			onOpenChange(open) {
				extra.onOpenChange?.(open);
				if (open) {
					if (isBrowser) {
						const doc = core.triggerElement()?.ownerDocument ?? document;
						if (modal() === true) measureScrollerEarly(doc);
						measureViewportEarly(doc.defaultView);
					}
					return;
				}
				session++;
				store.set({ pending: null });
				for (const child of [...children]) child.close("parent-close");
				parent?.remove(nesting);
				parent = void 0;
			},
			open(_, open) {
				store.set({ errors: {} });
				open();
			},
			refusal: (reason) => dialogRefusal(reason, {
				dismissible: options().dismissible !== false,
				outsidePress: closesOnOutsidePress(),
				pending: store.get().pending !== null,
				beside: modal() !== true && !alert
			}),
			refused: (reason) => extra.onRefuse?.(reason),
			dismiss(reason, details) {
				if (!extra.intercept?.(reason, details.event)) core.control.hide({
					reason,
					...details
				});
			},
			preferredFocus() {
				const auto = core.popup.element()?.querySelector("[autofocus], [data-autofocus]");
				if (auto && isTabbable(auto)) return auto;
				if (alert) return elements(context, "close").find(({ el }) => isTabbable(el))?.el;
			},
			bind: extra.bind
		})
	});
	const { control } = popup.internal;
	function closePress(key, props, event) {
		if (!store.get().open || store.get().pending !== null) return;
		const action = props.action;
		if (!action) return control.hide({
			reason: "close-press",
			event,
			returnValue: props.value
		});
		const { [key]: _, ...errors } = store.get().errors;
		store.set({ errors });
		const source = changeSource("action", event);
		let waited = false;
		const started = session;
		runAction((details) => action(event, details), source, {
			pending(pending) {
				if (started !== session) return;
				waited = true;
				store.set({ pending: pending ? key : null });
				log(context, "pending", pending, {
					reason: "action",
					source
				});
			},
			done() {
				if (started !== session) return;
				control.hide({
					reason: "action",
					event: waited ? void 0 : event,
					returnValue: props.value
				});
			},
			failed: (error) => {
				if (started !== session) return;
				store.set({ errors: {
					...store.get().errors,
					[key]: error
				} });
				log(context, "error", error, {
					reason: "action",
					source
				});
			}
		});
	}
	function shortcutPress(key, event) {
		const props = context.props("trigger", key) ?? {};
		if (props.disabled) return;
		if (store.get().open) return control.hide({
			reason: "shortcut",
			event
		});
		control.show({
			event,
			by: "keyboard",
			reason: "shortcut",
			trigger: key,
			payload: props.payload
		});
	}
	return {
		...popup,
		internal: Object.assign(popup.internal, {
			options,
			show: control.show,
			hide: control.hide,
			takeOver: control.takeOver,
			alert,
			initialFocus: () => {
				const { press, popup: layer, contentProps, rules } = popup.internal;
				return press.initialFocus(layer.element(), contentProps().initialFocus, rules?.preferredFocus);
			},
			closePress,
			shortcutPress,
			shortcutOf: (el) => shortcutOf(context, "trigger", el, { beside: true }),
			backdropElement: () => element("backdrop")
		})
	};
}
var dialogApi = dialogApiBody;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/dialog/dialog-parts.js
function dialogSlots(slot, { name }) {
	const trigger = popupTrigger(slot);
	return {
		trigger: slot({
			props: {
				id: "id",
				disabled: "boolean",
				focusableWhenDisabled: "boolean",
				payload: "value",
				shortcut: "string"
			},
			state: trigger.state,
			attrs: (state, part) => ({
				...trigger.attrs(state, part),
				...state.modal === true && { "aria-expanded": void 0 },
				"aria-keyshortcuts": part.props.shortcut ? ariaKeyshortcuts(part.props.shortcut, state.apple) : void 0
			}),
			on: trigger.on,
			press: trigger.press,
			bind(el, part) {
				const { key, store, api } = part;
				const unbind = trigger.bind(el, part);
				adoptPlatform(store);
				const offShortcut = bindPartShortcut(() => part.props.shortcut, (event) => api.internal.shortcutPress(key, event), { layer: el }, (listener) => onProps(part, listener));
				return () => {
					offShortcut();
					unbind?.();
				};
			}
		}),
		backdrop: slot({
			state: (state) => ({
				open: state.open,
				nested: state.nested,
				nestedOpen: state.stack > 0
			}),
			present: (state, { api }) => state.mounted || !!api.internal.contentProps().keepMounted,
			role: "presentation",
			attrs: (state) => ({
				hidden: state.mounted ? void 0 : "",
				...openAttrs(state.open),
				"data-nested": state.nested ? "" : void 0,
				"data-nested-open": state.stack > 0 ? "" : void 0
			}),
			bind(el, { api }) {
				api.internal.preset.resetStyles?.bind(el);
				return api.internal.popup.backdrop(el);
			}
		}),
		content: slot({
			props: {
				container: "value",
				initialFocus: "string",
				finalFocus: "string",
				keepMounted: "boolean",
				inline: "boolean"
			},
			connect: registerPopupElement,
			role: (state, { api }) => api.internal.role,
			roles: ["dialog", "alertdialog"],
			state: (state) => ({
				open: state.open,
				modal: state.modal,
				nested: state.nested,
				nestedOpen: state.stack > 0,
				stack: state.stack,
				payload: state.payload,
				pending: state.pending !== null,
				presentation: state.presentation
			}),
			present: (state, { props }) => state.mounted || !!props.keepMounted,
			attrs: (state, { id, api }) => ({
				...popupContentAttrs(state, id),
				...api.internal.triggerName?.contentAttrs(state, id),
				"aria-describedby": state.described ? `${id}-description` : void 0,
				"data-nested": state.nested ? "" : void 0,
				"data-nested-open": state.stack > 0 ? "" : void 0,
				"data-presentation": api.internal.presentation && state.presentation
			}),
			on: { keydown(event, { api, el }) {
				if (ownsEvent(el, event, ownContent)) api.internal.popup.keydown(event);
			} },
			bind(el, { api, store, id, key }) {
				const stack = () => el.style.setProperty("--dialog-stack", String(store.get().stack));
				stack();
				const offStack = store.subscribe(stack);
				if (el.parentElement?.closest("form")) warn("The content renders inside a form, which nests forms. Pass `container` to render it elsewhere.", {
					component: name,
					id
				});
				const unbind = bindPopupContent(el, api.internal, key);
				settleFlag(store, "titled");
				const offKeyboard = store.get().presentation === "sheet" ? void 0 : trackKeyboard(el);
				return () => {
					offStack();
					offKeyboard?.();
					unbind();
					el.style.removeProperty("--dialog-stack");
				};
			}
		}),
		title: popupTitle(slot),
		description: popupDescription(slot),
		close: slot({
			props: {
				id: "id",
				value: "string",
				action: "action"
			},
			state: (state, { key }) => ({
				pending: state.pending === key,
				error: state.errors[key]
			}),
			attrs: (state, { key }) => ({
				type: "button",
				"data-pending": state.pending === key ? "" : void 0,
				"aria-busy": state.pending === key ? "true" : void 0,
				"aria-disabled": state.pending === key ? "true" : void 0
			}),
			press: ({ api, key, props }, event) => api.internal.closePress(key, props, event)
		}),
		shortcut: shortcutSlot(slot, (_state, api, el) => el && api.internal.shortcutOf(el))
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/dialog/dialog-primitive.js
function defineDialog(name, alert, options, extension) {
	return definePrimitive({
		name,
		options: {
			container: "value",
			open: "boolean",
			defaultOpen: "boolean",
			onOpenChangeComplete: "callback",
			dismissible: "boolean",
			onDismissAttempt: "callback",
			persistentElements: "list",
			pendingAnnouncement: "string",
			...options
		},
		state: (options2) => ({
			open: options2.defaultOpen ?? false,
			mounted: options2.open ?? options2.defaultOpen ?? false,
			titled: null,
			described: false,
			trigger: null,
			payload: void 0,
			modal: true,
			nested: false,
			stack: 0,
			pending: null,
			errors: {},
			apple: initialApple(),
			presentation: "dialog"
		}),
		sync: (options2) => ({
			...options2.open !== void 0 && { open: options2.open },
			modal: alert ? true : options2.modal ?? true
		}),
		api: (context) => dialogApi(context, alert, extension?.rules(context.store, context.options)),
		slots: (slot) => ({
			...dialogSlots(slot, { name }),
			...extension?.slots(slot)
		}),
		agent: { actions: ["setOpen"] }
	});
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/dialog/dialog.js
function createDialogController() {
	return createPopupController();
}
var dialog = /* @__PURE__ */ defineDialog("dialog", false, {
	onOpenChange: "callback",
	onPayloadChange: "callback",
	modal: modalAttribute,
	closeOnOutsidePress: "boolean",
	presentation: "string",
	controller: "value"
}, {
	rules() {
		let sheet;
		return {
			preset: dialogPreset,
			bind: () => ({ onSheet: (next) => sheet = next }),
			onRefuse: () => sheet?.nudge()
		};
	},
	slots: (slot) => ({ viewport: popupViewport(slot) })
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/dialog-parts.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TriggerContext = import_react.createContext(null);
var text = (state) => state.text;
function dialogParts(primitive, name, viewport) {
	const parts = createParts(primitive, {
		title: "h2",
		description: "p",
		close: "button",
		trigger: "button"
	});
	const ContainerContext = import_react.createContext(void 0);
	function Root({ children, container, ...options }) {
		const handle = usePrimitive(primitive, options);
		useControllerEntry(options.controller, handle);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandleScope, {
			handle,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContainerContext.Provider, {
				value: container,
				children
			})
		});
	}
	function Trigger({ controller, ...props }) {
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
				primitive,
				controller,
				fallback: unconnected,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Trigger, { ...props })
			})
		});
	}
	function Backdrop(props) {
		const target = usePopupContainer(import_react.useContext(ContainerContext));
		const element = usePart(primitive, "backdrop", {}, props);
		return element && renderPopup(element, target);
	}
	function Content({ initialFocus, finalFocus, keepMounted, inline, container, render, ...props }) {
		const handle = useHandle(primitive);
		const target = usePopupContainer(useOwnContainer(container, ContainerContext));
		const partProps = {
			...props,
			render: viewport ? viewport(handle, render) : render
		};
		const element = usePart(handle, "content", {
			initialFocus,
			finalFocus,
			keepMounted,
			inline
		}, partProps);
		return element && (inline ? element : renderPopup(element, target));
	}
	function Shortcut(props) {
		const trigger = import_react.useContext(TriggerContext);
		if (useNearest(primitive)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShortcutPart, {
			inherited: trigger?.shortcut,
			...props
		});
		if (trigger) return null;
		throw new Error(`${name} parts must be used inside <${name}>.`);
	}
	function ShortcutPart({ inherited, shortcut, children = text, ...props }) {
		return usePart(primitive, "shortcut", { shortcut: shortcut ?? inherited }, {
			...props,
			children
		}, "span");
	}
	return {
		Root,
		Trigger,
		Backdrop,
		Content,
		Title: parts.Title,
		Description: parts.Description,
		Close: parts.Close,
		Shortcut
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/dialog.js
var parts = dialogParts(dialog, "Dialog", sheetViewport);
var Dialog = parts.Root;
function DialogTrigger(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Trigger, { ...props });
}
var DialogBackdrop = parts.Backdrop;
var DialogContent = parts.Content;
var DialogTitle = parts.Title;
var DialogDescription = parts.Description;
var DialogClose = parts.Close;
parts.Shortcut;
//#endregion
//#region src/components/liquid-glass/glass-gutter.ts
/** On `<html>` while the room is its padding: the side the bar was on. */
var MARK = "data-glass-gutter";
/** (`style` is asked too: UI SDK writes the bar's width there and takes it away as it lets go of the page, and in that moment the room is the bar's again.) */
var HELD = `html[${MARK}][style*='--scrollbar-width']`;
var CSS_TEXT = `${HELD} [data-glass-held=right]{right:var(--glass-hold)!important}${HELD} [data-glass-held=left]{left:var(--glass-hold)!important}${HELD} :is([data-glass-held=share],[data-glass-held=wide]){margin-left:var(--glass-hold)!important}${HELD} [data-glass-held=wide]{width:var(--glass-hold-width)!important}${HELD}{scrollbar-gutter:auto!important}${HELD}[${MARK}=right]{padding-right:var(--glass-gutter)!important}${HELD}[${MARK}=left]{padding-left:var(--glass-gutter)!important}`;
var boxOf = (el) => el.getBoundingClientRect();
var near = (a, b) => Math.abs(a - b) < .1;
/** What stands in the window and not in the page. (Not the dialog and its dim: they are to fill it.) */
function pinned() {
	const all = [];
	const still = getComputedStyle(document.body).position === "static";
	for (const el of document.body.querySelectorAll("*")) {
		const { position } = getComputedStyle(el);
		if (position !== "fixed" && !(position === "absolute" && still && el.offsetParent === document.body)) continue;
		if (el.dataset.slot?.endsWith("-backdrop") || el.closest("[aria-modal=true]") || el.querySelector("[aria-modal=true]")) continue;
		const { left, width } = boxOf(el);
		if (width) all.push({
			el,
			left,
			width
		});
	}
	return all;
}
/** Changes an element with none of its own transitions. */
function quietly(el, change) {
	const { transition } = el.style;
	el.style.transition = "none";
	change();
	el.offsetWidth;
	el.style.transition = transition;
}
/**
* Holds each where it was, by the first of two ways that does it, and gives back what lets go of them. (By a rule and
* not by the element's own `style`, where a place written with `inset-inline-end` would not come back as it was.)
*/
function hold(boxes, side, gutter) {
	const held = [];
	const stands = ({ el, left, width }) => near(boxOf(el).left, left) && near(boxOf(el).width, width);
	const free = (el) => {
		delete el.dataset.glassHeld;
		for (const name of ["--glass-hold", "--glass-hold-width"]) el.style.removeProperty(name);
	};
	for (const box of boxes) {
		if (stands(box)) continue;
		const { el } = box;
		const now = boxOf(el);
		const style = getComputedStyle(el);
		const px = (value) => parseFloat(value) || 0;
		const ways = [[
			side,
			px(style[side]) + gutter,
			0
		], [
			near(now.width, box.width) ? "share" : "wide",
			px(style.marginLeft) + box.left - now.left,
			px(style.width) + box.width - now.width
		]];
		quietly(el, () => {
			for (const [way, at, width] of ways) {
				el.dataset.glassHeld = way;
				el.style.setProperty("--glass-hold", `${at}px`);
				el.style.setProperty("--glass-hold-width", `${width}px`);
				if (stands(box)) return void held.push(el);
			}
			free(el);
		});
	}
	return () => held.forEach((el) => quietly(el, () => free(el)));
}
var users = 0;
var stop = null;
function watch() {
	const root = document.documentElement;
	let letGo = null;
	const look = () => {
		const locked = root.style.getPropertyValue("scrollbar-gutter") === "stable" && root.style.getPropertyValue("--scrollbar-width") !== "";
		if (locked === !!letGo) return;
		if (!locked) {
			letGo?.();
			letGo = null;
			return;
		}
		if (!document.getElementById("glass-gutter")) {
			const css = document.createElement("style");
			css.id = "glass-gutter";
			css.textContent = CSS_TEXT;
			document.head.append(css);
		}
		const gutter = parseFloat(root.style.getPropertyValue("--scrollbar-width"));
		const side = boxOf(root).left + scrollX > gutter / 2 ? "left" : "right";
		const { width } = boxOf(root);
		root.style.setProperty("--glass-gutter", `${gutter + (parseFloat(getComputedStyle(root)[side === "left" ? "paddingLeft" : "paddingRight"]) || 0)}px`);
		root.setAttribute(MARK, side);
		let undo = () => {};
		letGo = () => {
			undo();
			root.removeAttribute(MARK);
			root.style.removeProperty("--glass-gutter");
		};
		if (boxOf(root).width - width < gutter - 1) return letGo();
		root.removeAttribute(MARK);
		const boxes = pinned();
		root.setAttribute(MARK, side);
		undo = hold(boxes, side, gutter);
	};
	const style = new MutationObserver(look);
	style.observe(root, {
		attributes: true,
		attributeFilter: ["style"]
	});
	look();
	return () => {
		style.disconnect();
		letGo?.();
	};
}
/** The page under a dialog is dimmed to the last px, and nothing on it moves. */
function useFullWindow() {
	(0, import_react.useLayoutEffect)(() => {
		if (!users++) stop = watch();
		return () => {
			if (--users) return;
			stop?.();
			stop = null;
		};
	}, []);
}
//#endregion
export { DialogContent as a, DialogTrigger as c, defineDialog as d, dialogSlots as f, DialogClose as i, dialogParts as l, ownContent as m, Dialog as n, DialogDescription as o, dialogApi as p, DialogBackdrop as r, DialogTitle as s, useFullWindow as t, createDialogController as u };
