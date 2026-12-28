import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { _ as renderElement, d as useNearest, f as usePart, m as require_jsx_runtime, n as createParts, nt as warn, p as usePrimitive, t as HandleScope, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { d as trackInput } from "./input-source-DasRPhVJ.js";
import { c as initialApple, n as ariaKeyshortcuts } from "./platform-CvsGJywT.js";
import { a as textOf } from "./typeahead-Beddo79X.js";
import { o as openerOf, s as popupContentAttrs, t as createPopupController } from "./popup-DhXuE45d.js";
import { m as popupState, p as createPopup } from "./popup-payload-Ctb2aSzI.js";
import { t as announce } from "./announce-DlDFDh80.js";
import { n as nameFrom, t as checkName } from "./name-check-24rybc2I.js";
import { i as shortcutSlot, t as adoptPlatform } from "./shortcut-slot-C2ETXBnG.js";
import { N as POP, Pt as useGoesAlong, bt as ownWidth, et as giveWay, gt as onlyChild, ht as noWider, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { a as popupContent, c as popupTrigger, n as bindTrigger, r as popupArrow } from "./popup-slots-cNcLSQPW.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { n as tooltipPreset } from "./popup-hover-presets-BrXEWyCr.js";
import { t as useControllerEntry } from "./controller-target-D3hAtaFL.js";
import { c as usePopupContainer, i as renderPopup, s as useOwnContainer, t as Connected } from "./popup-2_P_2ocO.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/tooltip/tooltip.js
function createTooltipController() {
	return createPopupController();
}
var labels = (state) => (state.type ?? (state.unnamed ? "label" : "description")) === "label";
function hasOwnName(el, contentId) {
	const labelledby = el.getAttribute("aria-labelledby");
	return !!el.getAttribute("aria-label")?.trim() || !!labelledby && labelledby !== contentId || !!el.getAttribute("title")?.trim() || !!textOf(el).trim() || !!el.querySelector("img[alt]:not([alt=''])");
}
var spokenText = (content) => textOf(content).replace(/\s+/g, " ").trim();
function labelContent(el) {
	let written = null;
	const write = () => {
		const current = el.getAttribute("aria-label");
		if (current !== null && current !== written) return;
		const spoken = spokenText(el);
		const label = spoken === (el.textContent ?? "").replace(/\s+/g, " ").trim() ? null : spoken;
		if (label === written) return;
		written = label;
		if (label === null) el.removeAttribute("aria-label");
		else el.setAttribute("aria-label", label);
	};
	write();
	const observer = new MutationObserver(write);
	observer.observe(el, {
		subtree: true,
		childList: true,
		characterData: true,
		attributeFilter: ["aria-hidden", "hidden"]
	});
	return () => {
		observer.disconnect();
		if (written !== null && el.getAttribute("aria-label") === written) el.removeAttribute("aria-label");
	};
}
var asleepToo = (slot) => ({
	...slot,
	asleep: slot.bind,
	bind: void 0
});
function tooltipApiBody(context) {
	const { store, options } = context;
	const popup = createPopup(context, { preset: tooltipPreset });
	const { control, hover, group } = popup.internal;
	let pressed = false;
	let announcing = false;
	let wasOpen = store.get().open;
	store.subscribe(() => {
		const { open } = store.get();
		if (open === wasOpen) return;
		wasOpen = open;
		if (open) store.set({ instant: !!group?.instant() });
		if (open && announcing) queueMicrotask(() => {
			const content = popup.internal.popup.element();
			if (content) announce(textOf(content).trim(), { doc: content.ownerDocument });
		});
		announcing = false;
	});
	function press(key, payload, event) {
		const by = openerOf(event);
		if (options().toggleable) {
			if (store.get().open && popup.internal.popup.opener() !== "hover") return control.hide({
				reason: "trigger-press",
				event
			});
			if (options().disabled) return;
			announcing = !store.get().open;
			control.show({
				event,
				by,
				reason: "trigger-press",
				trigger: key,
				payload
			});
			return;
		}
		if (options().closeOnPress === false) return;
		hover?.clear();
		pressed = !!event && by !== "keyboard";
		control.hide({
			reason: "trigger-press",
			event
		});
	}
	return {
		...popup,
		internal: Object.assign(popup.internal, {
			tooltipPress: press,
			enter(event, key, payload) {
				if (!pressed) hover?.enter(event, key, payload);
			},
			leave(event) {
				pressed = false;
				hover?.leave(event);
			}
		})
	};
}
var tooltip = /* @__PURE__ */ definePrimitive({
	name: "tooltip",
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
		toggleable: "boolean",
		closeOnPress: "boolean",
		type: "string",
		shortcut: "string",
		controller: "value"
	},
	state: (options) => ({
		...popupState(options),
		instant: false,
		unnamed: false,
		type: options.type,
		shortcut: options.shortcut,
		apple: initialApple()
	}),
	asleep: (options) => options.open === void 0 && !options.defaultOpen && !options.controller,
	sync: (options) => ({
		...options.open !== void 0 && { open: options.open },
		type: options.type,
		shortcut: options.shortcut
	}),
	api: tooltipApiBody,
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
				state: (state, { key }) => ({ open: state.open && (state.trigger === null || state.trigger === key) }),
				attrs: (state, { id, key }) => {
					const active = state.trigger === null || state.trigger === key;
					const label = labels(state);
					return {
						type: "button",
						"aria-labelledby": label ? `${id}-content` : void 0,
						"aria-describedby": !label && active ? `${id}-content` : void 0,
						"aria-keyshortcuts": state.shortcut ? ariaKeyshortcuts(state.shortcut, state.apple) : void 0
					};
				},
				on: {
					...trigger.on,
					pointerenter: (event, { api, key, props }) => api.internal.enter(event, key, props.payload),
					pointerleave: (event, { api }) => api.internal.leave(event)
				},
				press: ({ api, key, props }, event) => api.internal.tooltipPress(key, props.payload, event),
				bind: void 0,
				asleep(el, { key, store, id }) {
					checkName(el, "The trigger", {
						component: "tooltip",
						id
					});
					const unbind = bindTrigger(store, key);
					adoptPlatform(store);
					trackInput();
					queueMicrotask(() => {
						if (store.get().trigger === key) store.set({ unnamed: !hasOwnName(el, `${id}-content`) });
					});
					const unname = nameFrom(el, () => labels(store.get()));
					if (el.matches(":disabled")) warn("The trigger is a disabled button, which keyboard users can't reach, so they never see its tooltip. Use aria-disabled and ignore its presses instead, as the Tooltip docs show under Disabled buttons.", {
						component: "tooltip",
						id
					});
					return () => {
						unname?.();
						unbind();
					};
				}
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
					anchor: "string"
				},
				state: (state) => ({
					open: state.open,
					instant: state.instant,
					payload: state.payload
				}),
				role: "tooltip",
				present: () => true,
				attrs: (state, { id }) => ({
					...popupContentAttrs(state, id),
					tabindex: void 0,
					"data-instant": state.instant ? "" : void 0
				}),
				asleep: (el) => labelContent(el),
				bind(el, part) {
					part.api.internal.group?.join();
					return content.bind(el, part);
				}
			}),
			arrow: popupArrow(slot),
			shortcut: asleepToo(shortcutSlot(slot, (state) => state.shortcut))
		};
	},
	agent: { actions: ["setOpen"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/tooltip.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(tooltip, {
	trigger: "button",
	arrow: "div"
});
var ContainerContext = import_react.createContext(void 0);
var InTriggerContext = import_react.createContext(false);
function Tooltip({ children, container, ...options }) {
	const handle = usePrimitive(tooltip, options);
	useControllerEntry(options.controller, handle);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandleScope, {
		handle,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContainerContext.Provider, {
			value: container,
			children
		})
	});
}
function TooltipTrigger({ controller, ...props }) {
	const { payload: _, render, ...rest } = props;
	const unconnected = () => renderElement("button", {
		type: "button",
		...rest
	}, render, { open: false });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InTriggerContext.Provider, {
		value: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Connected, {
			primitive: tooltip,
			controller,
			fallback: unconnected,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Trigger, { ...props })
		})
	});
}
function TooltipContent({ side, align, sideOffset, alignOffset, collisionPadding, arrowPadding, anchor, container, ...props }) {
	const target = usePopupContainer(useOwnContainer(container, ContainerContext));
	const element = usePart(tooltip, "content", {
		side,
		align,
		sideOffset,
		alignOffset,
		collisionPadding,
		arrowPadding,
		anchor
	}, props);
	return element && renderPopup(element, target);
}
parts.Arrow;
var text = (state) => state.text;
function TooltipShortcut(props) {
	const inTrigger = import_react.useContext(InTriggerContext);
	if (useNearest(tooltip)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShortcutPart, { ...props });
	if (inTrigger) return null;
	throw new Error("Tooltip parts must be used inside <Tooltip>.");
}
function ShortcutPart({ shortcut, children = text, ...props }) {
	return usePart(tooltip, "shortcut", { shortcut }, {
		...props,
		children
	}, "span");
}
//#endregion
//#region src/components/liquid-glass/glass-tooltip.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-tooltip.tsx";
function GlassTooltip(props) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tooltip, { ...useGoesAlong(props, createTooltipController) }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 50,
		columnNumber: 10
	}, this);
}
/** The control the words are about: a GlassButton, with its props. */
function GlassTooltipTrigger({ children, asChild = false, className, material, size, icon, iconPosition, tint, pull, ...rest }) {
	if (asChild) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
		render: onlyChild(children),
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 55,
		columnNumber: 23
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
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
			lineNumber: 57,
			columnNumber: 29
		}, this),
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 57,
		columnNumber: 5
	}, this);
}
/** The words, over the control unless `side` says otherwise (it flips when there is no room); 16rem wide at most. */
function GlassTooltipContent({ children, className = "", sideOffset = 10, collisionPadding = 8, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipContent, {
		"data-glass-skip": "",
		sideOffset,
		collisionPadding,
		render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
			...SURFACE_CARD,
			className: `group/glass ${giveWay(className, "w-max px-3 py-1.5")} ${noWider(className, ownWidth(className) ? "max-w-[calc(100vw-1rem)]" : "max-w-[min(16rem,calc(100vw-1rem))]")} ${ownHeight(className) ? "max-h-(--available-height)" : ""} ${/(^|\s)!?rounded-/.test(className) ? "" : "rounded-[16px]"} text-[13px] leading-5 font-medium text-pretty wrap-anywhere overflow-visible! outline-none ${POP} ${className}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 72,
			columnNumber: 9
		}, this),
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 66,
		columnNumber: 5
	}, this);
}
/**
* One tooltip for a whole list, where every trigger brings its words as its `payload` (a row's name, a date): it stands
* beside the list, and its pane is in the page once one of them was reached.
*/
function GlassTooltipShared({ controller }) {
	const [words, setWords] = (0, import_react.useState)();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltip, {
		controller,
		type: "description",
		onPayloadChange: setWords,
		children: words ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipContent, { children: words }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 92,
			columnNumber: 16
		}, this) : null
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 91,
		columnNumber: 5
	}, this);
}
/** The keys that do the same (the tooltip's `shortcut`), written as the visitor's own keyboard has them. */
function GlassTooltipShortcut({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipShortcut, {
		className: `ms-1.5 opacity-50 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 99,
		columnNumber: 10
	}, this);
}
//#endregion
export { GlassTooltipTrigger as a, GlassTooltipShortcut as i, GlassTooltipContent as n, TooltipTrigger as o, GlassTooltipShared as r, createTooltipController as s, GlassTooltip as t };
