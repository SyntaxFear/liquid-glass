import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { a as hasCaret, c as useFieldOptions, d as ComboboxChips, l as Combobox, m as ComboboxInput, t as GlassFieldList, u as ComboboxChip } from "./glass-field-list-DybdXOCI.js";
import { c as matchRanges } from "./typeahead-Beddo79X.js";
import { Ot as still, V as SLIDE, Vt as useValue } from "./glass-parts-DyUxHPok.js";
import { r as useComings, t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { s as INPUT_TEXT, t as GlassInputGroup } from "./glass-input-group-C9O75U5H.js";
import { i as MARKED, n as IN_FIELD, r as LINES } from "./glass-multi-select-C2YimAoh.js";
//#region src/components/liquid-glass/glass-tags-input.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-tags-input.tsx";
/** What stands between two words: a comma of any script, a semicolon, a line, a tab. */
var BETWEEN = /[,;\n\r\t\u060c\u3001\uff0c\uff1b]/;
var tidy = (text) => text.replace(/\s+/g, " ").trim();
/** One word, however it is written: `Night` is `night`, and `resume` is not `résumé`. */
var same = (a, b) => a.localeCompare(b, void 0, { sensitivity: "accent" }) === 0;
var NONE = [];
/** The chip that the arrow keys are at, and the one that is written in. */
var REACHED = "has-[>button[data-glass-chip-main]:focus]:bg-[#1e6ef4]! [[data-glass-tone]_&]:has-[>button[data-glass-chip-main]:focus]:text-white! has-[>button[data-glass-chip-main]:focus]:text-white! *:data-[glass-chip-main]:outline-none has-[input]:outline-2 has-[input]:outline-solid has-[input]:outline-[#3291FF]";
/** Without `suggestions` there is no list to tell of: the input is a plain one. */
var PlainInput = ({ value, role, "aria-autocomplete": _a, "aria-expanded": _e, "aria-controls": _c, "aria-haspopup": _h, ...props }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
	...props,
	defaultValue: value
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 89,
	columnNumber: 164
}, void 0);
function GlassTagsInput({ value, defaultValue, onValueChange, suggestions, validate, max, maxLabel = (most) => `No more than ${most}`, duplicateLabel = (tag) => `${tag} is already there`, editLabel = "Edit", removeLabel, announcement, placeholder, size = "md", disabled = false, readOnly = false, required, name, form, shake, tempo, surface, className = "", inputClassName = "", onKeyDown, onPaste, onBlur, onBeforeInput, ...rest }) {
	const [values, setValues] = useValue(value === null ? NONE : value, defaultValue ?? NONE, onValueChange);
	const options = (0, import_react.useMemo)(() => (suggestions ?? NONE).filter((word) => !values.some((one) => same(one, word))).map((word) => ({
		value: word,
		label: word
	})), [suggestions, values]);
	const { controller, field, input, root } = useFieldOptions(options);
	const [text, setText] = (0, import_react.useState)("");
	const full = max !== void 0 && values.length >= max;
	const [asked, setAsked] = (0, import_react.useState)(false);
	const shows = (typed) => !full && options.some(({ label }) => !typed.trim() || matchRanges(label, typed, "contains").length > 0);
	const open = asked && shows(text);
	const s = LINES[size];
	const lines = (0, import_react.useRef)(null);
	useComings(lines);
	const [mark, setMark] = (0, import_react.useState)(null);
	const marked = mark !== null && mark === values.at(-1);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [said, setSaid] = (0, import_react.useState)("");
	const [wrong, setWrong] = (0, import_react.useState)(false);
	const now = (0, import_react.useRef)(values);
	now.current = values;
	const change = (next) => {
		now.current = next;
		controller.setValue(next);
	};
	const [ids] = (0, import_react.useState)(() => /* @__PURE__ */ new Map());
	const count = (0, import_react.useRef)(0);
	const idOf = (tag) => {
		if (!ids.has(tag)) ids.set(tag, count.current++);
		return ids.get(tag);
	};
	const nod = (tag) => {
		const chip = lines.current?.querySelectorAll("[data-glass-chip]:not([inert])")[values.indexOf(tag)];
		if (!chip) return;
		chip.animate({ backgroundColor: [
			"#1e6ef4",
			"#1e6ef4",
			""
		] }, {
			duration: 600,
			easing: "ease-out"
		});
		for (const part of chip.children) part.animate({ color: [
			"#fff",
			"#fff",
			""
		] }, {
			duration: 600,
			easing: "ease-out"
		});
		if (!still()) chip.animate({ translate: [
			"0 0",
			"0 4px",
			"0 0"
		] }, SLIDE);
	};
	/** What of these words is taken beside `others`, and why the rest is not. */
	const sort = (words, others) => {
		const taken = [];
		const left = [];
		let why = "";
		let twin;
		for (const word of words.map(tidy).filter(Boolean)) {
			const tag = suggestions?.find((one) => same(one, word)) ?? word;
			const there = others.find((one) => same(one, tag));
			if (there !== void 0) twin = there;
			if (there !== void 0 || taken.some((one) => same(one, tag))) continue;
			const problem = max !== void 0 && others.length + taken.length >= max ? maxLabel(max) : validate?.(tag);
			if (problem) {
				left.push(word);
				why ||= problem;
			} else taken.push(tag);
		}
		return {
			taken,
			left,
			why,
			twin
		};
	};
	/** The reason is the input's own error, so that the form waits for it and a GlassField shows it. `ask`: at once, not only as the form is sent. */
	const complain = (el, why, ask) => {
		el.setCustomValidity(why);
		if (why && ask) el.reportValidity();
	};
	/** Makes chips of what is written. What cannot be one stays in the field. */
	const add = (el, words, ask) => {
		const { taken, left, why, twin } = sort(words, now.current);
		if (taken.length) change([...now.current, ...taken]);
		if (twin !== void 0) nod(twin);
		setSaid(twin === void 0 ? "" : duplicateLabel(twin));
		controller.setQuery(left.join(", "));
		if (el.value !== controller.getQuery()) el.value = controller.getQuery();
		setWrong(!!why);
		complain(el, why, ask);
	};
	/** The field is left with something in it. (No list opens over an empty field that nobody is in.) */
	const leave = (el) => {
		add(el, el.value.split(BETWEEN), false);
		controller.setOpen(false);
		setAsked(false);
	};
	/** The chip that is written in, if there is one, is done with, as if it had been left. (A press in the field leaves the focus where it is.) */
	const finish = () => lines.current?.querySelector("[data-glass-chip] input")?.blur();
	const remove = (tag) => {
		const held = lines.current?.contains(document.activeElement);
		if (editing !== tag) finish();
		setMark(null);
		setEditing(null);
		setSaid(announcement ? announcement({
			type: "removed",
			label: tag
		}) ?? "" : `${tag} removed`);
		change(now.current.filter((other) => other !== tag));
		if (held) controller.focus();
	};
	/** Puts what was written into a chip in its place; nothing, and it goes. False when it cannot be one. */
	const rename = (tag, words, el, ask) => {
		const at = now.current.indexOf(tag);
		if (at < 0) return true;
		const others = now.current.filter((other) => other !== tag);
		const { taken, why, twin } = sort(words, others);
		complain(el, why, ask);
		if (why) return false;
		if (taken.length) {
			const id = idOf(tag);
			ids.delete(tag);
			ids.set(taken[0], id);
		}
		if (taken.length !== 1 || taken[0] !== tag) change([
			...others.slice(0, at),
			...taken,
			...others.slice(at)
		]);
		if (twin !== void 0) nod(twin);
		setSaid(twin === void 0 ? "" : duplicateLabel(twin));
		return true;
	};
	const hint = full ? maxLabel(max) : values.length ? void 0 : placeholder;
	const chips = values.map((tag, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ComboboxChip, {
		value: tag,
		render: (props) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
			...props,
			...editing !== tag && !readOnly && {
				role: void 0,
				"aria-label": `${editLabel} ${tag}`,
				onClick: () => (finish(), setEditing(tag))
			},
			size: s.chip,
			disabled,
			onRemove: readOnly ? void 0 : () => remove(tag),
			removeLabel,
			tabStop: false,
			className: `${IN_FIELD} ${REACHED} ${marked && i === values.length - 1 ? MARKED : ""}`,
			children: editing === tag ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Editing, {
				tag,
				label: `${editLabel} ${tag}`,
				onDone: (words, el, by) => {
					if (words && !rename(tag, words, el, by === "key") && by === "key") return false;
					setEditing(null);
					if (by === "key") controller.focus();
					return true;
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 260,
				columnNumber: 13
			}, this) : tag
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 249,
			columnNumber: 9
		}, this)
	}, idOf(tag), false, {
		fileName: _jsxFileName,
		lineNumber: 245,
		columnNumber: 5
	}, this));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Combobox, {
		...root,
		multiple: true,
		value,
		defaultValue,
		onValueChange: (next, details) => {
			setValues(next);
			if (details.reason === "item-press") queueMicrotask(() => controller.setQuery(""));
		},
		keepQuery: true,
		onQueryChange: (next, details) => {
			setMark(null);
			if (details.reason === "input-change") {
				const el = lines.current?.querySelector(":scope > input");
				el?.setCustomValidity("");
				setWrong(false);
				setSaid("");
				queueMicrotask(() => {
					const filled = lines.current?.querySelector(":scope > input");
					if (filled && !hasCaret(filled)) leave(filled);
				});
				if (el && hasCaret(el) && BETWEEN.test(next)) {
					const words = next.split(BETWEEN);
					const begun = words.pop() ?? "";
					queueMicrotask(() => {
						add(el, words, true);
						if (begun.trim()) controller.setQuery([controller.getQuery(), begun.trimStart()].filter(Boolean).join(", "));
					});
				}
			}
			setText(next);
		},
		open,
		onOpenChange: (next, details) => {
			setAsked(next);
			if (next && !shows(controller.getQuery())) details.cancel();
		},
		maxSelected: max,
		announcement,
		disabled,
		readOnly,
		required,
		name,
		form,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldList, {
			query: text,
			tempo,
			surface,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroup, {
				...field,
				size,
				disabled,
				shake,
				className,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ComboboxChips, {
					ref: lines,
					"data-input-group-lines": "",
					onMouseDown: (event) => event.target instanceof HTMLInputElement || event.preventDefault(),
					className: `relative flex min-w-0 flex-1 flex-wrap items-center gap-1 ${s.box}`,
					children: [
						chips,
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ComboboxInput, {
							enterKeyHint: "done",
							...rest,
							render: suggestions ? input.render : PlainInput,
							"aria-invalid": wrong || void 0,
							placeholder: hint,
							onBeforeInput: (event) => {
								onBeforeInput?.(event);
								if (full) event.preventDefault();
							},
							onKeyDown: (event) => {
								onKeyDown?.(event);
								if (event.defaultPrevented || isComposing(event)) return;
								const el = event.currentTarget;
								if (event.key === "Enter" && el.value.trim() && !(open && controller.getHighlighted() !== null)) {
									event.preventDefault();
									return add(el, el.value.split(BETWEEN), true);
								}
								if (event.key === "Backspace" && el.value === "" && values.length > 0 && !readOnly && (!marked || event.repeat)) {
									event.preventDefault();
									if (!event.repeat) setMark(values[values.length - 1]);
								} else setMark(null);
							},
							onPaste: (event) => {
								onPaste?.(event);
								const el = event.currentTarget;
								const list = event.clipboardData.getData("text");
								if (event.defaultPrevented || readOnly || !BETWEEN.test(list.trim())) return;
								event.preventDefault();
								add(el, (el.value.slice(0, el.selectionStart ?? 0) + list + el.value.slice(el.selectionEnd ?? 0)).split(BETWEEN), true);
							},
							onBlur: (event) => {
								onBlur?.(event);
								setMark(null);
								const el = event.currentTarget;
								if (el === document.activeElement || lines.current?.contains(event.relatedTarget) || !el.value.trim()) return;
								leave(el);
							},
							style: { flexBasis: `${Math.max(text.length, hint?.length ?? 0) + 1}ch` },
							className: `max-w-full min-w-8! grow text-ellipsis ${s.input} ${values.length ? "ms-1" : ""} ${INPUT_TEXT} ${inputClassName}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 338,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							role: "status",
							className: "sr-only",
							children: marked ? mark : said || (full ? maxLabel(max) : "")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 384,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 330,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 329,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 328,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 280,
		columnNumber: 5
	}, this);
}
/** The word of a chip while it is written in: an input as wide as its text, letter for letter where the word was. */
function Editing({ tag, label, onDone }) {
	const [text, setText] = (0, import_react.useState)(tag);
	const input = (0, import_react.useRef)(null);
	const over = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		input.current?.focus({ preventScroll: true });
		input.current?.setSelectionRange(tag.length, tag.length);
	}, [tag]);
	const done = (words, by) => {
		if (over.current || !input.current) return;
		over.current = true;
		over.current = onDone(words, input.current, by);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "inline-grid max-w-full align-top text-[16px] sm:text-[length:inherit]",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "invisible min-w-[1ch] overflow-clip pe-px whitespace-pre [grid-area:1/1]",
			children: text
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 411,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
			ref: input,
			"aria-label": label,
			size: 1,
			value: text,
			autoCapitalize: "none",
			spellCheck: false,
			enterKeyHint: "done",
			onChange: (event) => {
				const next = event.target.value;
				event.target.setCustomValidity("");
				setText(next);
				if (BETWEEN.test(next)) done(next.split(BETWEEN), "key");
			},
			onKeyDown: (event) => {
				event.stopPropagation();
				if (isComposing(event) || event.key !== "Enter" && event.key !== "Escape") return;
				event.preventDefault();
				done(event.key === "Enter" ? [text] : null, "key");
			},
			onBlur: () => done([text], "blur"),
			className: "w-full min-w-0 bg-transparent font-medium outline-none [grid-area:1/1]"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 414,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 410,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassTagsInput as t };
