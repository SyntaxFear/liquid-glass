import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { h as clamp } from "./engine-BkCMjP0V.js";
import { F as QUIET, Q as fills } from "./glass-parts-DyUxHPok.js";
import { t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { O as startOfWeek, a as usePageLocale, b as daysBetween, h as addDays, m as weekdayNames, t as dayOf, u as formatDate, w as isISODate } from "./glass-dates-CewpiWqR.js";
import { t as firstDayOfWeek } from "./week-COz3jgf5.js";
import { t as useSideFade } from "./glass-side-fade-Dm5ktdGt.js";
import { _ as useReading, b as widthOf, c as ReadingGlass, d as inkOf, f as pictureAgain, g as usePlace, h as useNumbers, l as Sheet, m as useLinger, o as LENS, p as real, s as LOUPE, u as Value, v as useSame, x as spaced, y as useSeen } from "./glass-chart-CcsIE59f.js";
//#region src/components/liquid-glass/glass-heatmap.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-heatmap.tsx";
/** A cell with the gap after it: a column is as wide as there is room for and at least this, or the grid scrolls. */
var LEAST = 11;
/** How tall a row is, and one of more than so many. */
var ROW = {
	tall: 28,
	many: 14,
	low: 20
};
/** Days are squares, no larger than this. */
var DAY = 18;
var GAP = 2;
/** A cell's corner: a bar's of Chart, or a quarter of what is small. */
var CORNER = 6;
/** Chart's room under the drawing for the names. */
var NAMES = 24;
/** The pane's own sides, and what Chart keeps between it and the lens. */
var PANE = 30;
/** From this width on a column has a name of its own. */
var WORD = 44;
/** How strong the colour is: nought, the palest step and the full one. */
var PALE = {
	none: .08,
	first: .2
};
/** So many weeks at most: twenty years. */
var WEEKS = 1044;
var strength = (step, steps) => step === 0 ? PALE.none : PALE.first + (1 - PALE.first) * (step - 1) / (steps - 1);
function scaleOf(values, { min, max, middle, steps = 5 }) {
	let low = Infinity;
	let high = -Infinity;
	for (const row of values) for (const v of row) {
		if (v < low) low = v;
		if (v > high) high = v;
	}
	if (low > high) return null;
	if (low > 0 && low < high / 2) low = 0;
	const [a, b] = [real(min), real(max)];
	if (a === a && !(b <= a)) low = a;
	if (b === b && !(b <= a)) high = b;
	if (low > high) [low, high] = b === b ? [high, high] : [low, low];
	const center = middle === void 0 ? low < 0 && high > 0 ? 0 : null : middle === null || real(middle) !== middle ? null : middle;
	return {
		low,
		high,
		middle: center,
		steps: clamp(Math.round(steps) || 5, 2, 9)
	};
}
/** Which step a value is on: 0 is nought, below 0 are those under the middle. */
function stepOf(v, { low, high, middle, steps }) {
	if (middle !== null) {
		const reach = Math.max(high - middle, middle - low);
		return v === middle ? 0 : Math.sign(v - middle) * clamp(Math.ceil(Math.abs(v - middle) / reach * steps), 1, steps);
	}
	if (v <= 0 && low === 0) return 0;
	return high > low ? clamp(Math.floor((v - low) / (high - low) * steps) + 1, 1, steps) : steps;
}
/** A cell as an outline with round corners. */
var cellPath = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
/** From the lowest to the highest, and in what. */
var Legend = (0, import_react.memo)(function Legend({ scale, inks, say }) {
	const { low, high, middle, steps } = scale;
	const up = Array.from({ length: steps }, (_, i) => i + 1);
	const one = low === high && middle === null;
	const all = one ? [stepOf(low, scale)] : [
		...middle !== null ? up.map((i) => -i).reverse() : [],
		...middle !== null || low === 0 ? [0] : [],
		...up
	];
	const reach = middle === null ? 0 : Math.max(high - middle, middle - low);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"aria-hidden": true,
		className: `mt-3 flex flex-wrap items-center justify-end gap-x-2 text-xs leading-4 tabular-nums ${QUIET}`,
		children: [
			!one && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("bdi", { children: say(middle === null ? low : middle - reach) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 182,
				columnNumber: 16
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "flex gap-0.5",
				children: all.map((step) => {
					const ink = inks[step < 0 ? 1 : 0];
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						style: {
							...ink.style,
							opacity: strength(Math.abs(step), steps)
						},
						className: `size-2.5 rounded-[3px] bg-(--glass-chart-ink) [print-color-adjust:exact] forced-color-adjust-none ${ink.className}`
					}, step, false, {
						fileName: _jsxFileName,
						lineNumber: 186,
						columnNumber: 18
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 183,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("bdi", { children: say(middle === null ? high : middle + reach) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 189,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 181,
		columnNumber: 5
	}, this);
});
function Field({ rows, columns, marks, starts, values, has, long, days, active, defaultActive, onActiveChange, table, say, tone = "blue", color, belowTone = "orange", belowColor, middle, steps, min, max, legend = true, emptyLabel = "No data", empty = "Nothing here", className = "", "aria-label": label, "aria-labelledby": labelledBy, ...rest }) {
	const root = (0, import_react.useRef)(null);
	const room = (0, import_react.useRef)(null);
	const scroller = (0, import_react.useRef)(null);
	const grid = (0, import_react.useRef)(null);
	const svg = (0, import_react.useRef)(null);
	const follow = (0, import_react.useRef)(null);
	const place = usePlace(room);
	const seen = useSeen(room);
	const wide = columns.length;
	const scale = useSame((0, import_react.useMemo)(() => scaleOf(values, {
		min,
		max,
		middle,
		steps
	}), [
		values,
		min,
		max,
		middle,
		steps
	]));
	const some = scale !== null;
	const layout = (0, import_react.useMemo)(() => {
		if (!place) return null;
		const { width, rtl, font } = place;
		const start = days ? DAYS : Math.min(width * .36, rows.reduce((most, name) => Math.max(most, widthOf(name, font)), 0) + 1) + 12;
		const across = Math.max(LEAST, Math.min((width - start) / wide, days ? DAY : Infinity));
		const down = days ? across : rowOf(rows.length);
		const whole = Math.round(across * wide);
		const left = (column) => rtl ? whole - Math.round((column + 1) * across) + GAP : Math.round(column * across);
		const top = (row) => Math.round(row * down);
		const size = {
			width: Math.max(1, Math.floor(across) - GAP),
			height: Math.max(1, Math.floor(down) - GAP)
		};
		const all = !starts && across >= WORD;
		const names = marks.map(({ column, text }) => {
			const w = Math.min(widthOf(text, font), all ? across - 8 : whole);
			const at = starts ? rtl ? left(column) + size.width - w / 2 : left(column) + w / 2 : left(column) + size.width / 2;
			return {
				text,
				w,
				at: clamp(at, w / 2, whole - w / 2)
			};
		});
		return {
			width,
			rtl,
			font,
			start,
			across,
			down,
			whole,
			left,
			top,
			size,
			names: (all ? names.map((_, i) => i) : spaced(names.map((_, i) => i), (i) => names[i].at, (i) => names[i].w, whole, starts ? 8 : void 0)).map((i) => names[i]),
			height: Math.round(down * rows.length) + NAMES
		};
	}, [
		place,
		rows,
		marks,
		starts,
		wide,
		days
	]);
	const paths = (0, import_react.useMemo)(() => {
		if (!layout || !scale) return [];
		const { left, top, size } = layout;
		const corner = Math.min(CORNER, Math.min(size.width, size.height) / 4);
		const all = /* @__PURE__ */ new Map();
		values.forEach((row, r) => row.forEach((v, c) => {
			if (has && !has(r * wide + c)) return;
			const step = v === v ? stepOf(v, scale) : null;
			const list = all.get(step) ?? [];
			all.set(step, list);
			const by = step === null ? .5 : 0;
			list.push(cellPath(left(c) + by, top(r) + by, size.width - 2 * by, size.height - 2 * by, corner));
		}));
		return [...all].map(([step, list]) => ({
			step,
			d: list.join("")
		}));
	}, [
		layout,
		scale,
		values,
		has,
		wide
	]);
	const inks = useSame([inkOf({
		tone,
		color
	}, 0), inkOf({
		tone: belowTone,
		color: belowColor
	}, 1)]);
	const scrolls = useSideFade(scroller, some && !!layout);
	const over = !!layout && layout.whole > layout.width - layout.start + 1;
	(0, import_react.useLayoutEffect)(() => {
		const el = scroller.current;
		if (el && over && days) el.scrollLeft = (layout?.rtl ? -1 : 1) * el.scrollWidth;
	}, [
		over,
		days,
		wide,
		layout?.rtl
	]);
	const stops = (0, import_react.useMemo)(() => {
		const all = some ? values.flatMap((row, r) => row.flatMap((_, c) => has && !has(r * wide + c) ? [] : r * wide + c)) : [];
		return days ? all.sort((a, b) => a % wide - b % wide || a - b) : all;
	}, [
		some,
		values,
		has,
		wide,
		days
	]);
	const known = (0, import_react.useMemo)(() => new Set(stops), [stops]);
	const find = (x, y) => {
		if (!layout) return null;
		const column = clamp(Math.floor((layout.rtl ? layout.whole - x : x) / layout.across), 0, wide - 1);
		const at = clamp(Math.floor(y / layout.down), 0, rows.length - 1) * wide + column;
		return known.has(at) ? at : null;
	};
	const valueOf = (index) => values[Math.floor(index / wide)]?.[index % wide] ?? NaN;
	const says = (index) => {
		const v = valueOf(index);
		return `${long(Math.floor(index / wide), index % wide)}: ${v === v ? say(v) : emptyLabel}`;
	};
	const reading = useReading(root, {
		active,
		defaultActive,
		onActiveChange
	}, stops, false, find, says);
	const at = (0, import_react.useRef)(null);
	if (reading.active !== null) at.current = reading.active;
	/** Where the keys go on from: the last cell that was read, or the first; of days the newest. */
	const from = () => at.current !== null && known.has(at.current) ? at.current : stops[days ? stops.length - 1 : 0];
	const last = useLinger(reading.active);
	const read = last !== null && known.has(last) ? last : null;
	const go = (index) => {
		const el = scroller.current;
		if (el && layout && over) {
			const x = layout.left(index % wide);
			const box = el.getBoundingClientRect();
			const from = (grid.current?.getBoundingClientRect().left ?? 0) + x - box.left;
			if (from < LENS.slim) el.scrollLeft += from - LENS.slim;
			else if (from + layout.size.width > box.width - LENS.slim) el.scrollLeft += from + layout.size.width - box.width + LENS.slim;
		}
		reading.keyed.current = true;
		reading.set(index);
	};
	const { onKeyDown, onFocus, onPointerMove, ...hand } = reading.props;
	const props = {
		...hand,
		onFocus: (event) => {
			if (reading.active === null && known.size && event.currentTarget.matches(":focus-visible")) go(from());
		},
		onPointerMove: (event) => {
			if (event.pointerType !== "touch" || !over || reading.active !== null) onPointerMove?.(event);
		},
		onKeyDown: (event) => {
			const far = event.ctrlKey || event.metaKey;
			if (event.altKey || event.shiftKey || !stops.length || far && !["Home", "End"].includes(event.key)) return;
			const ahead = layout?.rtl ? -1 : 1;
			const way = {
				ArrowLeft: [0, -ahead],
				ArrowRight: [0, ahead],
				ArrowUp: [-1, 0],
				ArrowDown: [1, 0],
				Home: [0, -Infinity],
				End: [0, Infinity],
				PageUp: [-Infinity, 0],
				PageDown: [Infinity, 0]
			}[event.key];
			if (!way) return onKeyDown?.(event);
			event.preventDefault();
			const here = from();
			if (far) return go(event.key === "Home" ? stops[0] : stops[stops.length - 1]);
			const [row, column] = [Math.floor(here / wide), here % wide];
			if (reading.active === null && way.every(Number.isFinite)) return go(here);
			const to = [clamp(row + way[0], 0, rows.length - 1), clamp(column + way[1], 0, wide - 1)];
			while (!known.has(to[0] * wide + to[1]) && (to[0] !== row || to[1] !== column)) {
				to[0] -= Math.sign(to[0] - row);
				to[1] -= Math.sign(to[1] - column);
			}
			go(to[0] * wide + to[1]);
		}
	};
	const where = (column, row) => {
		if (!layout) return {
			x: 0,
			y: 0
		};
		return {
			x: (grid.current?.getBoundingClientRect().left ?? 0) - (room.current?.getBoundingClientRect().left ?? 0) + (layout.rtl ? layout.whole - (column + 1) * layout.across + GAP : column * layout.across) + layout.size.width / 2,
			y: row * layout.down + layout.size.height / 2
		};
	};
	const onScroll = () => {
		if (reading.active === null) return;
		const { x } = where(reading.active % wide, 0);
		const box = scroller.current;
		if (box && (x < box.offsetLeft || x > box.offsetLeft + box.offsetWidth)) reading.set(null);
		else follow.current?.();
	};
	(0, import_react.useLayoutEffect)(() => pictureAgain(svg.current), [paths, inks]);
	const lens = layout && {
		height: Math.max(LENS.slim, layout.size.height + 12),
		width: Math.max(LENS.slim, layout.size.height + 12, layout.size.width + 12)
	};
	const zoom = LOUPE.zoom ?? 1;
	const small = !!lens && !!layout && layout.size.width * zoom + 8 < lens.width;
	const roomy = (0, import_react.useMemo)(() => {
		if (!place || !some) return 0;
		let longest = "";
		for (const row of values) for (const v of row) if (v === v && say(v).length > longest.length) longest = say(v);
		return Math.ceil(widthOf(longest, place.font) * 1.34);
	}, [
		values,
		place,
		some,
		say
	]);
	const tight = !!layout && !!lens && roomy > (layout.width - lens.width) / 2 - PANE;
	const every = layout ? Math.ceil(16 / layout.down) : 1;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		className: `not-prose relative min-w-0 ${fills(className)} ${className}`,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: room,
				className: "@container relative isolate",
				style: {
					height: layout?.height ?? (days ? `calc(${rows.length} * clamp(${LEAST}px, (100cqw - ${DAYS}px) / ${Math.max(1, wide)}, ${DAY}px) + ${NAMES}px)` : rowOf(rows.length) * rows.length + NAMES),
					minHeight: some ? void 0 : 96
				},
				children: [!some && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid h-full min-h-24 place-items-center",
					children: typeof empty === "string" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
						size: "sm",
						title: empty
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 414,
						columnNumber: 105
					}, this) : empty
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 414,
					columnNumber: 19
				}, this), layout && some && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						"aria-hidden": true,
						className: "absolute inset-y-0 start-0 text-xs leading-4 whitespace-nowrap",
						children: rows.map((name, r) => (r + (days ? 1 : 0)) % every === (days ? every - 1 : 0) ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `absolute start-0 -translate-y-1/2 truncate text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
							style: {
								top: layout.top(r) + layout.size.height / 2,
								width: layout.start - 12
							},
							children: name
						}, r, false, {
							fileName: _jsxFileName,
							lineNumber: 421,
							columnNumber: 19
						}, this) : null)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 417,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						ref: scroller,
						onScroll,
						className: `absolute -top-1.5 -bottom-1.5 -end-1.5 overflow-x-auto overflow-y-hidden overscroll-x-contain p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`,
						style: { insetInlineStart: layout.start - 6 },
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							ref: grid,
							className: "relative",
							style: {
								width: layout.whole,
								height: layout.height
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
									ref: svg,
									"aria-hidden": true,
									width: layout.whole,
									height: layout.height - NAMES,
									className: "absolute top-0 left-0 forced-color-adjust-none transition-opacity duration-[250ms] print:opacity-100!",
									style: { opacity: seen ? void 0 : 0 },
									children: paths.map(({ step, d }) => {
										if (step === null) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
											d,
											fill: "none",
											stroke: "currentColor",
											strokeOpacity: .15
										}, "none", false, {
											fileName: _jsxFileName,
											lineNumber: 431,
											columnNumber: 47
										}, this);
										const ink = inks[step < 0 ? 1 : 0];
										return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
											d,
											fill: "var(--glass-chart-ink)",
											fillOpacity: strength(Math.abs(step), scale.steps),
											style: ink.style,
											className: `[print-color-adjust:exact] ${ink.className}`
										}, step, false, {
											fileName: _jsxFileName,
											lineNumber: 433,
											columnNumber: 28
										}, this);
									})
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 429,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									"aria-hidden": true,
									className: "absolute inset-x-0 bottom-0 text-xs leading-4 whitespace-nowrap tabular-nums",
									children: layout.names.map(({ text, w, at }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: `absolute bottom-0 -translate-x-1/2 truncate text-center text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
										style: {
											left: at,
											width: w + 2
										},
										children: text
									}, i, false, {
										fileName: _jsxFileName,
										lineNumber: 438,
										columnNumber: 21
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 436,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									...props,
									"data-drawer-no-drag": "",
									"data-carousel-no-drag": "",
									"aria-label": label,
									"aria-labelledby": labelledBy,
									className: `absolute inset-x-0 top-0 rounded-[6px] select-none [-webkit-touch-callout:none] ${over ? "" : "touch-pan-y"} outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]`,
									style: { height: layout.height - NAMES }
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 443,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 428,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 427,
						columnNumber: 13
					}, this),
					scrolls && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {
						axis: "x",
						of: scroller
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 454,
						columnNumber: 25
					}, this),
					read !== null && lens && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ReadingGlass, {
						open: reading.active !== null,
						at: read % wide,
						across: Math.floor(read / wide),
						where,
						width: lens.width,
						height: lens.height,
						corners: "rounded-[14px]",
						room: {
							width: layout.width,
							height: layout.height
						},
						rtl: layout.rtl,
						optics: LOUPE,
						keyed: reading.keyed,
						follow,
						mark: small && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "absolute top-1/2 left-1/2 -translate-1/2 border-2 border-current",
							style: {
								width: layout.size.width * zoom + 4,
								height: layout.size.height * zoom + 4,
								borderRadius: Math.min(CORNER, layout.size.height / 4) * zoom + 2
							}
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 471,
							columnNumber: 21
						}, this),
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-xs leading-4 wrap-anywhere opacity-70",
							children: long(Math.floor(read / wide), read % wide)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 478,
							columnNumber: 17
						}, this), valueOf(read) !== valueOf(read) || tight ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: `font-semibold wrap-anywhere tabular-nums ${tight ? "text-xs leading-5" : "text-[15px]"}`,
							children: valueOf(read) === valueOf(read) ? say(valueOf(read)) : emptyLabel
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 479,
							columnNumber: 61
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Value, {
							value: valueOf(read),
							text: say(valueOf(read)),
							least: roomy
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 479,
							columnNumber: 240
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 456,
						columnNumber: 15
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 416,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 413,
				columnNumber: 7
			}, this),
			legend && scale && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Legend, {
				scale,
				inks,
				say
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 485,
				columnNumber: 27
			}, this),
			some && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sheet, {
				caption: label,
				...table
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 486,
				columnNumber: 16
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 412,
		columnNumber: 5
	}, this);
}
/** The room for the names of the days, whatever the language, so that the height of the grid is known before any script. */
var DAYS = 40;
var rowOf = (rows) => rows > ROW.many ? ROW.low : ROW.tall;
/** A number for each pair of a row and a column. */
function GlassHeatmap({ rows, columns, data, active, defaultActive = null, onActiveChange, format, locale: ownLocale, emptyLabel = "No data", ...rest }) {
	const locale = usePageLocale(ownLocale);
	const { say } = useNumbers(format, locale);
	const down = useSame(rows);
	const across = useSame(columns);
	const values = useSame((0, import_react.useMemo)(() => rows.map((_, r) => columns.map((_, c) => real(data[r]?.[c]))), [
		rows,
		columns,
		data
	]));
	const wide = columns.length;
	const indexOf = (cell) => cell && cell.column >= 0 && cell.column < wide ? cell.row * wide + cell.column : null;
	const marks = (0, import_react.useMemo)(() => across.map((text, column) => ({
		column,
		text
	})), [across]);
	const table = (0, import_react.useMemo)(() => ({
		heads: across,
		names: down,
		cells: values.map((row) => row.map((v) => v === v ? say(v) : emptyLabel))
	}), [
		across,
		down,
		values,
		say,
		emptyLabel
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
		rows: down,
		columns: across,
		marks,
		starts: false,
		values,
		long: (r, c) => `${down[r]}, ${across[c]}`,
		days: false,
		active: active === void 0 ? void 0 : indexOf(active),
		defaultActive: indexOf(defaultActive),
		onActiveChange: (index) => onActiveChange?.(index === null ? null : {
			row: Math.floor(index / wide),
			column: index % wide
		}),
		table,
		say,
		emptyLabel,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 507,
		columnNumber: 5
	}, this);
}
/** A number a day: a column is a week, and its rows are the days of it. */
function GlassHeatmapDays({ data, from, to, missing = null, weekStartsOn, active, defaultActive = null, onActiveChange, format, locale: ownLocale, emptyLabel = "No data", ...rest }) {
	const locale = usePageLocale(ownLocale);
	const { say } = useNumbers(format, locale);
	const first = ((weekStartsOn ?? firstDayOfWeek(locale)) % 7 + 7) % 7;
	const given = useSame(data);
	const span = (0, import_react.useMemo)(() => {
		const known = /* @__PURE__ */ new Map();
		for (const { date, value } of given) {
			const day = dayOf(date);
			if (day && isISODate(day)) known.set(day, real(value));
		}
		const all = [...known.keys()].sort();
		const [asked, until] = [dayOf(from), dayOf(to)];
		const end = isISODate(until) ? until : all[all.length - 1];
		let begin = isISODate(asked) ? asked : all[0];
		if (!begin || !end || begin > end) return null;
		if (daysBetween(begin, end) > WEEKS * 7) begin = addDays(end, -7308);
		const start = startOfWeek(begin, first);
		const before = daysBetween(start, begin);
		const days = daysBetween(begin, end) + 1;
		return {
			known,
			start,
			before,
			days,
			weeks: Math.ceil((before + days) / 7)
		};
	}, [
		given,
		from,
		to,
		first
	]);
	const weeks = span?.weeks ?? 0;
	/** The day of a cell, and the cell of a day. */
	const dayAt = (index) => span ? addDays(span.start, index % weeks * 7 + Math.floor(index / weeks)) : "";
	const indexOf = (date) => {
		const day = dayOf(date);
		if (!span || !day || !isISODate(day)) return null;
		const i = daysBetween(span.start, day);
		return i >= span.before && i < span.before + span.days ? i % 7 * weeks + Math.floor(i / 7) : null;
	};
	const grid = (0, import_react.useMemo)(() => {
		const values = Array.from({ length: span ? 7 : 0 }, () => []);
		const marks = [];
		const names = [];
		const cells = [];
		if (span) for (let i = 0; i < span.weeks * 7; i++) {
			const day = addDays(span.start, i);
			const inside = i >= span.before && i < span.before + span.days;
			const v = inside ? span.known.has(day) ? span.known.get(day) ?? NaN : real(missing) : NaN;
			values[i % 7].push(v);
			if (!inside) continue;
			names.push(formatDate(day, locale, { dateStyle: "long" }));
			cells.push([v === v ? say(v) : emptyLabel]);
			if (day.endsWith("-01")) marks.push({
				column: Math.floor(i / 7),
				text: formatDate(day, locale, day.slice(5, 7) === "01" ? { year: "numeric" } : { month: "short" })
			});
		}
		if (span && !marks.length) marks.push({
			column: 0,
			text: formatDate(addDays(span.start, span.before), locale, { month: "short" })
		});
		const has = (index) => {
			const i = span ? index % span.weeks * 7 + Math.floor(index / span.weeks) : -1;
			return !!span && i >= span.before && i < span.before + span.days;
		};
		return {
			values,
			marks,
			has,
			columns: Array.from({ length: weeks }, () => ""),
			table: {
				names,
				cells
			}
		};
	}, [
		span,
		weeks,
		missing,
		locale,
		say,
		emptyLabel
	]);
	const rows = (0, import_react.useMemo)(() => span ? weekdayNames(locale, "short", first) : [], [
		span,
		locale,
		first
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
		rows,
		starts: true,
		...grid,
		long: (r, c) => formatDate(dayAt(r * weeks + c), locale, {
			weekday: "short",
			day: "numeric",
			month: "long",
			year: "numeric"
		}),
		days: true,
		active: active === void 0 ? void 0 : indexOf(active),
		defaultActive: indexOf(defaultActive),
		onActiveChange: (index) => onActiveChange?.(index === null ? null : dayAt(index)),
		say,
		emptyLabel,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 585,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassHeatmapDays as n, GlassHeatmap as t };
