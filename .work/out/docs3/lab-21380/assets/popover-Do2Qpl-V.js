import { a as __toESM, n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
import { O as onProps, _ as renderElement, f as usePart, m as require_jsx_runtime, n as createParts, p as usePrimitive, t as HandleScope, u as useHandle, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { c as initialApple, n as ariaKeyshortcuts } from "./platform-CvsGJywT.js";
import { t as createPopupController } from "./popup-DhXuE45d.js";
import { m as popupState, p as createPopup } from "./popup-payload-Ctb2aSzI.js";
import { s as popoverPreset } from "./popup-presets-0_HLoJfR.js";
import { i as shortcutSlot, n as bindPartShortcut, r as shortcutOf, t as adoptPlatform } from "./shortcut-slot-C2ETXBnG.js";
import { a as popupContent, c as popupTrigger, i as popupClose, l as popupViewport, o as popupDescription, r as popupArrow, s as popupTitle } from "./popup-slots-cNcLSQPW.js";
import { t as useControllerEntry } from "./controller-target-D3hAtaFL.js";
import { c as usePopupContainer, i as renderPopup, o as sheetViewport, s as useOwnContainer, t as Connected } from "./popup-2_P_2ocO.js";
import { t as modalAttribute } from "./modal-attribute-BNGAc5cC.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/popover/popover.js
function createPopoverController() {
	return createPopupController();
}
function popoverApiBody(context) {
	const popup = createPopup(context, { preset: popoverPreset });
	return {
		...popup,
		internal: Object.assign(popup.internal, { shortcutOf: (el) => shortcutOf(context, "trigger", el, { beside: true }) })
	};
}
var popover = /* @__PURE__ */ definePrimitive({
	name: "popover",
	options: {
		container: "value",
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		onPayloadChange: "callback",
		modal: modalAttribute,
		openOnHover: "boolean",
		delay: "number",
		closeDelay: "number",
		presentation: "string",
		controller: "value",
		dismissible: "boolean",
		onDismissAttempt: "callback"
	},
	state: (options) => ({
		...popupState(options),
		apple: initialApple()
	}),
	sync: (options) => options.open === void 0 ? {} : { open: options.open },
	api: popoverApiBody,
	slots: (slot) => {
		const trigger = popupTrigger(slot);
		const content = popupContent(slot);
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
					"aria-keyshortcuts": part.props.shortcut ? ariaKeyshortcuts(part.props.shortcut, state.apple) : void 0
				}),
				on: trigger.on,
				press: trigger.press,
				bind(el, part) {
					const { api, key } = part;
					const unbind = trigger.bind(el, part);
					adoptPlatform(part.store);
					const offShortcut = bindPartShortcut(() => part.props.shortcut, (event) => {
						if (part.props.disabled) return;
						if (api.isOpen()) api.internal.control.hide({
							reason: "shortcut",
							event
						});
						else api.internal.control.show({
							event,
							by: "keyboard",
							reason: "shortcut",
							trigger: key,
							payload: part.props.payload
						});
					}, { layer: el }, (listener) => onProps(part, listener));
					return () => {
						offShortcut();
						unbind?.();
					};
				}
			}),
			content: slot({
				...content,
				props: {
					...content.props,
					inline: "boolean"
				},
				state: (state) => ({
					open: state.open,
					modal: state.modal,
					presentation: state.presentation,
					payload: state.payload
				})
			}),
			viewport: popupViewport(slot),
			title: popupTitle(slot),
			description: popupDescription(slot),
			close: popupClose(slot),
			arrow: popupArrow(slot),
			shortcut: shortcutSlot(slot, (_state, api, el) => el && api.internal.shortcutOf(el))
		};
	},
	agent: { actions: ["setOpen"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/popover.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(popover, {
	trigger: "button",
	title: "h2",
	description: "p",
	close: "button",
	arrow: "div"
});
var ContainerContext = import_react.createContext(void 0);
var TriggerContext = import_react.createContext(null);
function Popover({ children, container, ...options }) {
	const handle = usePrimitive(popover, options);
	useControllerEntry(options.controller, handle);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandleScope, {
		handle,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContainerContext.Provider, {
			value: container,
			children
		})
	});
}
function PopoverTrigger({ controller, ...props }) {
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
			primitive: popover,
			controller,
			fallback: unconnected,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Trigger, { ...props })
		})
	});
}
function PopoverContent({ side, align, sideOffset, alignOffset, collisionPadding, arrowPadding, anchor, initialFocus, finalFocus, keepMounted, inline, container, render, ...props }) {
	const target = usePopupContainer(useOwnContainer(container, ContainerContext));
	const content = {
		side,
		align,
		sideOffset,
		alignOffset,
		collisionPadding,
		arrowPadding,
		anchor,
		initialFocus,
		finalFocus,
		keepMounted,
		inline
	};
	const handle = useHandle(popover);
	const partProps = {
		...props,
		render: sheetViewport(handle, render)
	};
	const element = usePart(handle, "content", content, partProps);
	return element && (inline ? element : renderPopup(element, target));
}
var PopoverTitle = parts.Title;
var PopoverDescription = parts.Description;
var PopoverClose = parts.Close;
parts.Arrow;
//#endregion
export { PopoverTitle as a, PopoverDescription as i, PopoverClose as n, PopoverTrigger as o, PopoverContent as r, createPopoverController as s, Popover as t };
