import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { A as PICKED_GREEN, F as QUIET, G as TONE, Q as fills, g as Glyph, j as PICKED_RED, y as INK } from "./glass-parts-DyUxHPok.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
//#region src/components/liquid-glass/glass-stat.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-stat.tsx";
var SIZES = {
	sm: {
		label: "text-[13px] leading-5",
		value: "text-xl",
		note: "text-xs"
	},
	md: {
		label: "text-[13px] leading-5",
		value: "text-[28px]",
		note: "text-[13px] leading-5"
	},
	lg: {
		label: "text-[15px] leading-6",
		value: "text-[40px]",
		note: "text-sm"
	}
};
/** Good and bad on glass: coloured words would not read over every picture, so there the colour is a disc behind the arrow, deep enough for a white one. */
var DISC = {
	green: PICKED_GREEN,
	red: PICKED_RED,
	none: "bg-current/15"
};
/** How many stand side by side, by the width of the group: about 150 px for each, and more for a long figure, whose column takes it from the others. */
var COLUMNS = {
	1: "",
	2: "@min-[280px]:grid-cols-[repeat(2,minmax(min-content,1fr))]",
	3: "@min-[450px]:grid-cols-[repeat(3,minmax(min-content,1fr))]",
	4: "@min-[280px]:grid-cols-[repeat(2,minmax(min-content,1fr))] @min-[600px]:grid-cols-[repeat(4,minmax(min-content,1fr))]"
};
/** Each figure draws the line before it and the line over it. Those of the first column and the first row lie outside the group, which cuts them off. */
var LINES = "relative px-5 py-4 before:absolute before:inset-y-4 before:-start-px before:w-px before:bg-current/15 after:absolute after:inset-x-5 after:-top-px after:h-px after:bg-current/15";
var Group = (0, import_react.createContext)(null);
var writer = (format, locale) => typeof format === "function" ? format : new Intl.NumberFormat(locale, {
	signDisplay: "negative",
	...format
}).format;
var isWords = (what) => what != null && what !== "" && typeof what !== "boolean";
var isNumber = (value) => value != null && !Number.isNaN(value);
function GlassStat({ label, value, format, change, changeFormat = {
	style: "percent",
	maximumFractionDigits: 1
}, goodWhen = "up", note, icon, chart, size: ownSize, variant = "plain", locale: ownLocale, upLabel = "Up", downLabel = "Down", sameLabel = "No change", emptyLabel = "No data", className = "", ...rest }) {
	const group = (0, import_react.useContext)(Group);
	const locale = usePageLocale(ownLocale);
	const s = SIZES[group?.size ?? ownSize ?? "md"];
	const glass = group ? group.glass : variant === "glass";
	const quiet = glass ? "" : QUIET;
	const write = writer(changeFormat, locale);
	const moved = isNumber(change);
	const by = moved ? write(Math.abs(change)) : "";
	const way = !moved || by === write(0) ? "same" : change > 0 ? "up" : "down";
	const tone = way === "same" ? "none" : way === goodWhen ? "green" : "red";
	const arrow = way === "same" ? "minus" : way === "up" ? "arrow-up" : "arrow-down";
	const inside = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
			className: `flex min-w-0 items-center gap-1.5 font-medium [&_svg]:size-4 [&_svg]:shrink-0 ${s.label} ${quiet}`,
			children: [icon, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "min-w-0 wrap-anywhere",
				children: label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 147,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 145,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
			className: "mt-1 flex flex-wrap items-end justify-between gap-x-4 gap-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `font-semibold tracking-tight whitespace-nowrap tabular-nums ${s.value}`,
				children: isNumber(value) ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
					value,
					text: writer(format, locale)(value),
					follow: true,
					className: "block leading-[1.2]"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 152,
					columnNumber: 13
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block leading-[1.2]",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						children: "–"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 155,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "sr-only",
						children: emptyLabel
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 156,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 154,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 150,
				columnNumber: 9
			}, this), chart]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 149,
			columnNumber: 7
		}, this),
		(moved || isWords(note)) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
			className: `mt-1 flex flex-wrap items-center gap-x-1.5 ${s.note}`,
			children: [moved && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `inline-flex items-center font-medium transition-colors duration-150 ${glass ? "gap-1.5" : `gap-0.5 ${tone === "none" ? "text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!" : TONE[tone].text}`}`,
				children: [
					glass ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `grid size-4 place-items-center rounded-full transition-colors duration-150 ${DISC[tone]}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
							name: arrow,
							strokeWidth: 3,
							className: "size-2.5"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 168,
							columnNumber: 19
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 167,
						columnNumber: 17
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: arrow,
						strokeWidth: 2.5,
						className: "-ms-0.5 size-3.5"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 171,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
							value: Math.abs(change),
							text: by,
							follow: true,
							className: "block leading-[inherit]"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 174,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 173,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "sr-only",
						children: way === "same" ? sameLabel : `${way === "up" ? upLabel : downLabel} ${by}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 176,
						columnNumber: 15
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 165,
				columnNumber: 13
			}, this), isWords(note) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `min-w-0 ${quiet}`,
				children: note
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 179,
				columnNumber: 29
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 163,
			columnNumber: 9
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 144,
		columnNumber: 5
	}, this);
	if (group) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `not-prose min-w-0 ${LINES} ${className}`,
		...rest,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 186,
		columnNumber: 7
	}, this);
	if (glass) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
		className: `p-5 ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", { children: inside }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 193,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 192,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", {
		className: `not-prose min-w-0 ${INK} ${className}`,
		...rest,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 197,
		columnNumber: 5
	}, this);
}
/** Figures too long for their row are not cut: there stand two in it then, or one. (What a column needs, CSS cannot ask.) */
function useFewer(across) {
	const list = (0, import_react.useRef)(null);
	const width = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const el = list.current;
		if (across === 1) return;
		const fit = () => {
			for (const most of across === 4 ? [
				"",
				"2",
				"1"
			] : ["", "1"]) {
				el.dataset.most = most;
				const all = el.getBoundingClientRect();
				if ([...el.children].map((one) => one.getBoundingClientRect()).every(({ left, right }) => left > all.left - 1 && right < all.right + 1)) break;
			}
		};
		fit();
		const room = new ResizeObserver(fit);
		room.observe(width.current);
		const figures = new MutationObserver(fit);
		figures.observe(el, {
			childList: true,
			characterData: true,
			subtree: true
		});
		return () => {
			room.disconnect();
			figures.disconnect();
			delete el.dataset.most;
		};
	}, [across]);
	return {
		list,
		width
	};
}
/** Several of them side by side, as many as there is room for, with hairlines between. */
function GlassStatGroup({ children, columns, size = "md", variant = "plain", className = "", ...rest }) {
	const glass = variant === "glass";
	const many = import_react.Children.toArray(children).length;
	const across = columns ?? (many <= 4 ? Math.max(1, many) : many % 4 === 0 || many % 4 === 3 || many % 3 === 1 ? 4 : 3);
	const { list: rows, width } = useFewer(across);
	const list = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "@container flow-root overflow-clip rounded-[inherit]",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			ref: width,
			className: "block"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 244,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", {
			ref: rows,
			className: `grid grid-cols-1 ${COLUMNS[across]} data-[most='2']:grid-cols-[repeat(2,minmax(min-content,1fr))]! data-[most='1']:grid-cols-1! ${glass ? "" : `-mx-5 -my-4 ${INK}`}`,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 245,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 242,
		columnNumber: 5
	}, this);
	const root = {
		role: rest["aria-label"] || rest["aria-labelledby"] ? "group" : void 0,
		className: `not-prose ${fills(className)} ${className}`,
		...rest
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Group.Provider, {
		value: {
			size,
			glass
		},
		children: glass ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
			...root,
			children: list
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 252,
			columnNumber: 59
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			...root,
			children: list
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 252,
			columnNumber: 101
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 252,
		columnNumber: 10
	}, this);
}
//#endregion
export { GlassStatGroup as n, GlassStat as t };
