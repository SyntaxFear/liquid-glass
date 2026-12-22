import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { l as isApple, n as ariaKeyshortcuts, o as formatShortcut } from "./platform-CvsGJywT.js";
import { M as PLATE, y as INK } from "./glass-parts-DyUxHPok.js";
//#region src/components/liquid-glass/glass-kbd.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-kbd.tsx";
var SIZE = {
	sm: {
		cap: "h-5 min-w-5 rounded-[6px] text-xs",
		word: "px-1"
	},
	md: {
		cap: "h-6 min-w-6 rounded-[7px] text-[13px]",
		word: "px-1.5"
	}
};
/** A cap: one small plate. Down, it is darker and a pixel lower, and its shadow is gone. */
var CAP = `inline-grid place-items-center leading-none font-medium transition-[translate,box-shadow,background-color] duration-150 ease-out data-down:bg-current/15! data-down:shadow-none motion-safe:data-down:translate-y-px ${PLATE} ${INK}`;
var noChange = () => () => {};
/** The names of the keys, as `KeyboardEvent` has them; and how each is written, and said. */
var namesOf = (keys, apple) => keys.split("+").flatMap((key) => key ? ariaKeyshortcuts(key, apple) : []);
var written = (name, apple) => formatShortcut(name, apple || name.startsWith("Arrow")).slice(1, -1);
var said = (name, apple) => apple && name === "Meta" ? "Command" : apple && name === "Alt" ? "Option" : name.replace(/^Arrow(.*)/, "$1 arrow").replace(/^Page/, "Page ");
/** The keys whose sign Shift changes, by where they are: held with it, they are still the same cap. */
var MARKS = {
	Slash: "/",
	Comma: ",",
	Period: ".",
	Semicolon: ";",
	Quote: "'",
	BracketLeft: "[",
	BracketRight: "]",
	Backslash: "\\",
	Minus: "-",
	Equal: "=",
	Backquote: "`"
};
/** Which of these keys are held now, as their names. */
function useHeld(names, on) {
	const [held, setHeld] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!on) return;
		const down = /* @__PURE__ */ new Map();
		const show = () => setHeld([...down.values()].join(" "));
		const press = (event) => {
			if (!event.key) return;
			const typed = event.key === " " ? "Space" : event.key.length === 1 ? event.key.toUpperCase() : event.key;
			const name = names.split(" ").find((one) => one === typed || event.code === `Key${one}` || event.code === `Digit${one}` || MARKS[event.code] === one);
			if (!name || down.has(event.code)) return;
			down.set(event.code, name);
			show();
		};
		const release = (event) => {
			if (event.key === "Meta") down.clear();
			else down.delete(event.code);
			show();
		};
		const clear = () => {
			down.clear();
			show();
		};
		const options = {
			capture: true,
			passive: true
		};
		addEventListener("keydown", press, options);
		addEventListener("keyup", release, options);
		addEventListener("blur", clear);
		return () => {
			removeEventListener("keydown", press, options);
			removeEventListener("keyup", release, options);
			removeEventListener("blur", clear);
			setHeld("");
		};
	}, [names, on]);
	return held.split(" ");
}
/** One cap. A sign (⌘, ⇧, an arrow) is drawn small in every font: a little larger, it is as tall as a letter. */
function Cap({ size, down = false, children, ...rest }) {
	const { cap, word } = SIZE[size];
	const text = typeof children === "string" ? children : "";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("kbd", {
		"data-down": down ? "" : void 0,
		className: `not-prose font-sans ${CAP} ${cap} ${text.length === 1 ? "" : word}`,
		...rest,
		children: /[\u2190-\u2bff]/.test(text) ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "text-[1.2em]",
			children: text
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 106,
			columnNumber: 39
		}, this) : children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 105,
		columnNumber: 5
	}, this);
}
/** Run by the browser as it reads the page, on the element it is written in. */
var WHOSE = `if(/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent))document.currentScript.parentNode.dataset.apple=''`;
function GlassKbd({ keys = "", children, size = "md", listen = false, label, className = "", ...rest }) {
	const apple = (0, import_react.useSyncExternalStore)(noChange, isApple, () => null);
	const held = useHeld(namesOf(keys, !!apple).join(" "), listen && !!keys);
	const caps = (on) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "sr-only",
		children: label ?? namesOf(keys, on).map((name) => said(name, on)).join(" ")
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 120,
		columnNumber: 7
	}, this), namesOf(keys, on).map((name, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Cap, {
		"aria-hidden": true,
		size,
		down: held.includes(name),
		children: written(name, on)
	}, i, false, {
		fileName: _jsxFileName,
		lineNumber: 122,
		columnNumber: 9
	}, this))] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 119,
		columnNumber: 5
	}, this);
	const both = apple === null && [true, false].map((on) => namesOf(keys, on).map((name) => written(name, on)).join());
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("kbd", {
		dir: keys ? "ltr" : void 0,
		suppressHydrationWarning: true,
		className: `not-prose relative inline-flex items-center gap-[3px] align-middle font-sans select-none ${className}`,
		...rest,
		children: !keys ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Cap, {
			size,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 133,
			columnNumber: 9
		}, this) : both && both[0] !== both[1] ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("script", { dangerouslySetInnerHTML: { __html: WHOSE } }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 137,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "hidden in-data-apple:contents",
				children: caps(true)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 138,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "contents in-data-apple:hidden",
				children: caps(false)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 139,
				columnNumber: 11
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 135,
			columnNumber: 9
		}, this) : caps(!!apple)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 131,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassKbd as t };
