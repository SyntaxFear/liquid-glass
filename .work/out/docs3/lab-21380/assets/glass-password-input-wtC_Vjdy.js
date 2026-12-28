import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { U as createController, f as usePart, m as require_jsx_runtime, n as createParts, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as on } from "./events-CO15QhpM.js";
import { S as watchFieldsets, w as afterReset } from "./form-BsPiX7lj.js";
import { n as createChange } from "./input-source-DasRPhVJ.js";
import { a as buttonRole, i as buttonKeyup, n as buttonElementAttrs, r as buttonKeydown, t as buttonElement } from "./button-w9aM5w-I.js";
import { a as useFieldControlId, i as useFieldControl, n as controlRender } from "./field-context-CjGgO5IE.js";
import { At as upTo, G as TONE, I as QUIET_ON_GLASS, J as TypedInput, a as EASE, mt as noContent, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { n as tellForm } from "./shared-DukVHxrL.js";
import { o as GlassSwap } from "./glass-layer-Cyo_Ij7I.js";
import { c as initialText, l as syncText, s as focusFromSurroundings, u as textFieldApi } from "./text-control-BBSaZtON.js";
import { n as TEXTAREA_SIZES } from "./glass-textarea-CYFx3dBa.js";
import { n as GlassInputGroupButton, s as INPUT_TEXT, t as GlassInputGroup } from "./glass-input-group-C9O75U5H.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/password-input/password-input.js
function createPasswordInputController() {
	return createController();
}
var settings = (options) => ({
	disabled: !!options.disabled,
	readOnly: !!options.readOnly,
	required: !!options.required,
	name: options.name,
	form: options.form,
	autoComplete: options.autoComplete ?? "current-password"
});
var isDisabled = (state) => state.disabled || state.formDisabled || state.controlDisabled;
function publicState(state) {
	return {
		visible: state.visible,
		capsLock: state.capsLock,
		filled: state.filled,
		disabled: isDisabled(state),
		readOnly: state.readOnly,
		required: state.required
	};
}
function dataAttrs(state) {
	return {
		"data-visible": state.visible ? "" : void 0,
		"data-capslock": state.capsLock ? "" : void 0,
		"data-filled": state.filled ? "" : void 0,
		"data-disabled": isDisabled(state) ? "" : void 0,
		"data-readonly": state.readOnly ? "" : void 0,
		"data-required": state.required ? "" : void 0
	};
}
var controlIdOf = (state, id) => state.controlId ?? `${id}-control`;
var typeOf = (visible) => visible ? "text" : "password";
function showText(el, visible) {
	const type = typeOf(visible);
	const focused = el.ownerDocument.activeElement === el;
	const { selectionStart: start, selectionEnd: end, selectionDirection: direction, value } = el;
	if (el.type !== type) el.type = type;
	if (!focused || start === null || end === null) return;
	const restore = () => {
		if (el.ownerDocument.activeElement === el && el.value === value && el.type === type) el.setSelectionRange(start, end, direction ?? void 0);
	};
	restore();
	requestAnimationFrame(restore);
}
function watchDisabled(el, onChange) {
	onChange(el.disabled);
	const observer = new MutationObserver(() => onChange(el.disabled));
	observer.observe(el, { attributeFilter: ["disabled"] });
	return () => observer.disconnect();
}
var passwordInput = /* @__PURE__ */ definePrimitive({
	name: "password-input",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		visible: "boolean",
		defaultVisible: "boolean",
		onVisibleChange: "callback",
		autoComplete: "string",
		name: "string",
		form: "string",
		required: "boolean",
		disabled: "boolean",
		readOnly: "boolean",
		controller: "value",
		controlId: "string"
	},
	state: (options) => ({
		...initialText(options),
		visible: options.visible ?? options.defaultVisible ?? false,
		capsLock: false,
		formDisabled: false,
		controlDisabled: false,
		controlId: options.controlId ?? null,
		toggleElement: "unknown",
		...settings(options)
	}),
	live: ["value"],
	controlled: ["value", "visible"],
	sync: (options) => ({
		...syncText(options),
		...options.visible === void 0 ? {} : { visible: options.visible },
		...options.controlId === void 0 ? {} : { controlId: options.controlId },
		...settings(options)
	}),
	api: (context) => {
		const { store, element } = context;
		const change = createChange(context);
		const text = textFieldApi(context, change, "control");
		const control = () => element("control");
		let selection;
		function setVisible(visible, { reason = "imperative", event } = {}) {
			return change("visible", visible, {
				reason,
				event
			});
		}
		function hide(reason, event) {
			const el = control();
			if (!store.get().visible || !el) return;
			showText(el, false);
			setVisible(false, {
				reason,
				event
			});
			setTimeout(() => {
				if (el.type !== typeOf(store.get().visible)) showText(el, store.get().visible);
			});
		}
		return {
			...text,
			isVisible: () => store.get().visible,
			setVisible: (visible, { reason, event } = {}) => setVisible(visible, {
				reason,
				event
			}),
			toggleVisible: ({ reason, event } = {}) => setVisible(!store.get().visible, {
				reason,
				event
			}),
			internal: {
				...text.internal,
				control,
				togglePress(event) {
					if (isDisabled(store.get())) return;
					setVisible(!store.get().visible, {
						reason: "toggle-press",
						event
					});
					const el = control();
					if (!(!!event && event instanceof MouseEvent && event.detail > 0) || !el || el.ownerDocument.activeElement === el) return;
					el.focus({ preventScroll: true });
					if (selection) el.setSelectionRange(...selection);
				},
				capsLock(event) {
					store.set({ capsLock: !!event.getModifierState?.("CapsLock") });
				},
				blurred(el) {
					store.set({ capsLock: false });
					if (el && el.selectionStart !== null && el.selectionEnd !== null) selection = [
						el.selectionStart,
						el.selectionEnd,
						el.selectionDirection ?? "none"
					];
				},
				bindControl(el) {
					let shown = store.get().visible;
					if (el.type !== typeOf(shown)) showText(el, shown);
					const view = el.ownerDocument.defaultView;
					const onPageHide = (event) => hide("page-hide", event);
					view?.addEventListener("pagehide", onPageHide);
					const cleanups = [
						text.internal.bind(el),
						store.subscribe(() => {
							if (store.get().visible === shown) return;
							shown = store.get().visible;
							showText(el, shown);
						}),
						watchFieldsets(el, (formDisabled) => store.set({ formDisabled })),
						watchDisabled(el, (controlDisabled) => store.set({ controlDisabled })),
						on(el.ownerDocument, "submit", (event) => {
							if (event.target === el.form) hide("form-submit", event);
						}, { capture: true }),
						on(el.ownerDocument, "reset", (event) => {
							if (event.target === el.form) afterReset(event, () => hide("reset"));
						}, { capture: true }),
						() => view?.removeEventListener("pagehide", onPageHide)
					];
					return () => cleanups.forEach((cleanup) => cleanup());
				}
			}
		};
	},
	slots: (slot) => ({
		root: slot({
			state: publicState,
			attrs: dataAttrs,
			press: ({ api, el }, event) => focusFromSurroundings(event, el, api.internal.control())
		}),
		control: slot({
			props: { id: "string" },
			state: publicState,
			attrs: (state, { id, props }) => ({
				type: typeOf(state.visible),
				id: props.id ?? controlIdOf(state, id),
				name: state.name,
				form: state.form,
				autocomplete: state.autoComplete,
				autocapitalize: "off",
				autocorrect: "off",
				spellcheck: "false",
				required: state.required ? "" : void 0,
				disabled: state.disabled ? "" : void 0,
				readonly: state.readOnly ? "" : void 0,
				...dataAttrs(state)
			}),
			on: {
				keydown: (event, { api }) => api.internal.capsLock(event),
				keyup: (event, { api }) => api.internal.capsLock(event),
				mousedown: (event, { api }) => api.internal.capsLock(event),
				focusout: (event, { api }) => api.internal.blurred(event.target)
			},
			bind: (el, { api }) => api.internal.bindControl(el)
		}),
		toggle: slot({
			...buttonRole((state) => state.toggleElement),
			focus: "tab-stop",
			state: publicState,
			attrs: (state, { id }) => ({
				...buttonElementAttrs(state.toggleElement, {
					type: "button",
					disabled: isDisabled(state),
					focusable: false
				}),
				"aria-pressed": String(state.visible),
				"aria-controls": controlIdOf(state, id),
				...dataAttrs(state)
			}),
			on: {
				mousedown: (event) => {
					if (event.button === 0) event.preventDefault();
				},
				keydown: (event, { el }) => buttonKeydown(event, el),
				keyup: (event, { el }) => buttonKeyup(event, el)
			},
			press: ({ api }, event) => api.internal.togglePress(event),
			bind: (el, { store }) => {
				store.set({ toggleElement: buttonElement(el) });
			}
		})
	}),
	agent: {
		actions: [
			"setValue",
			"clear",
			"setVisible",
			"toggleVisible"
		],
		secret: true
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/password-input.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(passwordInput, {
	root: "div",
	toggle: "button"
});
var ControlContext = import_react.createContext({ field: null });
var ignore = () => {};
function PasswordInput({ value, defaultValue, name, disabled, ...props }) {
	const field = useFieldControl();
	const controlId = useFieldControlId();
	const control = import_react.useMemo(() => ({
		field,
		value,
		defaultValue
	}), [
		field,
		value,
		defaultValue
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ControlContext.Provider, {
		value: control,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Root, {
			...props,
			value,
			defaultValue,
			name: name ?? field?.name,
			disabled: disabled || field?.disabled,
			controlId
		})
	});
}
function PasswordInputControl({ id, render, ...props }) {
	const { field, value, defaultValue } = import_react.useContext(ControlContext);
	const element = {
		...props,
		value,
		defaultValue,
		onChange: props.onChange ?? (value === void 0 ? void 0 : ignore),
		render: controlRender(field, "input", render)
	};
	return usePart(passwordInput, "control", { id }, element, "input");
}
var PasswordInputToggle = parts.Toggle;
//#endregion
//#region src/components/liquid-glass/glass-password-input.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-password-input.tsx";
/** What is guessed first, however it is dressed up (`P@ssw0rd`), and the year at the end. */
var KNOWN = /pass(?:wor[dt])?|qwert[yz]?|azerty|asdf(?:gh)?|letmein|welcome|admin|login|iloveyou|monkey|dragon|football|baseball|princess|sunshine|master|shadow|secret|hello/g;
var YEAR = /(?:19|20)\d\d/g;
var DRESSED = {
	"0": "o",
	"1": "i",
	"3": "e",
	"4": "a",
	"5": "s",
	"7": "t",
	"@": "a",
	$: "s"
};
/** Bits of guessing: under the first it is weak, under the second fair, under the third good. */
var STEPS = [
	32,
	52,
	64
];
/**
* How hard a password is to guess, 1 to 4, by a rule of thumb: every character counts for as many as
* it could have been, the ones inside a word for less, and what is guessed first or only goes on
* (`password`, `2024`, `aaaa`, `4321`) for next to nothing. It has no list of leaked passwords: that is
* a library's (zxcvbn) or your server's.
*/
function scorePassword(password) {
	if (!password) return 0;
	const plain = password.toLowerCase().replace(/[013457@$]/g, (sign) => DRESSED[sign]);
	const pool = (/[a-z]/.test(password) ? 26 : 0) + (/[A-Z]/.test(password) ? 26 : 0) + (/\d/.test(password) ? 10 : 0) + (/[^a-zA-Z\d]/.test(password) ? 33 : 0);
	const known = /* @__PURE__ */ new Set();
	let bits = 0;
	for (const found of [...plain.matchAll(KNOWN), ...password.matchAll(YEAR)]) {
		bits += 6;
		for (let i = 0; i < found[0].length; i++) known.add(found.index + i);
	}
	let last = 0;
	for (let i = 0; i < password.length; i++) {
		const step = password.charCodeAt(i) - (i ? password.charCodeAt(i - 1) : 0);
		const goesOn = i > 0 && (step === 0 || Math.abs(step) === 1 && step === last);
		last = step;
		if (known.has(i)) continue;
		bits += goesOn ? .5 : /[a-z]/.test(password[i]) && /[a-z]/i.test(password[i - 1] ?? "") ? 3 : Math.log2(pool);
	}
	return password.length < 8 ? 1 : 1 + STEPS.filter((step) => bits >= step).length;
}
var WORDS = [
	"Weak",
	"Fair",
	"Good",
	"Strong"
];
var TONES = [
	"red",
	"orange",
	"green",
	"green"
];
var passes = ({ test }, password) => typeof test === "function" ? test(password) : password.search(test) >= 0;
/** How long they all take, how long one of them (ms), and past how many letters they are simply there. */
var TURN = {
	all: 200,
	one: 90,
	most: 64
};
/**
* The letters of a field that has just been shown come out of its dots, one after another; `back` plays
* it the other way, from wherever it is. The field has its new text already, unseen for as long as this
* takes: both texts lie over it, letter for letter where the browser sets them. They are in a closed
* shadow tree, so that nothing that reads the page (a recorder of sessions) finds a password in it.
*/
function turnLetters(input, onEnd) {
	const text = input.value;
	const room = input.parentElement;
	if (!room || !text || text.length > TURN.most || matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
	const { fontFamily, fontSize, fontWeight, letterSpacing } = getComputedStyle(input);
	const tall = `${input.offsetHeight}px`;
	const make = (css, words = "") => {
		const el = document.createElement("span");
		Object.assign(el.style, css);
		el.textContent = words;
		return el;
	};
	const layer = make({
		position: "absolute",
		inset: "0",
		display: "flex",
		alignItems: "center",
		overflow: "clip",
		pointerEvents: "none"
	});
	layer.ariaHidden = "true";
	const line = make({
		position: "relative",
		width: "0",
		height: tall,
		lineHeight: tall,
		whiteSpace: "pre",
		translate: `${-input.scrollLeft}px`,
		fontFamily,
		fontSize,
		fontWeight,
		letterSpacing
	});
	layer.attachShadow({ mode: "closed" }).append(line);
	room.append(layer);
	/** Where each letter stands in the whole text, as letters or as dots. */
	const dots = { webkitTextSecurity: "disc" };
	const placesOf = (css) => {
		const whole = make({
			position: "absolute",
			insetInlineStart: "0",
			...css
		}, text);
		line.append(whole);
		const from = line.getBoundingClientRect().left;
		const range = document.createRange();
		const places = Array.from(text, (_, i) => {
			range.setStart(whole.firstChild, i);
			range.setEnd(whole.firstChild, i + 1);
			return range.getBoundingClientRect().left - from;
		});
		whole.remove();
		return places;
	};
	const letterAt = placesOf({});
	const dotAt = placesOf(dots);
	const gap = text.length > 1 ? (TURN.all - TURN.one) / (text.length - 1) : 0;
	const moves = Array.from(text, (letter, i) => [false, true].flatMap((dot) => {
		const el = make({
			position: "absolute",
			left: "0",
			...dot ? dots : {}
		}, letter);
		line.append(el);
		const delay = i * gap;
		const duration = dot ? TURN.one / 2 : TURN.one;
		return [el.animate({ translate: [`${dotAt[i]}px`, `${letterAt[i]}px`] }, {
			duration: TURN.all,
			easing: "cubic-bezier(0.2,0.8,0.2,1)",
			fill: "both"
		}), el.animate({
			opacity: dot ? [1, 0] : [0, 1],
			scale: dot ? [1, 1] : [.7, 1]
		}, {
			duration,
			delay,
			endDelay: TURN.all - duration - delay,
			fill: "both"
		})];
	})).flat();
	input.style.setProperty("-webkit-text-fill-color", "transparent");
	const stop = () => {
		input.removeEventListener("input", stop);
		layer.remove();
		input.style.removeProperty("-webkit-text-fill-color");
		onEnd();
	};
	moves[0].onfinish = stop;
	input.addEventListener("input", stop);
	return {
		back: () => moves.forEach((move) => move.reverse()),
		stop
	};
}
/** What stands under the field dims with it, whoever turned it off. */
var OFF = "[:has(input:disabled)>&]:opacity-40";
/** An eye whose upper lid comes down on its lower one: the two are one curve, turned over. It is open while the button around it is `data-visible`; shut, it stands a little higher, in the middle of what is left. */
var Eye = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "2",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("g", {
		className: `-translate-y-[3px] group-data-visible/eye:translate-y-0 ${LID}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M2.5 12c5 7.6 14 7.6 19 0" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 205,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: "M2.5 12c5-7.6 14-7.6 19 0",
				className: `origin-center -scale-y-100 group-data-visible/eye:scale-y-100 ${LID}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 206,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
				cx: "12",
				cy: "12",
				r: "2.6",
				className: "opacity-0 transition-opacity duration-150 group-data-visible/eye:opacity-100"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 207,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: "M12 17.7v3.2M5.8 15.6l-2.1 2.6M18.2 15.6l2.1 2.6",
				className: "transition-opacity duration-150 group-data-visible/eye:opacity-0"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 208,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 204,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 203,
	columnNumber: 3
}, void 0);
var LID = `transition-[scale,translate] ${EASE}`;
function GlassPasswordInput({ strength = false, score = scorePassword, strengthLabels = WORDS, strengthLabel = "Password strength", rules, metLabel = "met", unmetLabel = "not met", toggleLabel = "Show password", capsLockLabel = "Caps Lock is on", value: given, defaultValue, onValueChange, visible, defaultVisible, onVisibleChange, autoComplete = strength || rules ? "new-password" : void 0, name, form, required, disabled, readOnly, controller, size = "md", surface, shake, className = "", inputClassName = "", "aria-describedby": describedBy, onInvalid, ...rest }) {
	const value = given === null ? "" : given;
	const [own] = (0, import_react.useState)(createPasswordInputController);
	const field = controller ?? own;
	const host = (0, import_react.useRef)(null);
	const input = () => host.current?.querySelector("input");
	const id = (0, import_react.useId)();
	const [typed, setTyped] = (0, import_react.useState)(defaultValue ?? "");
	const text = value ?? typed;
	(0, import_react.useEffect)(() => {
		const now = field.getValue() ?? "";
		if (now !== typed) setTyped(now);
	});
	const broken = text ? rules?.find((rule) => !passes(rule, text))?.label : void 0;
	(0, import_react.useLayoutEffect)(() => {
		const el = host.current?.querySelector("input");
		if (!el) return;
		const was = el.validity.customError;
		el.setCustomValidity(broken ?? "");
		if (was !== el.validity.customError) tellForm(el, "change");
	}, [broken]);
	const [wrong, setWrong] = (0, import_react.useState)(false);
	if (wrong && !broken) setWrong(false);
	const turn = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => () => turn.current?.stop(), []);
	const level = strength ? Math.min(4, Math.max(0, Math.round(score(text)) || 0)) : 0;
	const word = level ? strengthLabels[level - 1] : "";
	const [said, setSaid] = (0, import_react.useState)("");
	const heard = (0, import_react.useRef)(word);
	(0, import_react.useEffect)(() => {
		if (word === heard.current) return;
		const timer = setTimeout(() => {
			heard.current = word;
			setSaid(word && `${strengthLabel}: ${word}`);
		}, 1e3);
		return () => clearTimeout(timer);
	}, [word, strengthLabel]);
	const width = `${upTo(className, "w-72", "w-72")} ${noContent(className, "[--glass-own:18rem]")}`;
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : TEXTAREA_SIZES[size].corners;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `@container/password inline-grid ${ownHeight(className) ? "shrink-0" : ""} grid-cols-[minmax(0,1fr)] align-top ${corners} ${width} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PasswordInput, {
				value,
				defaultValue,
				visible,
				defaultVisible,
				autoComplete,
				name,
				form,
				required,
				disabled,
				readOnly,
				controller: field,
				onValueChange: (next, details) => {
					onValueChange?.(next, details);
					queueMicrotask(() => setTyped(field.getValue()));
				},
				onVisibleChange: (next, details) => {
					onVisibleChange?.(next, details);
					const el = input();
					const was = el?.type;
					if (!el || details.reason !== "toggle-press" && details.reason !== "imperative") return turn.current?.stop();
					queueMicrotask(() => {
						if (el.type === was) return;
						if (turn.current) return turn.current.back();
						turn.current = turnLetters(el, () => turn.current = null);
						if (!next) turn.current?.back();
					});
				},
				render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroup, {
					ref: host,
					size,
					disabled,
					surface,
					shake,
					className: "w-full rounded-[inherit]"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 318,
					columnNumber: 17
				}, this),
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PasswordInputControl, {
					...rest,
					"aria-invalid": wrong || void 0,
					"aria-describedby": [describedBy, rules && `${id}rules`].filter(Boolean).join(" ") || void 0,
					onInvalid: (event) => {
						onInvalid?.(event);
						if (!broken) return;
						setWrong(true);
						if (event.defaultPrevented) return;
						event.preventDefault();
						if (!document.activeElement?.matches(":invalid")) event.currentTarget.focus();
					},
					render: (props, state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "relative flex h-full min-w-0 flex-1 items-center",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TypedInput, {
							...props,
							className: `h-[1lh] w-full placeholder-shown:text-ellipsis [&::-ms-clear]:hidden [&::-ms-reveal]:hidden ${INPUT_TEXT} ${inputClassName}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 337,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 336,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `-ms-2 grid shrink-0 transition-[grid-template-columns,opacity] ${EASE} ${state.capsLock ? "grid-cols-[1fr]" : "grid-cols-[0fr] opacity-0"}`,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "min-w-0 overflow-clip",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								"aria-hidden": true,
								className: `flex items-center gap-1 ps-2 text-[13px] whitespace-nowrap ${QUIET_ON_GLASS}`,
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									className: "shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M12 3.5 4.5 11H9v4.5h6V11h4.5zM9 20h6" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 344,
										columnNumber: 23
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 343,
									columnNumber: 21
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "@max-[20rem]/password:hidden",
									children: capsLockLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 346,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 342,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 341,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							role: "status",
							className: "sr-only",
							children: state.capsLock ? capsLockLabel : ""
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 349,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 340,
						columnNumber: 15
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 334,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 320,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PasswordInputToggle, {
					"aria-label": toggleLabel,
					render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupButton, { className: "group/eye px-0" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 356,
						columnNumber: 63
					}, this),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Eye, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 357,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 356,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 297,
				columnNumber: 7
			}, this),
			strength && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `mt-2.5 flex items-center gap-3 px-4 ${OFF}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						role: "meter",
						"aria-label": strengthLabel,
						"aria-valuemin": 0,
						"aria-valuemax": 4,
						"aria-valuenow": level,
						"aria-valuetext": word || void 0,
						className: "flex h-1.5 min-w-0 flex-1 gap-0.5 overflow-clip rounded-full",
						children: strengthLabels.map((_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `flex-1 bg-current/10 text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!`,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								style: { transitionDelay: i < level ? `${i * 40}ms` : void 0 },
								className: `block h-full origin-left transition-[scale,background-color] rtl:origin-right duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${i < level ? "" : "scale-x-0"} ${TONE[TONES[Math.max(level, 1) - 1]].solid}`
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 367,
								columnNumber: 17
							}, this)
						}, i, false, {
							fileName: _jsxFileName,
							lineNumber: 366,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 364,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: `grid justify-items-end text-[13px] leading-5 font-medium *:col-start-1 *:row-start-1 ${TONE[TONES[Math.max(level, 1) - 1]].text}`,
						children: [strengthLabels.map((label) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "invisible",
							children: label
						}, label, false, {
							fileName: _jsxFileName,
							lineNumber: 377,
							columnNumber: 15
						}, this)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: word }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 382,
							columnNumber: 15
						}, this) }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 381,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 375,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						role: "status",
						className: "sr-only",
						children: said
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 385,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 362,
				columnNumber: 9
			}, this),
			rules && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
				id: `${id}rules`,
				className: `not-prose mt-2.5 grid gap-1.5 px-4 text-[13px] leading-5 ${OFF}`,
				children: rules.map((rule) => {
					const met = passes(rule, text);
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
						className: `flex items-start gap-2 transition-colors duration-150 ${met ? "text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!" : wrong ? TONE.red.text : "text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!"}`,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
							"aria-hidden": true,
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.4",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							className: "mt-0.5 size-4 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
								cx: "12",
								cy: "12",
								r: "8.25",
								className: `transition-opacity duration-150 ${met ? "opacity-0" : "opacity-60"}`
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 398,
								columnNumber: 19
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
								d: "m5 12.5 4.5 4.5L19 7.5",
								pathLength: 1,
								strokeDasharray: 1,
								className: `[transition:stroke-dashoffset_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-reduce:[transition:opacity_.15s_ease-out] ${TONE.green.text} ${met ? "[stroke-dashoffset:0]" : "opacity-0 [stroke-dashoffset:1]"}`
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 400,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 397,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [rule.label, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "sr-only",
							children: [", ", met ? metLabel : unmetLabel]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 404,
							columnNumber: 19
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 402,
							columnNumber: 17
						}, this)]
					}, rule.label, true, {
						fileName: _jsxFileName,
						lineNumber: 396,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 392,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 296,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassPasswordInput as t };
