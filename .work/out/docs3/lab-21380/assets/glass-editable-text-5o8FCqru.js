import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { F as QUIET, Vt as useValue, b as INPUT_SHAKE, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { o as INPUT_ERROR, s as INPUT_GLASS, t as ErrorPill } from "./glass-input-DF8dWODo.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
//#region src/components/liquid-glass/glass-editable-text.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-editable-text.tsx";
/** The field over the text, in the same font and on the same lines. (A pixel wider, or a text as wide as its box could break a word sooner than the box did.) */
var OVER = "absolute top-0 block h-full w-[calc(100%+1px)] resize-none overflow-hidden border-0 bg-transparent p-0 [font:inherit] [letter-spacing:inherit] [word-spacing:inherit] [text-align:inherit] [text-indent:inherit] [text-transform:inherit] [text-wrap-style:inherit] text-inherit outline-none placeholder:text-current placeholder:opacity-50";
/** What lies under the text: 12 px before it, 6 over and under it, and after it the pencil's room. */
var GROUND = "absolute -inset-y-1.5 end-0 -z-1 rounded-[20px]";
/** How the glass comes in round the letters and goes: Tooltip's spring, a shorter way, since this may be as wide as the page. */
var COMES = "[transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] starting:scale-x-[0.985] starting:scale-y-[0.8] starting:opacity-0";
/** The glass of a field of one line, however many lines there are: its rim and its shadow do not grow with them. */
var SHADE = 40;
/** How long the glass takes to go (ms). */
var LEAVE = 150;
/** Which letter of a text lies at a point of the window. */
function letterAt(el, x, y) {
	const spot = document.caretPositionFromPoint?.(x, y);
	const range = spot ? null : document.caretRangeFromPoint?.(x, y);
	const node = spot?.offsetNode ?? range?.startContainer;
	return node?.nodeType === Node.TEXT_NODE && el.contains(node) ? spot?.offset ?? range?.startOffset ?? 0 : el.textContent?.length ?? 0;
}
var isPromise = (value) => typeof value?.then === "function";
function GlassEditableText({ value, defaultValue = "", onValueChange, onSave, as = "span", multiline = false, submitOnBlur = true, required = false, maxLength, placeholder = "Add text", editing: given, defaultEditing = false, onEditingChange, disabled = false, label = "Text", editLabel = "Edit", pendingLabel = "Saving", errorLabel = "Could not save", className = "", onClick, ...rest }) {
	const id = (0, import_react.useId)();
	const [saved, setSaved] = useValue(value, defaultValue, onValueChange);
	const [asked, setEditing] = useValue(given, defaultEditing, onEditingChange);
	/** What is written, or what was when it could not be saved; null when that is what is saved. */
	const [draft, setDraft] = (0, import_react.useState)(null);
	/** The new text on its way. */
	const [pending, setPending] = (0, import_react.useState)(null);
	const [wrong, setWrong] = (0, import_react.useState)(null);
	const editing = asked && !disabled && pending === null;
	const shown = (editing ? draft : pending) ?? saved;
	const body = (0, import_react.useRef)(null);
	const words = (0, import_react.useRef)(null);
	const field = (0, import_react.useRef)(null);
	const pencil = (0, import_react.useRef)(null);
	/** Where the caret goes; null: the whole text is marked. */
	const caret = (0, import_react.useRef)(null);
	/** Ended from the keyboard: the focus goes to the pencil. */
	const back = (0, import_react.useRef)(false);
	/** Still on the page: a late answer is not heard once it has gone. */
	const here = (0, import_react.useRef)(true);
	const surface = useGlassSurface(void 0, DEFAULT_SURFACE);
	(0, import_react.useEffect)(() => {
		here.current = true;
		return () => {
			here.current = false;
		};
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		if (editing) {
			const el = field.current;
			const at = caret.current;
			caret.current = null;
			el?.focus({ preventScroll: true });
			if (at === null) el?.select();
			else el?.setSelectionRange(at, at);
		} else if (back.current) {
			back.current = false;
			pencil.current?.focus({ preventScroll: true });
		}
	}, [editing]);
	(0, import_react.useEffect)(() => {
		if (!disabled || !asked) return;
		setDraft(null);
		setEditing(false);
	}, [
		disabled,
		asked,
		setEditing
	]);
	const [glass, setGlass] = (0, import_react.useState)(editing);
	if (editing && !glass) setGlass(true);
	(0, import_react.useEffect)(() => {
		if (editing || !glass) return;
		const gone = setTimeout(() => setGlass(false), LEAVE);
		return () => clearTimeout(gone);
	}, [editing, glass]);
	const ground = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		ground.current?.dispatchEvent(new Event("glass-measure"));
	}, [shown]);
	(0, import_react.useEffect)(() => {
		if (!wrong || wrong.leaving) return;
		const late = setTimeout(() => setWrong({
			...wrong,
			leaving: true
		}), INPUT_ERROR.hideAfter);
		return () => clearTimeout(late);
	}, [wrong]);
	const shake = () => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		body.current?.animate(INPUT_SHAKE.x.map((x) => ({
			transform: `translateX(${x}px)`,
			easing: INPUT_SHAKE.ease
		})), INPUT_SHAKE.ms);
	};
	const putBack = (byKey) => {
		setDraft(null);
		back.current = byKey;
		setEditing(false);
	};
	const fail = (text, error) => {
		if (!here.current) return;
		setPending(null);
		setDraft(text);
		setWrong({
			words: typeof errorLabel === "function" ? errorLabel(error) : errorLabel,
			leaving: false,
			key: Date.now()
		});
		shake();
	};
	const save = (byKey) => {
		const text = shown.trim();
		if (required && !text) {
			if (byKey) return shake();
			return putBack(false);
		}
		putBack(byKey);
		if (text === saved.trim()) return;
		try {
			const work = onSave?.(text);
			if (!isPromise(work)) return setSaved(text);
			setPending(text);
			work.then(() => {
				if (!here.current) return;
				setPending(null);
				setSaved(text);
			}, (error) => fail(text, error));
		} catch (error) {
			fail(text, error);
		}
	};
	const keys = (event) => {
		if (isComposing(event)) return;
		if (event.key === "Escape") {
			event.preventDefault();
			event.stopPropagation();
			putBack(true);
		} else if (event.key === "Enter" && (!multiline || event.metaKey || event.ctrlKey)) {
			event.preventDefault();
			save(true);
		}
	};
	const press = (event) => {
		onClick?.(event);
		if (event.defaultPrevented || disabled || editing || pending !== null) return;
		const marked = getSelection();
		if (marked && !marked.isCollapsed && event.currentTarget.contains(marked.anchorNode)) return;
		const onText = words.current?.contains(event.target);
		caret.current = onText && words.current && shown ? letterAt(words.current, event.clientX, event.clientY) : null;
		setWrong(null);
		setEditing(true);
	};
	const Tag = as;
	const named = /^h/.test(as) ? `${id}-words` : void 0;
	const most = /(^|\s)!?max-w-/.test(className) ? "" : "max-w-full";
	const centred = /(^|\s)!?text-center/.test(className);
	const start = centred ? "start-4" : "-start-3";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tag, {
		"aria-labelledby": named,
		...rest,
		className: `${as !== "span" ? "block" : /(^|\s)!?((max-)?w-|size-)/.test(className) ? "inline-block" : ""} ${most} ${className}`,
		onClick: press,
		"aria-busy": pending !== null || void 0,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			ref: body,
			className: `group/editable relative isolate inline-block max-w-full ${centred ? "px-7" : "pe-7"} ${wrong ? "z-10" : ""} ${disabled || editing ? "" : "cursor-text"}`,
			children: [
				glass && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					ref: ground,
					"aria-hidden": true,
					"data-glass-host": "",
					className: `${GROUND} ${start} ${INPUT_GLASS.fallback.clear} ${COMES} ${editing ? "" : "scale-x-[0.985]! scale-y-90! opacity-0! duration-150!"} motion-reduce:scale-100!`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
						surface,
						tint: INPUT_GLASS.tint,
						blur: INPUT_GLASS.blur,
						swell: false,
						optics: INPUT_GLASS.optics,
						restHeight: SHADE
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 277,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 275,
					columnNumber: 11
				}, this),
				!disabled && !editing && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `${GROUND} ${start} pointer-events-none bg-current/10 opacity-0 transition-opacity duration-150 group-hover/editable:pointer-events-auto group-hover/editable:opacity-100 group-has-[button:focus-visible]/editable:opacity-100 group-has-[button:focus-visible]/editable:outline-2 group-has-[button:focus-visible]/editable:outline-offset-2 group-has-[button:focus-visible]/editable:outline-[#3291FF] group-has-[button:focus-visible]/editable:outline-solid`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 282,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"data-glass-skip": glass ? "" : void 0,
					className: "relative block",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						ref: words,
						id: `${id}-words`,
						className: `block break-words whitespace-pre-wrap ${editing ? "invisible" : ""} ${shown ? "" : QUIET}`,
						children: [shown || placeholder, editing && shown.endsWith("\n") && "​"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 289,
						columnNumber: 11
					}, this), editing && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("textarea", {
						ref: field,
						"aria-label": label,
						"aria-required": required || void 0,
						"aria-invalid": required && !shown.trim() || void 0,
						rows: 1,
						value: shown,
						placeholder,
						maxLength,
						enterKeyHint: multiline ? void 0 : "done",
						onChange: ({ target }) => {
							if (!multiline && target.value.includes("\n")) {
								const [line, before] = [target.value, target.value.slice(0, target.selectionStart)].map((text) => text.replace(/\s*\n\s*/g, " "));
								target.value = line;
								target.setSelectionRange(before.length, before.length);
							}
							setDraft(target.value);
						},
						onKeyDown: keys,
						onBlur: (event) => {
							if (document.activeElement === event.target) return;
							if (submitOnBlur) save(false);
							else putBack(false);
						},
						className: `${OVER} ${centred ? "-start-[0.5px]" : "start-0"}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 295,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 288,
					columnNumber: 9
				}, this),
				!disabled && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `absolute end-0 top-0 grid h-[1lh] w-7 place-items-center transition-opacity duration-150 ${editing ? "invisible" : ""} ${pending !== null ? "" : "opacity-0 group-hover/editable:opacity-100 has-[:focus-visible]:opacity-100 pointer-coarse:opacity-100"}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						ref: pencil,
						size: "sm",
						variant: "bare",
						iconOnly: true,
						id: `${id}-edit`,
						"aria-label": editLabel,
						"aria-labelledby": `${id}-edit ${id}-words`,
						"aria-disabled": pending !== null || void 0,
						onKeyDown: (event) => {
							if (event.key !== "F2") return;
							event.preventDefault();
							event.currentTarget.click();
						},
						className: "outline-none! aria-disabled:cursor-default! aria-disabled:opacity-100! pointer-coarse:before:hidden [&_svg]:size-4!",
						children: pending !== null ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
							size: "sm",
							label: pendingLabel,
							delay: 150
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 344,
							columnNumber: 35
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "pencil" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 344,
							columnNumber: 97
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 328,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 326,
					columnNumber: 11
				}, this),
				wrong && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "absolute -start-3.5 top-full mt-3 w-max max-w-[min(20rem,calc(100vw-4rem))] text-start text-sm font-normal tracking-normal normal-case",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						role: "alert",
						className: "sr-only",
						children: wrong.words
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 351,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: "block",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorPill, {
							content: wrong.words,
							leaving: wrong.leaving,
							className: "inline-block rounded-[16px]! bg-[#f9e6e8]! whitespace-normal! dark:bg-[#40272c]!",
							onGone: () => setWrong(null)
						}, wrong.key, false, {
							fileName: _jsxFileName,
							lineNumber: 355,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 354,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 350,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 273,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 272,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassEditableText as t };
