import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { a as Checkbox, o as CheckboxGroup } from "./Checkbox-Dy3cCi1M.js";
import { G as TONE, bt as ownWidth, d as FOCUS_INSIDE, g as Glyph, ht as noWider, k as PICKED, t as AUTOFILL } from "./glass-parts-DyUxHPok.js";
import { o as GlassSwap, y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { n as useGrow } from "./glass-grow-BFu8OtyA.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import "./glass-popup-BHLW51OH.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { t as Textarea } from "./textarea-DpYp4gEd.js";
import { i as RadioGroup, r as Radio } from "./RadioGroup-XZu-XlG3.js";
import { i as RadioWell, t as CheckWell } from "./glass-choice-card-CYTxGDIj.js";
import { t as GlassKbd } from "./glass-kbd-BgZvBAUZ.js";
//#region src/components/liquid-glass/glass-questionnaire.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-questionnaire.tsx";
var LABELS = {
	next: "Next",
	back: "Back",
	skip: "Skip",
	done: "Done",
	other: "Other",
	progress: (question, count) => `${question} of ${count}`,
	summary: "Your answers",
	change: "Change",
	skipped: "Skipped",
	busy: "Sending",
	failed: "That did not work. Try again."
};
var OTHER = "other";
/** How far a question comes from and goes to (px), and for how long: Command's pages. */
var SLIDE = {
	px: 32,
	in: 250,
	out: 150,
	ease: "cubic-bezier(0.2,0.8,0.2,1)"
};
/** How long an answer is seen to be chosen before the card goes on (ms). */
var SEEN = 350;
var choices = (question) => "options" in question ? question.options : [];
function draftOf(question, answer) {
	const given = (Array.isArray(answer) ? answer : [answer]).filter((one) => typeof one === "string");
	if (question.type === "text") return {
		picked: [],
		other: false,
		words: given[0] ?? "",
		rate: null
	};
	const known = given.filter((one) => choices(question).some((option) => option.value === one));
	const words = given.find((one) => !known.includes(one)) ?? "";
	return {
		picked: known,
		other: !!words,
		words,
		rate: question.type === "scale" && typeof answer === "number" && numbersOf(question).includes(answer) ? answer : null
	};
}
function answerOf(question, { picked, other, words, rate }) {
	const own = words.trim();
	if (question.type === "text") return own || null;
	if (question.type === "scale") return rate;
	const all = choices(question).flatMap(({ value }) => picked.includes(value) ? [value] : []);
	if (question.other && other && own) all.push(own);
	if (question.type === "multiple") return all.length ? all : null;
	return all[0] ?? null;
}
/** An answer in the words of its options. */
function wordsOf(question, answer) {
	if (answer === null) return null;
	return (Array.isArray(answer) ? answer : [answer]).map((one, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [i > 0 && ", ", choices(question).find((option) => option.value === one)?.label ?? one] }, i, true, {
		fileName: _jsxFileName,
		lineNumber: 192,
		columnNumber: 5
	}, this));
}
var numbersOf = ({ min = 1, max = 5 }) => Array.from({ length: Math.max(1, Math.min(11, Math.floor(max - min) + 1)) }, (_, i) => min + i);
/** Off as a whole, the card is dimmed once, with all that is on it: a button of it does not dim again. */
var ONCE = "in-[fieldset:disabled]:opacity-100!";
/** A choice on the pane (dimmed alone where it alone is off, see ONCE): a soft capsule as tall as a finger needs, 14 px in from its edge, as Dialog's buttons are. */
var ROW = "relative flex min-h-11 cursor-pointer gap-3 rounded-[22px] bg-current/5 py-[11px] ps-[11px] pe-3 text-[16px] leading-[22px] sm:text-[15px] transition-[background-color] duration-150 hover:bg-current/10 has-[[data-checked]]:bg-[#0088ff]/8 dark:has-[[data-checked]]:bg-[#0091ff]/14 group-data-[glass-tone=light]/glass:has-[[data-checked]]:bg-[#0088ff]/8 group-data-[glass-tone=dark]/glass:has-[[data-checked]]:bg-[#0091ff]/14 has-[[role]:disabled]:cursor-not-allowed has-[[role]:disabled]:bg-current/5 has-[[role]:disabled]:opacity-40 in-[fieldset:disabled]:opacity-100! has-[[role]:focus-visible]:outline-2 has-[[role]:focus-visible]:outline-solid has-[[role]:focus-visible]:-outline-offset-2 has-[[role]:focus-visible]:outline-[#3291FF]";
/** Radio Group's and Checkbox's `md`. */
var WELL = {
	width: 22,
	height: 22
};
/** The number that chooses it, on a keycap. A touch screen has none. */
var Key = ({ n }) => n > 9 ? null : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
	"aria-hidden": true,
	className: "ms-auto self-center opacity-70 pointer-coarse:hidden",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassKbd, {
		size: "sm",
		children: n
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 213,
		columnNumber: 7
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 212,
	columnNumber: 5
}, void 0);
/** The answers to a question: rows, numbers side by side, or a field. */
function Ask({ id, question, draft, labels, onDraft, onPress }) {
	const own = (0, import_react.useRef)(null);
	const pressed = (0, import_react.useRef)("");
	const byHand = (0, import_react.useRef)(false);
	const named = {
		"aria-labelledby": `${id}-title`,
		"aria-describedby": `${id}-about`
	};
	if (question.type === "text") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Textarea, {
		...named,
		autoResize: true,
		rows: 3,
		placeholder: question.placeholder,
		value: draft.words,
		onValueChange: (words) => onDraft({
			...draft,
			words
		}),
		enterKeyHint: "next",
		className: `block w-full resize-none ${NO_BARS} rounded-[22px] bg-current/5 px-4 py-[11px] text-[16px] leading-[22px] transition-[background-color] duration-150 outline-none font-medium placeholder:font-normal placeholder:text-current/60 focus:bg-current/10 sm:text-[15px] ${AUTOFILL}`,
		style: {
			minHeight: "calc(3lh + 22px)",
			maxHeight: "calc(8lh + 22px)"
		}
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 238,
		columnNumber: 9
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 249,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 237,
		columnNumber: 7
	}, this);
	if (question.type === "scale") {
		const numbers = numbersOf(question);
		const { minLabel, maxLabel } = question;
		const says = (n) => n === numbers[0] ? minLabel : n === numbers.at(-1) ? maxLabel : void 0;
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RadioGroup, {
			...named,
			value: draft.rate === null ? null : String(draft.rate),
			onValueChange: (rate) => onDraft({
				...draft,
				rate: rate === null ? null : Number(rate)
			}),
			className: `flex ${numbers.length > 7 ? "gap-0.5 sm:gap-1" : "gap-1.5"}`,
			children: numbers.map((n) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Radio, {
				value: String(n),
				"data-glass-pick": "",
				"aria-label": says(n) ? `${n}, ${says(n)}` : String(n),
				onPointerDown: () => byHand.current = true,
				onKeyDown: () => byHand.current = false,
				onClick: () => byHand.current && onPress(),
				className: `h-11 min-w-0 flex-1 cursor-pointer rounded-full text-[15px] font-medium tabular-nums transition-[background-color,color,scale] duration-150 motion-safe:active:scale-[0.97] disabled:cursor-not-allowed ${FOCUS_INSIDE} ${n === draft.rate ? PICKED : "bg-current/5 hover:bg-current/10"}`,
				children: n
			}, n, false, {
				fileName: _jsxFileName,
				lineNumber: 262,
				columnNumber: 13
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 260,
			columnNumber: 9
		}, this), (minLabel || maxLabel) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "mt-2 flex justify-between gap-4 px-2 text-[13px] leading-5 opacity-70",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: minLabel }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 278,
				columnNumber: 13
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "text-end",
				children: maxLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 279,
				columnNumber: 13
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 277,
			columnNumber: 11
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 259,
			columnNumber: 7
		}, this);
	}
	const several = question.type === "multiple";
	const Group = several ? CheckboxGroup : RadioGroup;
	const Control = several ? Checkbox : Radio;
	const Well = several ? CheckWell : RadioWell;
	const on = [...question.options.flatMap(({ value }, i) => draft.picked.includes(value) ? [String(i)] : []), ...question.other && draft.other ? [OTHER] : []];
	const choose = (next) => onDraft({
		...draft,
		other: next.includes(OTHER),
		picked: next.flatMap((i) => question.options[Number(i)]?.value ?? [])
	});
	const value = several ? {
		value: on,
		onValueChange: choose
	} : {
		value: on.at(-1) ?? null,
		onValueChange: (next) => choose(next === null ? [] : [next])
	};
	const row = (key, words, option) => {
		const place = key === OTHER ? question.options.length : Number(key);
		const control = `${id}-${key}`;
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"data-glass-pick": "",
			className: ROW,
			onPointerDown: () => {
				pressed.current = key;
				byHand.current = true;
			},
			onPointerUp: () => pressed.current = "",
			onPointerLeave: () => pressed.current = "",
			onPointerCancel: () => pressed.current = "",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Control, {
					id: control,
					value: key,
					disabled: option?.disabled,
					"aria-label": key === OTHER ? labels.other : void 0,
					"aria-describedby": option?.description ? `${control}-about` : void 0,
					"aria-keyshortcuts": place < 9 ? String(place + 1) : void 0,
					onKeyDown: (event) => {
						byHand.current = false;
						if (key === OTHER && !event.ctrlKey && !event.metaKey && !event.altKey && /^([^\s\d]|Dead)$/u.test(event.key)) own.current?.focus();
					},
					onClick: () => {
						if (key !== OTHER) return byHand.current && !several ? onPress() : void 0;
						if (byHand.current && !(several && draft.other)) own.current?.focus();
					},
					className: `relative shrink-0 cursor-[inherit] outline-none ${several ? "rounded-[6.6px]" : "rounded-full"}`,
					style: WELL,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Well, {
						on: on.includes(key),
						pressed: () => pressed.current === key
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 331,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 311,
					columnNumber: 9
				}, this),
				words(control),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Key, { n: place + 1 }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 334,
					columnNumber: 9
				}, this)
			]
		}, key, true, {
			fileName: _jsxFileName,
			lineNumber: 299,
			columnNumber: 7
		}, this);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Group, {
		...named,
		...value,
		className: "flex flex-col gap-1.5",
		children: [question.options.map((option, i) => row(String(i), (control) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "min-w-0 wrap-anywhere",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
				htmlFor: control,
				className: "block cursor-[inherit] font-medium select-none after:absolute after:inset-0 after:rounded-[inherit]",
				children: option.label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 346,
				columnNumber: 15
			}, this), option.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				id: `${control}-about`,
				className: "block pb-0.5 text-[13px] leading-[18px] opacity-70",
				children: option.description
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 350,
				columnNumber: 17
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 344,
			columnNumber: 13
		}, this), option)), question.other && row(OTHER, () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
			ref: own,
			type: "text",
			"data-questionnaire-other": "",
			"aria-label": labels.other,
			placeholder: `${labels.other}…`,
			value: draft.words,
			onChange: (event) => onDraft({
				...draft,
				words: event.target.value,
				other: true,
				picked: several ? draft.picked : []
			}),
			onClick: () => draft.other || onDraft({
				...draft,
				other: true,
				picked: several ? draft.picked : []
			}),
			enterKeyHint: "next",
			className: `-my-[11px] min-w-0 flex-1 cursor-text bg-transparent text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-[15px] autofill:[transition:background-color_999999s_step-end,color_999999s_step-end] autofill:caret-(--glass-ink) autofill:[-webkit-text-fill-color:var(--glass-ink)]`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 362,
			columnNumber: 11
		}, this))]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 339,
		columnNumber: 5
	}, this);
}
function GlassQuestionnaire({ questions, onComplete, defaultAnswers, onAnswersChange, autoAdvance = true, summary = questions.length > 1, disabled = false, labels: own, className = "", ...rest }) {
	const labels = {
		...LABELS,
		...own
	};
	const id = (0, import_react.useId)();
	const count = questions.length;
	const card = (0, import_react.useRef)(null);
	const inside = (0, import_react.useRef)(null);
	const inner = (0, import_react.useRef)(null);
	const view = (0, import_react.useRef)(null);
	useGrow(card, inside);
	const [drafts, setDrafts] = (0, import_react.useState)({});
	const latest = (0, import_react.useRef)(drafts);
	const draft = (question) => latest.current[question.id] ?? draftOf(question, defaultAnswers?.[question.id]);
	const answers = () => Object.fromEntries(questions.map((question) => [question.id, answerOf(question, draft(question))]));
	const write = (question, next) => {
		const before = answerOf(question, draft(question));
		latest.current = {
			...latest.current,
			[question.id]: next
		};
		setDrafts(latest.current);
		if (JSON.stringify(before) !== JSON.stringify(answerOf(question, next))) onAnswersChange?.(answers());
	};
	const [at, setAt] = (0, import_react.useState)({
		step: questions[0]?.id ?? "",
		index: 0,
		way: 1,
		edits: false
	});
	const [left, setLeft] = (0, import_react.useState)();
	const place = (step) => step === null ? count : questions.findIndex((question) => question.id === step);
	const index = place(at.step) < 0 ? Math.max(0, Math.min(at.index, count - 1)) : place(at.step);
	const question = questions[index];
	const step = at.step === null ? null : question?.id ?? "";
	const [state, setState] = (0, import_react.useState)("open");
	const running = (0, import_react.useRef)(false);
	const alive = (0, import_react.useRef)(true);
	const soon = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		alive.current = true;
		return () => void (alive.current = false);
	}, []);
	/** Whether the focus was in the card as it went on: then it goes along. */
	const held = (0, import_react.useRef)(false);
	const go = (next, edits = false) => {
		held.current = !!inner.current?.contains(document.activeElement);
		if (next === step) return;
		if (state === "failed") setState("open");
		setLeft(step);
		setAt({
			step: next,
			index: place(next),
			way: place(next) > index ? 1 : -1,
			edits
		});
	};
	const settle = (worked) => {
		running.current = false;
		if (!alive.current) return;
		if (worked) go(null);
		setState(worked ? "done" : "failed");
	};
	const finish = () => {
		if (running.current) return;
		try {
			const work = onComplete?.(answers());
			if (!work || typeof work.then !== "function") return settle(true);
			running.current = true;
			setState("busy");
			Promise.resolve(work).then(() => settle(true), () => settle(false));
		} catch {
			settle(false);
		}
	};
	const onward = () => {
		if (at.edits || index === count - 1 && summary) return go(null);
		if (index < count - 1) return go(questions[index + 1].id);
		finish();
	};
	const answered = step === null || !!question && answerOf(question, draft(question)) !== null;
	const ended = step === null || index === count - 1 && !summary && !at.edits;
	/** By itself, or by a fieldset around it, which tells it nothing. */
	const isOff = () => disabled || !!inner.current?.querySelector(":scope > fieldset")?.matches(":disabled");
	const next = () => {
		if (!answered || isOff() || running.current || state === "done") return;
		if (step === null) finish();
		else onward();
	};
	const latestNext = (0, import_react.useRef)(next);
	latestNext.current = next;
	/** Goes on by itself, once the answer has been seen to be chosen. It never sends them. */
	const goSoon = () => {
		clearTimeout(soon.current);
		if (autoAdvance && !ended) soon.current = window.setTimeout(() => latestNext.current(), SEEN);
	};
	(0, import_react.useEffect)(() => () => clearTimeout(soon.current), [step, state]);
	const shown = (0, import_react.useRef)(step);
	const runs = (0, import_react.useRef)(/* @__PURE__ */ new WeakMap());
	(0, import_react.useLayoutEffect)(() => {
		const el = view.current;
		if (!el || shown.current === step) return;
		shown.current = step;
		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		const way = at.way * (getComputedStyle(el).direction === "rtl" ? -1 : 1) * SLIDE.px;
		const now = el.querySelector(":scope > :not([data-left])");
		const out = el.querySelector(":scope > [data-left]");
		const slide = (part, from, to, options) => {
			const { opacity, translate } = getComputedStyle(part);
			const seen = from && !runs.current.has(part) ? from : {
				opacity,
				translate
			};
			runs.current.get(part)?.cancel();
			const run = part.animate([seen, to].map((frame) => still ? { opacity: frame.opacity } : frame), {
				easing: SLIDE.ease,
				...options
			});
			runs.current.set(part, run);
			return run;
		};
		if (now) slide(now, {
			opacity: 0,
			translate: `${way}px`
		}, {
			opacity: 1,
			translate: "0px"
		}, { duration: SLIDE.in });
		if (out) slide(out, null, {
			opacity: 0,
			translate: `${-way}px`
		}, {
			duration: SLIDE.out,
			fill: "forwards"
		}).finished.then(() => alive.current && shown.current === step && setLeft(void 0), () => {});
		if (held.current) (now?.querySelector("[role=radio][tabindex=\"0\"], [role=checkbox]:enabled, textarea") ?? now?.querySelector("[role=group]"))?.focus();
	}, [step, at.way]);
	(0, import_react.useLayoutEffect)(() => {
		if (state === "done" && held.current) view.current?.querySelector(":scope > :not([data-left]) [role=group]")?.focus();
	}, [state]);
	/** The nth choice of the question, as its number says it. */
	const choose = (digit) => {
		if (!question || step === null || question.type === "text") return false;
		if (question.type === "scale") {
			const n = [digit, digit || 10].find((one) => numbersOf(question).includes(one));
			if (n === void 0) return false;
			write(question, {
				...draft(question),
				rate: n
			});
			goSoon();
			return true;
		}
		const control = (view.current?.querySelector(":scope > :not([data-left])")?.querySelectorAll("[role=radio], [role=checkbox]"))?.[digit - 1];
		if (!control || control.matches(":disabled")) return false;
		control.focus();
		control.click();
		const field = control.parentElement?.querySelector("[data-questionnaire-other]");
		if (!field) question.type === "multiple" || goSoon();
		else if (draft(question).other) field.focus();
		return true;
	};
	const onKeyDown = (event) => {
		const el = event.target;
		if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey || isComposing(event) || state === "busy" || isOff()) return;
		if (el.matches("input, textarea, select, [contenteditable]") || !/^\d$/.test(event.key)) return;
		if (choose(Number(event.key))) event.preventDefault();
	};
	const onEnter = (event) => {
		const el = event.target;
		if (event.key !== "Enter" || event.ctrlKey || event.metaKey || event.altKey) return;
		if (el.matches("button:not([role]), a, [role=button]") || el.matches("textarea") && event.shiftKey) return;
		if (isComposing(event)) return;
		event.preventDefault();
		event.stopPropagation();
		if (event.repeat) return;
		if (!answered && el.matches("[role=radio][aria-checked=false], [role=checkbox][aria-checked=false]")) el.click();
		else next();
	};
	const busy = state === "busy";
	const done = state === "done";
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-[38px]";
	const width = `${ownWidth(className) ? "" : "w-full"} ${/(^|\s)!?(max-)?w-/.test(className) ? noWider(className) : "max-w-[28rem]"}`;
	const back = at.edits ? null : questions[index - 1]?.id;
	const panel = (one) => {
		const i = one === null ? count : place(one);
		const asked = questions[i];
		const gone = one !== step;
		const key = `${id}-${i}`;
		const words = asked ?? {
			title: labels.summary,
			description: void 0
		};
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"data-left": gone ? "" : void 0,
			inert: gone || busy,
			className: gone ? "absolute inset-x-0 top-0" : "",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				role: asked ? void 0 : "group",
				"aria-labelledby": asked ? void 0 : `${key}-title`,
				tabIndex: asked ? void 0 : -1,
				className: "px-3.5 outline-none",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "px-2 pb-4 wrap-anywhere",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						id: `${key}-title`,
						className: "text-[17px] leading-[22px] font-semibold text-pretty",
						children: words.title
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 565,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						id: `${key}-about`,
						children: [asked && count > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "sr-only",
							children: [labels.progress(i + 1, count), ". "]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 570,
							columnNumber: 38
						}, this), words.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "mt-1 block text-[15px] leading-5 text-pretty opacity-70",
							children: words.description
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 571,
							columnNumber: 37
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 569,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 564,
					columnNumber: 11
				}, this), asked ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Ask, {
					id: key,
					question: asked,
					draft: draft(asked),
					labels,
					onDraft: (next) => write(asked, next),
					onPress: goSoon
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 574,
					columnNumber: 20
				}, this) : all()]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 563,
				columnNumber: 9
			}, this)
		}, one ?? "\n", false, {
			fileName: _jsxFileName,
			lineNumber: 562,
			columnNumber: 7
		}, this);
	};
	const all = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
		className: "flex flex-col gap-0.5",
		children: questions.map((one) => {
			const said = wordsOf(one, answerOf(one, draft(one)));
			const line = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block text-[13px] leading-[18px] opacity-70",
					children: one.title
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 587,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `mt-0.5 block text-[15px] leading-5 whitespace-pre-line ${said ? "font-medium" : "opacity-70"}`,
					children: said ?? labels.skipped
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 588,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 586,
				columnNumber: 13
			}, this), !done && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "sr-only",
				children: labels.change
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 592,
				columnNumber: 17
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
				name: "pencil",
				className: "opacity-60"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 593,
				columnNumber: 17
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 591,
				columnNumber: 15
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 585,
				columnNumber: 11
			}, this);
			const look = "flex w-full items-center gap-3 rounded-[22px] px-2 text-start wrap-anywhere";
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: done ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `${look} py-1.5`,
				children: line
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 602,
				columnNumber: 15
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
				type: "button",
				"data-glass-item": "",
				onClick: () => go(one.id, true),
				className: `${look} cursor-pointer py-2 transition-[background-color] duration-150 hover:bg-current/10 ${FOCUS_INSIDE}`,
				children: line
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 605,
				columnNumber: 15
			}, this) }, one.id, false, {
				fileName: _jsxFileName,
				lineNumber: 600,
				columnNumber: 11
			}, this);
		})
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 581,
		columnNumber: 5
	}, this);
	const steps = (left === void 0 || left === step || left !== null && place(left) < 0 ? [step] : [left, step]).sort((a, b) => place(a) - place(b));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
		...SURFACE_CARD,
		role: "group",
		"aria-disabled": disabled || void 0,
		className: `group/glass relative ${corners} ${width} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: (el) => {
				inner.current = el;
				card.current = el?.parentElement ?? null;
			},
			tabIndex: -1,
			onKeyDown,
			onKeyDownCapture: onEnter,
			className: "relative h-full overflow-clip rounded-[inherit] outline-none has-[>fieldset:disabled]:opacity-40",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("fieldset", {
				disabled,
				className: "contents",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: inside,
					className: `flow-root ${done ? "pb-4" : "pb-[4.875rem]"}`,
					children: [
						count > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							"aria-hidden": true,
							className: "flex items-center gap-4 px-[22px] pt-4.5",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex flex-1 gap-1",
								children: questions.map((one, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `h-1 min-w-0 flex-1 rounded-full transition-[background-color] duration-150 ${i <= index ? "bg-[#0088ff] dark:bg-[#0091ff]" : "bg-current/15"}` }, one.id, false, {
									fileName: _jsxFileName,
									lineNumber: 638,
									columnNumber: 21
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 635,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-[13px] leading-5 font-medium tabular-nums opacity-70",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: labels.progress(Math.min(index + 1, count), count) }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 642,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 641,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 634,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							ref: view,
							className: `relative ${count > 1 ? "mt-4" : "mt-[23px]"}`,
							children: steps.map(panel)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 646,
							columnNumber: 13
						}, this),
						state === "failed" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							role: "alert",
							className: `px-[22px] pt-4 text-sm leading-5 text-pretty ${TONE.red.text}`,
							children: labels.failed
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 650,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 632,
					columnNumber: 11
				}, this), !done && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "absolute inset-x-0 bottom-0 flex justify-end gap-2 p-3.5",
					children: [
						(at.edits || back !== void 0) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							size: "xl",
							"aria-disabled": busy || void 0,
							onClick: () => busy || go(at.edits ? null : back),
							className: `me-auto ${ONCE}`,
							children: labels.back
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 658,
							columnNumber: 17
						}, this),
						question && step !== null && !question.required && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							size: "xl",
							variant: "bare",
							"aria-disabled": busy || void 0,
							onClick: () => {
								if (busy) return;
								write(question, draftOf(question, null));
								onward();
							},
							className: "in-[fieldset:disabled]:opacity-70!",
							children: labels.skip
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 663,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							size: "xl",
							variant: "solid",
							"aria-disabled": !answered || busy || void 0,
							"aria-busy": busy || void 0,
							onClick: (event) => step === null && event.detail > 1 || next(),
							className: `min-w-24 aria-busy:cursor-progress! aria-busy:opacity-100! ${ONCE}`,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "grid place-items-center *:col-start-1 *:row-start-1",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: `transition-opacity duration-150 ${busy ? "opacity-0" : ""}`,
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: ended ? labels.done : labels.next }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 688,
										columnNumber: 21
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 687,
									columnNumber: 19
								}, this), busy && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
									size: "sm",
									label: labels.busy
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 690,
									columnNumber: 28
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 686,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 677,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 656,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 630,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 620,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 618,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassQuestionnaire as t };
