import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { U as createController, c as slotIn, f as usePart, m as require_jsx_runtime, n as createParts, nt as warn, u as useHandle, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as on, t as isComposing } from "./events-CO15QhpM.js";
import { S as watchFieldsets, T as keepsValueOnReset, p as isDisabled, w as afterReset } from "./form-BsPiX7lj.js";
import { n as createChange, r as createCommit } from "./input-source-DasRPhVJ.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { i as useFieldControl } from "./field-context-CjGgO5IE.js";
import { Lt as useInputShake, U as SPRING, _t as onlyMost, ht as noWider } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, d as lightGlass, g as DEFAULT_SURFACE, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { n as glide } from "./glass-listbox-DnQ1YnyE.js";
import { t as css } from "./inline-style-D5z9WZdd.js";
import { c as INPUT_SIZES, s as INPUT_GLASS } from "./glass-input-DF8dWODo.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/otp-input/otp-input-model.js
var presets = {
	digits: /^[0-9]$/,
	letters: /^[A-Za-z]$/,
	alphanumeric: /^[A-Za-z0-9]$/
};
var anchored = /* @__PURE__ */ new WeakMap();
function characterPattern(pattern) {
	if (typeof pattern === "string") return presets[pattern];
	let regexp = anchored.get(pattern);
	if (!regexp) {
		regexp = new RegExp(`^(?:${pattern.source})$`, pattern.flags.replace(/[gy]/g, ""));
		anchored.set(pattern, regexp);
	}
	return regexp;
}
function fitsPattern(text, pattern) {
	const regexp = characterPattern(pattern);
	return Array.from(text).every((char) => regexp.test(char));
}
function isValidCode(value, pattern, maxLength) {
	return value.length <= maxLength && fitsPattern(value, pattern);
}
function inputModeFor(pattern) {
	return pattern === "digits" ? "numeric" : "text";
}
function patternAttribute(pattern, length, tooShort) {
	const count = tooShort ? "*" : `{${length}}`;
	if (pattern === "digits") return `[0-9]${count}`;
	if (pattern === "letters") return `[A-Za-z]${count}`;
	if (pattern === "alphanumeric") return `[A-Za-z0-9]${count}`;
	return tooShort ? void 0 : `.{${length}}`;
}
function pastedCode(text, pattern) {
	const code = text.normalize("NFKC").replace(/[\s\u00A0\-\u2010-\u2015]/g, "");
	return code && fitsPattern(code, pattern) ? code : null;
}
function insertCode(value, selection, text, maxLength) {
	if (text.length >= maxLength) return text.slice(0, maxLength);
	return (value.slice(0, selection.start) + text + value.slice(selection.end)).slice(0, maxLength);
}
function slotSelection(selection, previous, length, maxLength) {
	const caret = selection.start;
	if (selection.start !== selection.end || length === 0) return null;
	if (caret === length && length < maxLength) return null;
	if (caret >= maxLength) return {
		start: maxLength - 1,
		end: maxLength,
		direction: "backward"
	};
	if (caret === 0) return {
		start: 0,
		end: 1,
		direction: "forward"
	};
	const backward = !!previous && caret < previous.end;
	const wasInserting = !!previous && previous.start === previous.end && previous.start < maxLength;
	const index = backward && !wasInserting ? caret - 1 : caret;
	return {
		start: index,
		end: index + 1,
		direction: backward ? "backward" : "forward"
	};
}
function focusSelection(length, maxLength) {
	return length >= maxLength ? {
		start: maxLength - 1,
		end: maxLength
	} : {
		start: length,
		end: length
	};
}
function pressSelection(index, length, maxLength) {
	if (index >= length) return focusSelection(length, maxLength);
	return {
		start: index,
		end: index + 1
	};
}
function keySelection(key, selection, length, maxLength, rtl = false) {
	const forward = rtl ? "ArrowLeft" : "ArrowRight";
	const backward = rtl ? "ArrowRight" : "ArrowLeft";
	const end = focusSelection(length, maxLength);
	if (key === "Home") return length ? {
		start: 0,
		end: 1
	} : end;
	if (key === "End") return end;
	if (key === backward) {
		const index = Math.max(0, selection.start - (selection.start === selection.end || selection.end - selection.start === 1 ? 1 : 0));
		return length ? {
			start: index,
			end: index + 1
		} : end;
	}
	if (key === forward) {
		const index = selection.start === selection.end ? selection.start : selection.start + 1;
		return index < length ? {
			start: index,
			end: index + 1
		} : end;
	}
	return null;
}
function slotsOf(value, maxLength, selection) {
	const slots = [];
	for (let index = 0; index < maxLength; index++) {
		const char = value[index] ?? null;
		const active = !!selection && (selection.start === selection.end ? index === selection.start : index >= selection.start && index < selection.end);
		slots.push({
			char,
			active,
			hasFakeCaret: active && char === null
		});
	}
	return slots;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/otp-input/otp-input-api.js
var finiteLength = (maxLength) => maxLength !== void 0 && Number.isInteger(maxLength) && maxLength > 0 ? maxLength : 6;
function settings(options) {
	return {
		maxLength: finiteLength(options.maxLength),
		pattern: options.pattern ?? "digits",
		inputMode: options.inputMode,
		textAlign: options.textAlign ?? "start",
		autoComplete: options.autoComplete ?? "one-time-code",
		disabled: !!options.disabled,
		readOnly: !!options.readOnly,
		required: !!options.required,
		name: options.name,
		form: options.form
	};
}
function cleanCode(value, pattern, maxLength) {
	return Array.from(value).filter((char) => fitsPattern(char, pattern)).join("").slice(0, maxLength);
}
var badges = "[data-lastpass-icon-root], com-1password-button, [data-dashlanecreated]";
var hiddenSelection = /* @__PURE__ */ new WeakSet();
function hideNativeHighlights(root) {
	if (!(root instanceof Document || root instanceof ShadowRoot) || hiddenSelection.has(root)) return;
	if (typeof CSSStyleSheet === "undefined" || !("adoptedStyleSheets" in root)) return;
	hiddenSelection.add(root);
	const input = "[data-slot=\"otp-input-control\"]";
	const transparent = "background:transparent!important;color:transparent!important;-webkit-text-fill-color:transparent!important;box-shadow:none!important";
	const sheet = new CSSStyleSheet();
	sheet.replaceSync([`${input}::selection{${transparent}}`, `${input}:autofill{${transparent}}`].join("\n"));
	try {
		sheet.insertRule(`${input}:-webkit-autofill{${transparent}}`);
	} catch {}
	root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
}
function otpInputApiBody(context) {
	const { store, options, element } = context;
	const change = createChange(context);
	const commit = createCommit(context);
	const input = () => element("control");
	const isControlled = () => options().value !== void 0;
	let inserting;
	let writing = false;
	let awaitingOwner = false;
	let afterDelete = false;
	let pointerType = "";
	function complete(value, reason, event) {
		if (value.length !== store.get().maxLength || reason === "reset" || reason === "restore") return;
		commit("value", value, {
			reason,
			event
		});
	}
	function write(value, reason, event) {
		const { pattern, maxLength } = store.get();
		const code = cleanCode(value, pattern, maxLength);
		const previous = store.get().value;
		if (!change("value", code, {
			reason,
			event
		})) return false;
		if (!isControlled()) store.set({ value: code });
		syncElement();
		checkLength();
		if (code !== previous) complete(code, reason, event);
		return true;
	}
	function checkLength() {
		const el = input();
		if (el) store.set({ tooShort: el.validity.tooShort });
	}
	function syncElement() {
		const el = input();
		const { value, maxLength } = store.get();
		if (!el || el.value === value || awaitingOwner) return;
		writing = true;
		el.value = value;
		writing = false;
		store.set({ tooShort: false });
		if (isFocused(el)) select(el, focusSelection(value.length, maxLength));
	}
	function select(el, selection, direction) {
		el.setSelectionRange(selection.start, selection.end, direction);
		store.set({ selection: {
			start: selection.start,
			end: selection.end
		} });
	}
	function syncSelection(el) {
		if (!isFocused(el)) return;
		const current = {
			start: el.selectionStart ?? 0,
			end: el.selectionEnd ?? 0
		};
		const next = afterDelete && current.start === current.end ? null : slotSelection(current, store.get().selection, el.value.length, store.get().maxLength);
		if (next) select(el, next, next.direction);
		else store.set({ selection: current });
	}
	function typed(el, event) {
		if (writing) return;
		afterDelete = !!event.inputType?.startsWith("delete");
		const { pattern, maxLength, value: previous } = store.get();
		let next = el.value;
		if (next !== previous && !isValidCode(next, pattern, maxLength)) {
			if (event.isComposing) return;
			const cleaned = pastedCode(next, pattern);
			next = cleaned && cleaned.length <= maxLength ? cleaned : previous;
			restore(el, next);
		}
		if (next !== previous) {
			const { reason, event: cause } = inserting ?? {
				reason: reasonOf(event),
				event
			};
			if (change("value", next, {
				reason,
				event: cause
			})) {
				if (!isControlled()) store.set({ value: next });
				else {
					awaitingOwner = true;
					queueMicrotask(() => {
						awaitingOwner = false;
						syncElement();
					});
				}
				complete(next, reason, cause);
			} else restore(el, previous);
		}
		checkLength();
		syncSelection(el);
	}
	function restore(el, value) {
		const inserted = el.value.length - value.length;
		const caret = Math.max(0, (el.selectionStart ?? el.value.length) - Math.max(0, inserted));
		writing = true;
		el.value = value;
		writing = false;
		el.setSelectionRange(caret, caret);
	}
	function insert(el, value, reason, event) {
		inserting = {
			reason,
			event
		};
		try {
			el.setSelectionRange(0, el.value.length);
			if (!el.ownerDocument.execCommand?.("insertText", false, value) || el.value !== value) {
				el.value = value;
				el.dispatchEvent(new Event("input", { bubbles: true }));
			}
		} finally {
			inserting = void 0;
		}
	}
	function insertMany(el, text, reason, event) {
		const { pattern, maxLength, value } = store.get();
		const code = pastedCode(text, pattern);
		if (!code) return;
		const next = insertCode(value, {
			start: el.selectionStart ?? value.length,
			end: el.selectionEnd ?? value.length
		}, code, maxLength);
		if (next !== value) insert(el, next, reason, event);
	}
	const editable = () => !isDisabled(store.get()) && !store.get().readOnly;
	function slotAt(el, event) {
		const hit = el.ownerDocument.elementsFromPoint?.(event.clientX, event.clientY) ?? [];
		return elements(context, "slot").find((entry) => hit.includes(entry.el));
	}
	function pressSlot(el, event) {
		afterDelete = false;
		const slot = slotAt(el, event);
		if (!slot || isDisabled(store.get())) return;
		if (event.type === "mousedown") {
			event.preventDefault();
			el.focus();
		}
		select(el, pressSelection(slot.props?.index ?? 0, el.value.length, store.get().maxLength));
	}
	function checkBadge(el) {
		const root = element("root");
		if (!root || !el.ownerDocument.querySelector(badges)) return;
		const view = el.ownerDocument.defaultView;
		const room = !view || root.getBoundingClientRect().right + 40 <= view.innerWidth;
		store.set({ pushBadge: room });
	}
	function bind(el) {
		const { value, pattern, maxLength } = store.get();
		if (!isControlled() && el.value && el.value !== value && isValidCode(el.value, pattern, maxLength)) write(el.value, "restore");
		else syncElement();
		hideNativeHighlights(el.getRootNode());
		const doc = el.ownerDocument;
		const cleanups = [
			store.subscribe(syncElement),
			on(el, "beforeinput", (event) => {
				const type = event.inputType;
				if (inserting || !type.startsWith("insert")) return;
				if (type === "insertCompositionText" || type === "insertFromPaste") return;
				const text = event.data ?? event.dataTransfer?.getData("text/plain") ?? "";
				if (text.length <= 1 && fitsPattern(text, store.get().pattern)) return;
				event.preventDefault();
				insertMany(el, text, "input-change", event);
			}),
			on(el, "paste", (event) => {
				const text = event.clipboardData?.getData("text/plain");
				if (!editable() || !text) return;
				event.preventDefault();
				insertMany(el, text, "paste", event);
			}),
			on(el, "input", (event) => typed(el, event)),
			on(el, "compositionend", (event) => typed(el, event)),
			on(el, "focus", () => {
				store.set({ focused: true });
				select(el, focusSelection(el.value.length, store.get().maxLength));
				requestAnimationFrame(() => checkBadge(el));
			}),
			on(el, "blur", () => store.set({ focused: false })),
			on(el, "keydown", (event) => {
				if (event.key !== "Backspace" && event.key !== "Delete") afterDelete = false;
				if (isComposing(event)) return;
				if (event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
				const { selection, maxLength: maxLength2 } = store.get();
				const next = keySelection(event.key, selection, el.value.length, maxLength2, isRTL(el));
				if (!next) return;
				event.preventDefault();
				select(el, next);
			}),
			on(el, "pointerdown", (event) => pointerType = event.pointerType),
			on(el, "mousedown", (event) => {
				if (pointerType === "mouse" && event.button === 0) pressSlot(el, event);
			}),
			on(el, "click", (event) => {
				if (pointerType !== "mouse") pressSlot(el, event);
			}),
			on(el, "select", () => syncSelection(el)),
			on(el, "selectionchange", () => syncSelection(el)),
			on(doc, "selectionchange", () => syncSelection(el)),
			on(doc, "reset", (event) => {
				if (event.target !== el.form || keepsValueOnReset(options().value, options().defaultValue)) return;
				afterReset(event, () => write(store.get().initial, "reset"));
			}, { capture: true }),
			watchFieldsets(el, (disabled) => store.set({ formDisabled: disabled }))
		];
		if (isFocused(el)) store.set({ focused: true });
		return () => cleanups.forEach((cleanup) => cleanup());
	}
	return {
		/** The code. */
		getValue: () => store.get().value,
		/** Sets the code, as typing it would. Characters that don't fit the pattern are dropped. */
		setValue: (value, { reason = "imperative", event } = {}) => write(value, reason, event),
		/** Empties the code. */
		clear: ({ reason = "imperative", event } = {}) => write("", reason, event),
		/** Moves focus to the input. */
		focus: () => input()?.focus(),
		internal: { bind }
	};
}
var otpInputApi = otpInputApiBody;
function isFocused(el) {
	return el.getRootNode().activeElement === el;
}
function reasonOf(event) {
	const type = event.inputType;
	if (type === "historyUndo") return "undo";
	if (type === "historyRedo") return "redo";
	return "input-change";
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/otp-input/otp-input.js
function createOTPInputController() {
	return createController();
}
function readPattern(attribute) {
	if (attribute === null) return;
	if (attribute === "digits" || attribute === "letters" || attribute === "alphanumeric") return attribute;
	try {
		return new RegExp(attribute);
	} catch {
		warn(`pattern "${attribute}" isn't a valid regular expression, so it takes digits.`, { component: "otp-input" });
		return "digits";
	}
}
var slotCache = /* @__PURE__ */ new WeakMap();
function slotsFor(state) {
	let slots = slotCache.get(state);
	if (!slots) {
		slots = slotsOf(state.value, state.maxLength, state.focused ? state.selection : null);
		slotCache.set(state, slots);
	}
	return slots;
}
function rootState(state) {
	return {
		value: state.value,
		slots: slotsFor(state),
		focused: state.focused,
		complete: state.value.length === state.maxLength,
		disabled: isDisabled(state)
	};
}
function rootAttrs(state) {
	return {
		"data-focused": state.focused ? "" : void 0,
		"data-complete": state.value.length === state.maxLength ? "" : void 0,
		"data-filled": state.value ? "" : void 0,
		"data-disabled": isDisabled(state) ? "" : void 0
	};
}
function inputStyle(state) {
	return css({
		position: "absolute",
		inset: 0,
		width: state.pushBadge ? `calc(100% + 40px)` : "100%",
		height: "100%",
		"clip-path": state.pushBadge ? `inset(0 40px 0 0)` : void 0,
		margin: 0,
		padding: 0,
		border: 0,
		outline: "none",
		"box-shadow": "none",
		appearance: "none",
		background: "transparent",
		color: "transparent",
		"-webkit-text-fill-color": "transparent",
		"caret-color": "transparent",
		"font-size": "16px",
		"font-family": "monospace",
		"letter-spacing": "-0.5em",
		"text-align": state.textAlign
	});
}
var otpInput = /* @__PURE__ */ definePrimitive({
	name: "otp-input",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		onValueCommit: "callback",
		maxLength: "number",
		pattern: readPattern,
		inputMode: "string",
		textAlign: "string",
		autoComplete: "string",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		controller: "value"
	},
	state: (options) => {
		const base = settings(options);
		return {
			...base,
			value: cleanCode(options.value ?? options.defaultValue ?? "", base.pattern, base.maxLength),
			initial: cleanCode(options.defaultValue ?? "", base.pattern, base.maxLength),
			formDisabled: false,
			tooShort: false,
			focused: false,
			selection: {
				start: 0,
				end: 0
			},
			pushBadge: false
		};
	},
	sync: (options) => {
		const base = settings(options);
		return {
			...base,
			...options.defaultValue === void 0 ? {} : { initial: cleanCode(options.defaultValue, base.pattern, base.maxLength) },
			...options.value === void 0 ? {} : { value: cleanCode(options.value, base.pattern, base.maxLength) }
		};
	},
	api: otpInputApi,
	slots: (slot) => ({
		root: slot({
			state: rootState,
			attrs: (state) => ({
				...rootAttrs(state),
				style: "position:relative"
			})
		}),
		control: slot({
			state: rootState,
			attrs: (state) => ({
				type: "text",
				value: state.value,
				maxlength: String(state.maxLength),
				minlength: String(state.maxLength),
				pattern: patternAttribute(state.pattern, state.maxLength, state.tooShort),
				inputmode: state.inputMode ?? inputModeFor(state.pattern),
				autocomplete: state.autoComplete,
				autocorrect: "off",
				autocapitalize: "off",
				spellcheck: "false",
				name: state.name,
				form: state.form,
				disabled: state.disabled ? "" : void 0,
				readonly: state.readOnly ? "" : void 0,
				required: state.required ? "" : void 0,
				...rootAttrs(state),
				style: inputStyle(state)
			}),
			bind: (el, { api }) => api.internal.bind(el)
		}),
		group: slot({
			state: rootState,
			attrs: (state) => ({
				"aria-hidden": "true",
				...rootAttrs(state)
			})
		}),
		slot: slot({
			props: { index: "number" },
			state: (state, { props }) => {
				const index = props.index ?? 0;
				return {
					...slotsFor(state)[index] ?? {
						char: null,
						active: false,
						hasFakeCaret: false
					},
					index,
					focused: state.focused,
					disabled: isDisabled(state)
				};
			},
			attrs: (state, { props }) => {
				const data = slotsFor(state)[props.index ?? 0];
				return {
					"aria-hidden": "true",
					"data-active": data?.active ? "" : void 0,
					"data-filled": data?.char ? "" : void 0,
					"data-fake-caret": data?.hasFakeCaret ? "" : void 0,
					"data-disabled": isDisabled(state) ? "" : void 0
				};
			}
		}),
		separator: slot({
			state: rootState,
			attrs: (state) => ({
				"aria-hidden": "true",
				"data-disabled": isDisabled(state) ? "" : void 0
			})
		})
	}),
	agent: {
		actions: ["setValue", "clear"],
		secret: true
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/otp-input.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(otpInput, {
	root: "div",
	group: "div",
	separator: "div"
});
function withInput(children, input) {
	return (state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [typeof children === "function" ? children(state) : children, input] });
}
function OTPInputControl(props) {
	const otp = useHandle(otpInput);
	const field = useFieldControl();
	const [initial] = import_react.useState(() => slotIn(otp, "control").value);
	const render = (control) => {
		const { value: _, ...input } = field ? field.props(control) : control;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			...input,
			defaultValue: initial
		});
	};
	return usePart(otp, "control", {}, {
		...props,
		render
	}, "input");
}
function OTPInput({ disabled, name, id, autoFocus, "aria-label": label, "aria-labelledby": labelledBy, "aria-describedby": describedBy, "aria-invalid": invalid, children, ...props }) {
	const field = useFieldControl();
	const input = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OTPInputControl, {
		id,
		autoFocus,
		"aria-label": label,
		"aria-labelledby": labelledBy,
		"aria-describedby": describedBy,
		"aria-invalid": invalid
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Root, {
		...props,
		disabled: disabled || field?.disabled,
		name: name ?? field?.name,
		children: withInput(children, input)
	});
}
var OTPInputGroup = parts.Group;
var char = (state) => state.char;
function OTPInputSlot({ index, children = char, ...props }) {
	return usePart(otpInput, "slot", {
		index,
		id: String(index)
	}, {
		...props,
		children
	});
}
var OTPInputSeparator = parts.Separator;
//#endregion
//#region src/components/liquid-glass/glass-otp-input.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-otp-input.tsx";
var CELL = {
	sm: {
		width: "w-9",
		height: "h-11",
		corners: "rounded-[12px]",
		text: "text-lg",
		caret: "h-5",
		dot: "size-2"
	},
	md: {
		width: "w-11",
		height: "h-13",
		corners: "rounded-[14px]",
		text: "text-[22px]",
		caret: "h-6",
		dot: "size-2.5"
	},
	lg: {
		width: "w-13",
		height: "h-15",
		corners: "rounded-[16px]",
		text: "text-[26px]",
		caret: "h-7",
		dot: "size-3"
	}
};
/** A digit comes from this far above its place, this small; those of a paste this long (ms) after each other. */
var DROP = {
	y: -10,
	scale: .6,
	ms: 600,
	gap: 35
};
/** Right: how long (ms) after each other the cells turn green and light up. */
var WAVE = 80;
var CARET = "@keyframes glass-otp-caret{50%{opacity:0}}";
/** The cells the caret is at: one, or all that are selected. */
var activeOf = (state) => state.slots.filter((slot) => slot.active).length;
/** The lit rim: a ring round the cell that is next, which travels from cell to cell as Listbox's highlight does. (Where several are selected each lights its own; once the code is right, `done`, none is next.) */
function Rim({ root, state, done }) {
	const ring = (0, import_react.useRef)(null);
	const at = state.slots.findIndex((slot) => slot.active);
	const on = !done && state.focused && activeOf(state) === 1 && !state.disabled;
	/** Where it was last lit; null while it is out. */
	const was = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const el = ring.current;
		const cell = root.current?.querySelectorAll("[data-glass-host]")[at];
		if (!on || !el || !cell) return void (was.current = null);
		const place = () => void Object.assign(el.style, {
			translate: `${cell.offsetLeft}px ${cell.offsetTop}px`,
			width: `${cell.offsetWidth}px`,
			height: `${cell.offsetHeight}px`,
			borderRadius: getComputedStyle(cell).borderRadius
		});
		const next = {
			x: cell.offsetLeft,
			y: cell.offsetTop
		};
		if (was.current) {
			const late = el.getAnimations().some((move) => move.transitionProperty === "translate");
			el.style.transition = `translate ${late ? ".15s cubic-bezier(0.23,1,0.32,1)" : `.6s ${glide(Math.hypot(next.x - was.current.x, next.y - was.current.y))}`}, opacity .15s ease-out`;
			place();
		} else {
			el.style.transition = "none";
			place();
			el.getBoundingClientRect();
			el.style.transition = "opacity .15s ease-out";
		}
		was.current = next;
		const size = new ResizeObserver(place);
		size.observe(cell);
		return () => size.disconnect();
	}, [
		root,
		on,
		at
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		"data-glass-skip": "",
		ref: ring,
		className: `pointer-events-none absolute top-0 left-0 motion-reduce:[transition:opacity_.15s_ease-out]! ${on ? "" : "opacity-0"}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `absolute -inset-px rounded-[inherit] border-2 border-[#3291FF] transition-colors duration-150 ${TONES}` }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 116,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 115,
		columnNumber: 5
	}, this);
}
/** Its characters: TONE's red and green, dark or light by the page and, once the cell has its glass, by the tone of that. */
var INKS = "group-has-[[aria-invalid=true]]/otp:text-red-700 dark:group-has-[[aria-invalid=true]]/otp:text-red-300 in-data-[glass-tone=light]:group-has-[[aria-invalid=true]]/otp:text-red-700! in-data-[glass-tone=dark]:group-has-[[aria-invalid=true]]/otp:text-red-300! group-data-[tone=green]/otp:text-green-800 dark:group-data-[tone=green]/otp:text-green-400 in-data-[glass-tone=light]:group-data-[tone=green]/otp:text-green-800! in-data-[glass-tone=dark]:group-data-[tone=green]/otp:text-green-400!";
/** The rim of a code that is wrong, or right. */
var TONES = "group-has-[[aria-invalid=true]]/otp:border-[#ff383c] group-data-[tone=green]/otp:border-[#34c759]! dark:group-has-[[aria-invalid=true]]/otp:border-[#ff4245] dark:group-data-[tone=green]/otp:border-[#30d158]!";
function GlassOtpInput({ groups, length = groups?.reduce((sum, count) => sum + count, 0) || 6, onComplete, invalid = false, success = false, mask = false, size = "md", shake = true, surface, className = "", cellClassName = "", controller, value: given, onPointerDown, ref, ...rest }) {
	const value = given === null ? "" : given;
	const s = CELL[size];
	const made = useGlassSurface(surface, DEFAULT_SURFACE);
	const root = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => root.current, []);
	const [own] = (0, import_react.useState)(createOTPInputController);
	const code = controller ?? own;
	useInputShake(root, shake);
	const cells = () => [...root.current?.querySelectorAll("[data-glass-host]") ?? []];
	(0, import_react.useEffect)(() => {
		const input = root.current?.querySelector("input");
		if (!invalid || !input) return;
		const take = () => input.select();
		if (input === document.activeElement) return take();
		input.addEventListener("focus", take);
		input.addEventListener("click", take, { once: true });
		return () => {
			input.removeEventListener("focus", take);
			input.removeEventListener("click", take);
		};
	}, [invalid]);
	const lit = (0, import_react.useRef)(success);
	(0, import_react.useEffect)(() => {
		if (success === lit.current) return;
		lit.current = success;
		if (!success || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const timers = cells().map((cell, i) => setTimeout(() => lightGlass(cell), i * WAVE));
		return () => timers.forEach(clearTimeout);
	}, [success]);
	/** Which cells stand together: as `groups` say, and what is left over at the end. */
	const rows = [];
	for (let from = 0; from < length;) {
		const count = Math.max(1, groups?.[rows.length] ?? length);
		rows.push(Array.from({ length: Math.min(count, length - from) }, (_, i) => from + i));
		from += count;
	}
	const has = (what) => new RegExp(`(^|\\s)!?${what}-`).test(cellClassName);
	const cell = `group/cell relative grid min-w-0 shrink place-items-center font-medium tabular-nums select-none ${s.text} ${has("w") ? "" : s.width} ${has("h") ? "" : s.height} ${has("rounded") ? "" : s.corners} ${INPUT_GLASS.fallback.clear} ${cellClassName}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OTPInput, {
		ref: root,
		"aria-invalid": invalid || void 0,
		dir: "ltr",
		maxLength: length,
		value,
		controller: code,
		onValueCommit: (value) => onComplete?.(value),
		"data-tone": success ? "green" : invalid ? "red" : void 0,
		onPointerDown: (event) => {
			onPointerDown?.(event);
			const all = cells();
			const pressed = all.findIndex((one) => one.getBoundingClientRect().right >= event.clientX);
			const hit = all[Math.min(pressed < 0 ? length : pressed, code.getValue().length, length - 1)];
			if (!hit.hasAttribute("data-disabled")) lightGlass(hit);
		},
		className: `group/otp ${onlyMost(className) ? "inline-grid auto-cols-[minmax(0,max-content)] grid-flow-col" : `inline-flex ${noWider(className)}`} items-center [&_input]:forced-color-adjust-none [&_input]:autofill:[transition:background-color_999999s_step-end] data-disabled:opacity-40 has-[input:disabled]:opacity-40 ${/(^|\s)!?gap-/.test(className) ? "" : "gap-2"} ${className}`,
		...rest,
		children: (state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
				href: "glass-otp-input",
				precedence: "default",
				children: CARET
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 216,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Drops, {
				root,
				value: state.value
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 219,
				columnNumber: 11
			}, this),
			rows.map((row, g) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_react.Fragment, { children: [g > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OTPInputSeparator, { className: `h-0.5 w-2.5 shrink-0 rounded-full bg-current opacity-40 text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!` }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 222,
				columnNumber: 25
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OTPInputGroup, {
				className: "flex min-w-0 gap-[inherit]",
				children: row.map((i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OTPInputSlot, {
					index: i,
					"data-glass-host": "",
					className: cell,
					children: ({ char, active, hasFakeCaret }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
							surface: made,
							tint: INPUT_GLASS.tint,
							blur: INPUT_GLASS.blur,
							swell: false,
							restHeight: INPUT_SIZES[size].h,
							optics: INPUT_GLASS.optics
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 229,
							columnNumber: 25
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"data-glass-skip": "",
							style: { transitionDelay: success ? `${i * WAVE}ms` : void 0 },
							className: `pointer-events-none absolute -inset-px rounded-[inherit] border-[1.5px] transition-colors duration-150 ${active && activeOf(state) > 1 ? "border-[#3291FF]" : "border-transparent"} ${TONES}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 230,
							columnNumber: 25
						}, this),
						char !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"data-otp-char": "",
							style: { transitionDelay: success ? `${i * WAVE}ms` : void 0 },
							className: `relative grid place-items-center transition-colors duration-150 ${INKS}`,
							children: mask ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `rounded-full bg-current ${s.dot}` }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 241,
								columnNumber: 37
							}, this) : char
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 236,
							columnNumber: 27
						}, this),
						hasFakeCaret && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `relative w-0.5 rounded-full bg-current motion-safe:animate-[glass-otp-caret_1.06s_ease-in-out_infinite] ${s.caret}` }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 244,
							columnNumber: 42
						}, this)
					] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 227,
						columnNumber: 23
					}, this)
				}, i, false, {
					fileName: _jsxFileName,
					lineNumber: 225,
					columnNumber: 19
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 223,
				columnNumber: 15
			}, this)] }, g, true, {
				fileName: _jsxFileName,
				lineNumber: 221,
				columnNumber: 13
			}, this)),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Rim, {
				root,
				state,
				done: success
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 252,
				columnNumber: 11
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 215,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 192,
		columnNumber: 5
	}, this);
}
/** What is new in the cells drops into them, one after another. Nothing plays for what was there from the start. */
function Drops({ root, value }) {
	const had = (0, import_react.useRef)(value);
	(0, import_react.useLayoutEffect)(() => {
		const before = had.current;
		had.current = value;
		if (before === value) return;
		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		let turn = 0;
		root.current?.querySelectorAll("[data-otp-char]").forEach((char, i) => {
			if (value[i] === before[i]) return;
			const wait = {
				delay: DROP.gap * turn++,
				fill: "backwards"
			};
			char.animate({ opacity: [0, 1] }, {
				duration: 150,
				easing: "ease-out",
				...wait
			});
			if (!still) char.animate({
				translate: [`0 ${DROP.y}px`, "0 0"],
				scale: [DROP.scale, 1]
			}, {
				duration: DROP.ms,
				easing: SPRING,
				...wait
			});
		});
	}, [root, value]);
	return null;
}
//#endregion
export { GlassOtpInput as t };
