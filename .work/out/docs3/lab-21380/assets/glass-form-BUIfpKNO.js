import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as require_react_dom } from "./index-D1FPASuO.js";
import { G as TONE, g as Glyph, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { l as followGlass, o as GlassSwap } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { r as GlassAlert } from "./glass-alert-ZK55O8LC.js";
import { l as fieldWidth, r as GlassFieldFormContext } from "./glass-field-BgcIQb0E.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
//#region src/components/liquid-glass/glass-form.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-form.tsx";
var IDLE = {
	state: "idle",
	said: null,
	failed: false
};
var FormContext = (0, import_react.createContext)(IDLE);
var FOCUSABLE = "input:not([type=hidden]), textarea, select, button, [tabindex=\"0\"]";
/** Puts the focus on the control of this field: the one that is wrong, or what in it takes the focus (a radio of a group). */
function focusField(field) {
	const control = field?.querySelector("[aria-invalid=\"true\"]") ?? field;
	(control?.matches(FOCUSABLE) ? control : control?.querySelector(FOCUSABLE))?.focus();
}
var WRONG = "[data-slot=\"field\"][data-invalid]";
/** Nobody has the focus: what had it was taken away or turned off. */
var nowhere = () => !document.activeElement || document.activeElement === document.body;
function valuesOf(form, submitter) {
	const data = new FormData(form, submitter);
	const entry = (name) => {
		const all = data.getAll(name);
		return [name, all.length > 1 ? all : all[0]];
	};
	return Object.fromEntries(Array.from(new Set(data.keys()), entry));
}
/** `{ name: message }`, or null for anything else (an Error, a Response, nothing). */
function errorsOf(answer) {
	if (typeof answer !== "object" || answer === null || ![Object.prototype, null].includes(Object.getPrototypeOf(answer))) return null;
	const said = Object.entries(answer).filter(([, message]) => message);
	return said.length ? Object.fromEntries(said) : null;
}
function GlassForm({ children, onSubmit, onSubmitError, onReset, onInput, summary, className = "", ...rest }) {
	const [errors, setErrors] = (0, import_react.useState)({});
	const [status, setStatus] = (0, import_react.useState)(IDLE);
	const form = (0, import_react.useRef)(null);
	const running = (0, import_react.useRef)(0);
	const count = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => () => void (running.current = 0), []);
	const answer = (said, failed = false) => {
		running.current = 0;
		const fields = new Map(Array.from(form.current?.querySelectorAll("[data-slot=\"field\"][data-name]") ?? [], (field) => [field.dataset.name, field]));
		const whole = said && Object.entries(said).filter(([name]) => !fields.has(name));
		const show = () => {
			setErrors(said ?? {});
			setStatus({
				state: said || failed ? "idle" : "sent",
				said: whole?.length ? whole.map(([name, message]) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block",
					children: message
				}, name, false, {
					fileName: _jsxFileName,
					lineNumber: 140,
					columnNumber: 113
				}, this)) : null,
				failed
			});
		};
		if (!said) return show();
		const here = nowhere() || !!form.current?.contains(document.activeElement);
		if (here) for (const name of Object.keys(said)) {
			const field = fields.get(name);
			(field?.querySelector("[data-glass-host]") ?? field)?.dispatchEvent(new Event("invalid"));
		}
		(0, import_react_dom.flushSync)(show);
		if (here) focusField(form.current?.querySelector(WRONG));
	};
	const left = (0, import_react.useRef)(null);
	const submit = (event) => {
		if (!onSubmit || event.target !== event.currentTarget) return;
		event.preventDefault();
		if (running.current) return;
		const id = running.current = ++count.current;
		const { submitter } = event.nativeEvent;
		let result;
		let waits = false;
		try {
			result = onSubmit(valuesOf(event.currentTarget, submitter), event);
			waits = typeof result?.then === "function";
			if (!waits && !errorsOf(result)) return answer(null);
		} catch (error) {
			result = Promise.reject(error);
		}
		setErrors({});
		setStatus({
			...IDLE,
			state: waits ? "pending" : "idle"
		});
		if (waits && document.activeElement?.closest("[data-slot=\"field\"]")) {
			submitter?.focus({ preventScroll: true });
			left.current = document.activeElement;
		}
		Promise.resolve(result).then((said) => id === running.current && answer(errorsOf(said)), (error) => {
			if (id !== running.current) return;
			const said = errorsOf(error);
			answer(said, !said);
			if (!said) onSubmitError?.(error);
		});
	};
	const clear = (0, import_react.useCallback)((name) => setErrors(({ [name]: _, ...others }) => others), []);
	const pending = status.state === "pending";
	(0, import_react.useEffect)(() => {
		if (pending) return;
		if (left.current && nowhere()) left.current.focus({ preventScroll: true });
		left.current = null;
	}, [pending]);
	const around = (0, import_react.useMemo)(() => ({
		errors,
		pending,
		clear
	}), [
		errors,
		pending,
		clear
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
		ref: form,
		"aria-busy": pending || void 0,
		onSubmit: submit,
		onReset: (event) => {
			onReset?.(event);
			if (event.defaultPrevented || event.target !== event.currentTarget) return;
			running.current = 0;
			setErrors({});
			setStatus(IDLE);
		},
		onInput: (event) => {
			onInput?.(event);
			if (status.state === "sent") setStatus(IDLE);
		},
		className: `flex ${fieldWidth(className)} flex-col gap-6 ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldFormContext.Provider, {
			value: around,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FormContext.Provider, {
				value: status,
				children: [summary && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Summary, { heading: summary }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 225,
					columnNumber: 23
				}, this), children]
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
		lineNumber: 204,
		columnNumber: 5
	}, this);
}
/** Everything that is wrong, over the fields. It reads what the fields say, so it never says anything else, and a line goes as its field is put right. */
function Summary({ heading }) {
	const id = (0, import_react.useId)();
	const mark = (0, import_react.useRef)(null);
	const [wrong, setWrong] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const form = mark.current?.closest("form");
		if (!form) return;
		const read = () => {
			const next = Array.from(form.querySelectorAll(WRONG), (field) => ({
				field,
				label: (field.querySelector("label > :first-child") ?? field.querySelector("label"))?.textContent ?? "",
				message: field.querySelector("[data-slot=\"field-error\"]")?.textContent ?? field.querySelector(":invalid")?.validationMessage ?? ""
			}));
			setWrong((before) => before.length === next.length && next.every((w, i) => w.field === before[i].field && w.message === before[i].message) ? before : next);
		};
		const watch = new MutationObserver(read);
		watch.observe(form, {
			subtree: true,
			childList: true,
			characterData: true,
			attributeFilter: ["data-invalid"]
		});
		return () => watch.disconnect();
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		const form = mark.current?.closest("form");
		if (form) followGlass(form);
	}, [wrong.length]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: mark,
		hidden: true
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 264,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlert, {
		tone: "red",
		role: "group",
		"aria-labelledby": id,
		open: wrong.length > 0,
		title: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			id,
			children: heading
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 266,
			columnNumber: 95
		}, this),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: wrong.map(({ field, label, message }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
			type: "button",
			onClick: () => focusField(field),
			className: `cursor-pointer rounded-[6px] py-0.5 text-start underline-offset-2 hover:underline ${FOCUS}`,
			children: [label && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "font-medium",
				children: [label, ": "]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 272,
				columnNumber: 27
			}, this), message]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 271,
			columnNumber: 15
		}, this) }, i, false, {
			fileName: _jsxFileName,
			lineNumber: 269,
			columnNumber: 13
		}, this)) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 267,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 266,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 262,
		columnNumber: 5
	}, this);
}
var Spinner = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
	size: "sm",
	label: ""
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 283,
	columnNumber: 23
}, void 0);
/** What the button says: letter by letter, as every glass button's label changes. (An element of its own: the GlassSwap around a button's label sees it stay the same.) */
function Words({ idle, pending, sent }) {
	const { state: own } = (0, import_react.useContext)(FormContext);
	const state = (0, import_react_dom.useFormStatus)().pending ? "pending" : own;
	const row = "col-start-1 row-start-1 inline-flex items-center gap-2";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "grid place-items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `invisible ${row}`,
				children: idle
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 293,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `invisible ${row}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Spinner, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 294,
					columnNumber: 56
				}, this), pending]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 294,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `invisible ${row}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Spinner, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 295,
					columnNumber: 56
				}, this), sent]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 295,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: row,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: [state === "pending" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Spinner, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 298,
					columnNumber: 34
				}, this) : state === "sent" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "check" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 298,
					columnNumber: 67
				}, this) : null, state === "pending" ? pending : state === "sent" ? sent : idle] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 297,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 296,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 291,
		columnNumber: 5
	}, this);
}
/** The button that sends the form: Apple's blue, unless you bring a `bg-*` of your own or `material="clear"`. */
function GlassFormSubmit({ children = "Submit", pendingLabel = "Sending", successLabel = "Sent", material = "tinted", className = "", onClick, ...rest }) {
	const { state: own } = (0, import_react.useContext)(FormContext);
	const state = (0, import_react_dom.useFormStatus)().pending ? "pending" : own;
	const pending = state === "pending";
	const colour = material === "tinted" && !/(^|\s)!?bg-/.test(className) ? TONE.blue.solid : "";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
		type: "submit",
		material,
		"aria-busy": pending || void 0,
		onClick: (event, details) => pending ? event.preventDefault() : onClick?.(event, details),
		className: `${colour} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Words, {
			idle: children,
			pending: pendingLabel,
			sent: successLabel
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 323,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 314,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		role: "status",
		className: "sr-only",
		children: pending ? pendingLabel : state === "sent" ? successLabel : ""
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 325,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 313,
		columnNumber: 5
	}, this);
}
/** Puts every field back to its first value and takes the messages away. */
function GlassFormReset({ children = "Reset", disabled, ...rest }) {
	const { state } = (0, import_react.useContext)(FormContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
		type: "reset",
		disabled: disabled || state === "pending",
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 336,
		columnNumber: 5
	}, this);
}
/** One line about the form as a whole: that it was sent, or why it was not. It takes no room while it has nothing to say. */
function GlassFormMessage({ children, tone = "red", sent, failed = "That did not work. Try again.", className = "", ...rest }) {
	const status = (0, import_react.useContext)(FormContext);
	const own = children !== void 0 && children !== null && children !== false;
	const red = own ? tone === "red" && children : status.said ?? (status.failed && failed);
	const green = own ? tone === "green" && children : status.state === "sent" && sent;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `text-sm leading-5 text-pretty ${red || green ? "" : "sr-only"} ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			role: "alert",
			className: TONE.red.text,
			children: red && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-glass-in": "",
				className: "block",
				children: red
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 352,
				columnNumber: 17
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 351,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			role: "status",
			className: TONE.green.text,
			children: green && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-glass-in": "",
				className: "block",
				children: green
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 355,
				columnNumber: 19
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 354,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 350,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassFormSubmit as i, GlassFormMessage as n, GlassFormReset as r, GlassForm as t };
