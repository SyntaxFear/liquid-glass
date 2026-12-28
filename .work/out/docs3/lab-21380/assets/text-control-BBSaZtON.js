import { U as createController, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as on } from "./events-CO15QhpM.js";
import { t as select } from "./selects-BpmvYoII.js";
import { D as writeValue, E as watchValue, S as watchFieldsets, w as afterReset } from "./form-BsPiX7lj.js";
import { a as inputSource, n as createChange } from "./input-source-DasRPhVJ.js";
import { l as isApple } from "./platform-CvsGJywT.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/forms/text-field.js
var textFields = /* @__PURE__ */ new WeakMap();
var initialText = (options) => {
	const value = options.value ?? options.defaultValue ?? "";
	return {
		value,
		filled: value !== ""
	};
};
var syncText = (options) => options.value === void 0 ? {} : {
	value: options.value,
	filled: options.value !== ""
};
function textFieldApi({ store, options, element }, change, slot) {
	const control = () => element(slot);
	const isControlled = () => options().value !== void 0;
	let writing = false;
	const read = (value) => store.set({
		value,
		filled: value !== ""
	});
	function write(value, reason, event) {
		if (!change("value", value, {
			reason,
			event
		})) return false;
		if (!isControlled()) read(value);
		const el = control();
		if (!el || el.value === value) return true;
		writing = true;
		writeValue(el, value, { asUser: true });
		writing = false;
		return true;
	}
	function typed(el, event) {
		if (writing) return;
		const previous = store.get().value;
		const next = el.value;
		if (next === previous) return;
		if (change("value", next, {
			reason: "input-change",
			event
		})) {
			if (!isControlled()) read(next);
			return;
		}
		if (event.isComposing) return;
		const inserted = next.length - previous.length;
		const caret = Math.max(0, (el.selectionStart ?? next.length) - inserted);
		el.value = previous;
		el.setSelectionRange?.(caret, caret);
	}
	const api = {
		getValue: () => store.get().value,
		setValue: (value, { reason = "imperative", event } = {}) => write(value, reason, event),
		clear: ({ reason = "imperative", event } = {}) => write("", reason, event),
		focus: () => control()?.focus(),
		internal: {
			clearPress: (event) => write("", "clear-press", event),
			bind(el) {
				textFields.set(el, api);
				if (!isControlled()) {
					if (el.value === "" && el.defaultValue === "") writeValue(el, store.get().value);
					read(el.value);
				}
				const cleanups = [
					watchValue(el, (source) => {
						if (source === "write" && !isControlled()) read(el.value);
					}),
					on(el, "input", (event) => typed(el, event)),
					on(el, "compositionend", (event) => typed(el, event)),
					on(el.ownerDocument, "reset", (event) => {
						if (event.target !== el.form) return;
						afterReset(event, () => {
							const target = options().defaultValue ?? el.value;
							const show = (value) => {
								if (el.value !== value) el.value = value;
							};
							if (target === store.get().value) {
								show(target);
								return;
							}
							if (!change("value", target, { reason: "reset" })) show(store.get().value);
							else if (!isControlled()) {
								show(target);
								read(target);
							}
						});
					}, { capture: true })
				];
				return () => {
					textFields.delete(el);
					cleanups.forEach((cleanup) => cleanup());
				};
			}
		}
	};
	return api;
}
function focusFromSurroundings(event, container, field) {
	const target = event?.target;
	if (!(target instanceof Element) || !container || !field) return;
	const interactive = target.closest("button, a[href], input, textarea, select, label, [tabindex]");
	if (interactive && container.contains(interactive)) return;
	field.focus();
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/input/input.js
function createInputController() {
	return createController();
}
function textState(state, props) {
	return {
		filled: state.filled,
		disabled: !!props.disabled,
		readOnly: !!props.readOnly,
		required: !!props.required
	};
}
function textAttrs(state, props) {
	return {
		"data-filled": state.filled ? "" : void 0,
		"data-disabled": props.disabled ? "" : void 0,
		"data-readonly": props.readOnly ? "" : void 0,
		"data-required": props.required ? "" : void 0
	};
}
var input = /* @__PURE__ */ definePrimitive({
	name: "input",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		controller: "value"
	},
	state: (options) => initialText(options),
	live: ["value"],
	sync: syncText,
	api: (context) => textFieldApi(context, createChange(context), "root"),
	slots: (slot) => ({ root: slot({
		props: {
			disabled: "boolean",
			readOnly: "boolean",
			required: "boolean"
		},
		state: (state, { props }) => textState(state, props),
		attrs: (state, { props }) => textAttrs(state, props),
		bind: (el, { api }) => api.internal.bind(el)
	}) }),
	agent: { actions: ["setValue", "clear"] }
});
function fitContent(el) {
	if (typeof CSS !== "undefined" && CSS.supports("field-sizing", "content")) {
		el.style.setProperty("field-sizing", "content");
		return () => el.style.removeProperty("field-sizing");
	}
	let width = -1;
	const fit = () => {
		el.style.height = "auto";
		const borders = el.offsetHeight - el.clientHeight;
		el.style.height = `${el.scrollHeight + borders}px`;
	};
	fit();
	const unwatch = watchValue(el, fit);
	const observer = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(([entry]) => {
		if (entry.contentRect.width === width) return;
		width = entry.contentRect.width;
		fit();
	});
	observer?.observe(el);
	return () => {
		unwatch();
		observer?.disconnect();
		el.style.removeProperty("height");
	};
}
var textarea = /* @__PURE__ */ definePrimitive({
	name: "textarea",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		controller: "value",
		autoResize: "boolean",
		onSubmit: "callback",
		submitShortcut: "string"
	},
	state: (options) => ({
		...initialText(options),
		autoResize: !!options.autoResize
	}),
	live: ["value"],
	sync: (options) => ({
		...syncText(options),
		autoResize: !!options.autoResize
	}),
	api: (context) => {
		const field = textFieldApi(context, createChange(context), "root");
		const { options, store, element } = context;
		function submitKey(event) {
			const shortcut = options().submitShortcut;
			if (!shortcut || event.key !== "Enter") return;
			const mod = isApple() ? event.metaKey : event.ctrlKey;
			if (!(shortcut === "enter" ? !event.shiftKey && !mod && !event.altKey : mod && !event.shiftKey)) return;
			const { onSubmit } = options();
			const form = element("root")?.form;
			if (!onSubmit && !form) return;
			event.preventDefault();
			if (onSubmit) onSubmit(store.get().value, { event });
			else form?.requestSubmit();
		}
		return {
			...field,
			internal: {
				...field.internal,
				submitKey
			}
		};
	},
	slots: (slot) => ({ root: slot({
		props: {
			disabled: "boolean",
			readOnly: "boolean",
			required: "boolean"
		},
		state: (state, { props }) => textState(state, props),
		attrs: (state, { props }) => textAttrs(state, props),
		on: { keydown: (event, { api }) => api.internal.submitKey(event) },
		bind: (el, { api, store }) => {
			const unbind = api.internal.bind(el);
			let unfit;
			const follow = () => {
				const { autoResize } = store.get();
				if (autoResize && !unfit) unfit = fitContent(el);
				else if (!autoResize && unfit) {
					unfit();
					unfit = void 0;
				}
			};
			follow();
			const unfollow = select(store, "autoResize", true, follow);
			return () => {
				unbind();
				unfollow();
				unfit?.();
			};
		}
	}) }),
	agent: { actions: ["setValue", "clear"] }
});
var fieldSelector = "input:not([type=\"hidden\"]), textarea";
function groupAttrs(state) {
	return {
		"data-filled": state.filled ? "" : void 0,
		"data-disabled": state.disabled ? "" : void 0,
		"data-readonly": state.readOnly ? "" : void 0
	};
}
var inputGroup = /* @__PURE__ */ definePrimitive({
	name: "input",
	state: (_options) => ({
		filled: false,
		disabled: false,
		readOnly: false
	}),
	api: ({ store, element }) => {
		inputSource();
		const control = () => element("group")?.querySelector(fieldSelector) ?? void 0;
		return {
			control,
			clear(event) {
				const el = control();
				if (!el || store.get().disabled || store.get().readOnly) return;
				const field = textFields.get(el);
				if (field) field.internal.clearPress(event);
				else writeValue(el, "", { asUser: true });
				el.focus();
			},
			internal: { update: (state) => store.set(state) }
		};
	},
	slots: (slot) => ({
		group: slot({
			state: (state) => state,
			attrs: (state) => groupAttrs(state),
			press: ({ api, el }, event) => focusFromSurroundings(event, el, api.control()),
			bind: (el, { store, api }) => {
				let field;
				let fieldsetDisabled = false;
				let cleanups = [];
				let active = true;
				const update = () => {
					if (!field) return;
					store.set({
						filled: field.value !== "",
						disabled: field.disabled || fieldsetDisabled,
						readOnly: field.readOnly
					});
				};
				const find = () => {
					if (!active) return;
					const next = api.control();
					if (next === field) return;
					cleanups.forEach((cleanup) => cleanup());
					cleanups = [];
					field = next;
					if (!field) return;
					const observer = new MutationObserver(update);
					observer.observe(field, { attributeFilter: ["disabled", "readonly"] });
					cleanups = [
						watchValue(field, update),
						watchFieldsets(field, (disabled) => {
							fieldsetDisabled = disabled;
							update();
						}),
						() => observer.disconnect()
					];
					update();
				};
				queueMicrotask(find);
				const children = new MutationObserver(find);
				children.observe(el, {
					childList: true,
					subtree: true
				});
				return () => {
					active = false;
					children.disconnect();
					cleanups.forEach((cleanup) => cleanup());
				};
			}
		}),
		clear: slot({
			present: (state) => state.filled && !state.disabled && !state.readOnly,
			state: (state) => state,
			attrs: (state) => ({
				type: "button",
				...groupAttrs(state)
			}),
			press: ({ api }, event) => api.clear(event)
		})
	}),
	agent: { shown: () => false }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/text-control.js
var ignore = () => {};
function controlProps(props, field) {
	return {
		disabled: props.disabled || field?.disabled,
		readOnly: props.readOnly,
		required: props.required
	};
}
function elementProps(props, field, value, defaultValue) {
	return {
		name: field?.name,
		...props,
		value,
		defaultValue,
		onChange: props.onChange ?? (value === void 0 ? void 0 : ignore)
	};
}
//#endregion
export { inputGroup as a, initialText as c, input as i, syncText as l, elementProps as n, textarea as o, createInputController as r, focusFromSurroundings as s, controlProps as t, textFieldApi as u };
