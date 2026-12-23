import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { d as FOCUS_INSIDE, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { a as GlassStyles, o as GlassSwap } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton, r as BUTTON_SQUARE } from "./glass-button-CZIWlU7M.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
//#region src/components/liquid-glass/glass-copy-button.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-copy-button.tsx";
/** A value that takes longer than this to come (ms) is waited for with a spinner. */
var PATIENCE = 200;
/** The old way, for a page the clipboard API is not open to: a field is filled, selected and copied, where the button stands (in a dialog, nothing outside it can be selected). */
function copyByCommand(text, button) {
	const field = document.createElement("textarea");
	field.value = text;
	field.readOnly = true;
	field.style.cssText = "position:fixed;inset:0 auto auto 0;width:1px;height:1px;padding:0;border:0;opacity:0;font-size:16px";
	const focused = document.activeElement;
	button.after(field);
	field.select();
	field.setSelectionRange(0, text.length);
	const done = document.execCommand("copy");
	field.remove();
	if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
	if (!done) throw new Error("The browser did not copy the text.");
}
async function copy(made, button) {
	const clipboard = navigator.clipboard;
	if (typeof made !== "string" && clipboard?.write && typeof ClipboardItem !== "undefined") {
		const blob = made.then((text) => new Blob([text], { type: "text/plain" }));
		blob.catch(() => {});
		try {
			await clipboard.write([new ClipboardItem({ "text/plain": blob })]);
			return await made;
		} catch {}
	}
	const text = await made;
	try {
		if (!clipboard) throw new Error("No clipboard here.");
		await clipboard.writeText(text);
	} catch {
		copyByCommand(text, button);
	}
	return text;
}
var Look = (0, import_react.createContext)({
	said: "idle",
	iconOnly: false,
	labels: {
		idle: "",
		busy: "",
		copied: "",
		failed: ""
	}
});
function Mark() {
	const { said } = (0, import_react.useContext)(Look);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: said === "copied" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"data-glass-draw": "",
		className: "inline-flex shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "check" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 114,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 113,
		columnNumber: 9
	}, this) : said === "busy" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
		size: "sm",
		label: ""
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 117,
		columnNumber: 9
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: said === "failed" ? "error" : "copy" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 119,
		columnNumber: 9
	}, this) }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 110,
		columnNumber: 5
	}, this);
}
/** The icon and the word. (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
	const { said, iconOnly, labels } = (0, import_react.useContext)(Look);
	if (iconOnly) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 128,
		columnNumber: 24
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "grid gap-[inherit] *:col-start-1 *:row-start-1",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "flex items-center justify-center gap-[inherit]",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 132,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: labels[said] }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 134,
				columnNumber: 11
			}, this) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 133,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 131,
			columnNumber: 7
		}, this), [labels.idle, labels.copied].map((words, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "invisible flex h-0 items-center gap-[inherit]",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "copy" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 140,
				columnNumber: 11
			}, this), words]
		}, i, true, {
			fileName: _jsxFileName,
			lineNumber: 139,
			columnNumber: 9
		}, this))]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 130,
		columnNumber: 5
	}, this);
}
/**
* The text itself, pressed: a word of the sentence, as large as the text and wrapping with it. It is no `<button>`:
* a browser lays one out as a block of its own, and what follows a long text would stand beside that block and
* not after the last word.
*/
function Word({ disabled, type: _, className = "", onKeyDown, onKeyUp, onClick, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		role: "button",
		tabIndex: disabled ? void 0 : 0,
		"aria-disabled": disabled || void 0,
		"data-glass-pick": "",
		onClick: (event) => {
			if (!disabled) onClick?.(event);
			event.preventDefault();
		},
		onKeyDown: (event) => {
			onKeyDown?.(event);
			if (event.defaultPrevented || disabled || event.key !== "Enter" && event.key !== " ") return;
			event.preventDefault();
			if (event.key === "Enter" && !event.repeat) event.currentTarget.click();
		},
		onKeyUp: (event) => {
			onKeyUp?.(event);
			if (!event.defaultPrevented && !disabled && event.key === " ") event.currentTarget.click();
		},
		className: `-mx-1 cursor-pointer rounded-[0.5em] px-1 font-medium wrap-anywhere transition-[background-color] duration-150 hover:bg-current/10 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:bg-transparent [&_svg]:size-[0.9em]! ${FOCUS_INSIDE} focus-visible:outline-offset-0! ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 155,
		columnNumber: 5
	}, this);
}
function GlassCopyButton({ value, variant = "glass", label = "Copy", copiedLabel = "Copied", errorLabel = "Not copied", iconOnly = false, children, size = "md", resetAfter = 2e3, onCopied, onCopyError, onClick, material, surface, tint, pull, tempo, className = "", ...rest }) {
	const [said, setSaid] = (0, import_react.useState)("idle");
	const alive = (0, import_react.useRef)(true);
	const running = (0, import_react.useRef)(false);
	const timer = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		alive.current = true;
		return () => {
			alive.current = false;
			clearTimeout(timer.current);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		clearTimeout(timer.current);
		setSaid("idle");
	}, [typeof value === "string" ? value : null]);
	const press = (event) => {
		onClick?.(event);
		if (event.defaultPrevented || running.current) return;
		const button = event.currentTarget;
		running.current = true;
		clearTimeout(timer.current);
		const say = (what) => {
			running.current = false;
			if (!alive.current) return;
			clearTimeout(timer.current);
			setSaid(what);
			if (resetAfter > 0 && resetAfter < Infinity) timer.current = window.setTimeout(() => setSaid("idle"), resetAfter);
		};
		(async () => {
			const made = typeof value === "function" ? value() : value;
			if (typeof made !== "string") timer.current = window.setTimeout(() => setSaid("busy"), PATIENCE);
			return copy(made, button);
		})().then((text) => {
			say("copied");
			onCopied?.(text);
		}, (error) => {
			say("failed");
			onCopyError?.(error);
		});
	};
	const labels = {
		idle: label,
		busy: label,
		copied: copiedLabel,
		failed: errorLabel
	};
	const common = {
		type: "button",
		"aria-busy": said === "busy" || void 0,
		"data-state": said,
		onClick: press,
		...rest
	};
	const named = {
		"aria-label": label,
		...common
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Look.Provider, {
		value: {
			said,
			iconOnly,
			labels
		},
		children: [variant === "glass" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size,
			material,
			surface,
			tint,
			pull,
			tempo,
			className: `${iconOnly ? BUTTON_SQUARE[size] : ""} ${className}`,
			...named,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 261,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 260,
			columnNumber: 9
		}, this) : variant === "soft" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
			size,
			iconOnly,
			"data-glass-tempo": tempo,
			className,
			...named,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 265,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 266,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 264,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Word, {
			"data-glass-tempo": tempo,
			className,
			...common,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 270,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"data-label": `${label} `,
					className: "sr-only before:content-[attr(data-label)]"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 272,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("bdi", { children: children ?? (typeof value === "string" ? value : null) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 274,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "ms-1.5 inline-flex align-[-0.08em] opacity-60",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 277,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 276,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 269,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			role: "status",
			className: "sr-only fixed! select-none",
			children: said === "copied" ? copiedLabel : said === "failed" ? errorLabel : ""
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 281,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 258,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassCopyButton as t };
