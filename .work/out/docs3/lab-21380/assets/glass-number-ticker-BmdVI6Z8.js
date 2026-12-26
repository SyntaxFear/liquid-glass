import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { F as QUIET, M as PLATE, ht as noWider, y as INK } from "./glass-parts-DyUxHPok.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
//#region src/components/liquid-glass/glass-number-ticker.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-number-ticker.tsx";
function GlassNumberTicker(props) {
	return props.until !== void 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Until, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 75,
		columnNumber: 38
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Count, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 75,
		columnNumber: 61
	}, this);
}
function Count({ value, from = 0, duration = 1800, format, compact = false, prefix, suffix, onEnd, locale: ownLocale, className = "", until: _, ...rest }) {
	const locale = usePageLocale(ownLocale);
	const root = (0, import_react.useRef)(null);
	const [seen, setSeen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = root.current;
		if (!el || seen) return;
		const watch = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && setSeen(true), { threshold: .5 });
		watch.observe(el);
		return () => watch.disconnect();
	}, [seen]);
	const written = typeof format === "function" ? format : new Intl.NumberFormat(locale, {
		signDisplay: "negative",
		...compact ? {
			notation: "compact",
			maximumFractionDigits: 1
		} : {},
		...format
	}).format;
	const write = (number) => Number.isNaN(number) ? "–" : written(number);
	const last = write(value);
	const first = from === 0 ? last.replace(/\d/g, "0") : write(from);
	const text = seen ? last : first;
	const ended = (0, import_react.useRef)(onEnd);
	if (ended.current !== null) ended.current = onEnd;
	const finish = () => {
		if (!seen || ended.current === null) return;
		const end = ended.current;
		ended.current = null;
		end?.();
	};
	(0, import_react.useEffect)(() => {
		if (first === last) finish();
	}, [seen]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: root,
		className: `inline-block whitespace-nowrap tabular-nums ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "sr-only fixed!",
			children: [
				prefix,
				last,
				suffix
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 115,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			children: [
				prefix,
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "inline-grid justify-items-end [&>*]:col-start-1 [&>*]:row-start-1",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "invisible leading-[1.2] print:visible",
						children: last
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 124,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
						value: seen ? value : from,
						text,
						follow: true,
						duration,
						onRest: finish,
						className: "leading-[1.2] print:hidden"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 125,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 123,
					columnNumber: 9
				}, this),
				suffix
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 120,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 114,
		columnNumber: 5
	}, this);
}
var UNITS = [
	"days",
	"hours",
	"minutes",
	"seconds"
];
var SECONDS = {
	days: 86400,
	hours: 3600,
	minutes: 60,
	seconds: 1
};
var CELLS = {
	sm: {
		cell: "w-14 rounded-[14px] px-1 py-1.5",
		number: "text-lg",
		name: "text-xs leading-4"
	},
	md: {
		cell: "w-16 rounded-2xl px-1 py-2.5",
		number: "text-[28px]",
		name: "text-xs"
	},
	lg: {
		cell: "w-20 rounded-[20px] px-3 py-3",
		number: "text-[40px]",
		name: "text-[13px] leading-5"
	}
};
/** The seconds that are left, up to the last one begun, or null before the clock is known (on the server, and while hydrating). */
function useLeft(time, onEnd) {
	const [left, setLeft] = (0, import_react.useState)(null);
	const ended = (0, import_react.useRef)(onEnd);
	ended.current = onEnd;
	const told = (0, import_react.useRef)(void 0);
	(0, import_react.useEffect)(() => {
		if (Number.isNaN(time)) return setLeft(null);
		let timer = 0;
		const tick = () => {
			const ms = Math.max(0, time - Date.now());
			setLeft(Math.ceil(ms / 1e3));
			if (!ms) {
				if (told.current !== time) ended.current?.();
				told.current = time;
				return;
			}
			timer = window.setTimeout(tick, ms % 1e3 || 1e3);
		};
		tick();
		return () => clearTimeout(timer);
	}, [time]);
	return left;
}
function Until({ until, units = UNITS, size = "md", variant = "plain", onEnd, locale: ownLocale, className = "", value: _, ...rest }) {
	const locale = usePageLocale(ownLocale);
	const left = useLeft(new Date(until).getTime(), onEnd);
	const glass = variant === "glass";
	const s = CELLS[size];
	let over = left ?? 0;
	const cells = UNITS.filter((unit) => units.includes(unit)).map((unit) => {
		const many = Math.floor(over / SECONDS[unit]);
		over -= many * SECONDS[unit];
		const named = new Intl.NumberFormat(locale, {
			style: "unit",
			unit: unit.slice(0, -1),
			unitDisplay: "long"
		});
		return {
			unit,
			name: named.formatToParts(many).filter(({ type }) => type === "unit").map(({ value }) => value).join(""),
			said: named.format(many),
			digits: new Intl.NumberFormat(locale, {
				minimumIntegerDigits: 2,
				useGrouping: false
			}).format(many)
		};
	});
	const inside = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "sr-only fixed!",
		children: left !== null && new Intl.ListFormat(locale, { type: "unit" }).format(cells.map(({ said }) => said))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 189,
		columnNumber: 7
	}, this), cells.map(({ unit, name, digits }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: `relative flex min-w-min flex-1 flex-col items-center whitespace-nowrap ${s.cell} ${glass ? i ? "before:absolute before:inset-y-3 before:start-0 before:w-px before:bg-current/15" : "" : PLATE}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `font-semibold tracking-tight tabular-nums ${s.number} ${left === null ? "invisible" : ""}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
				value: left ?? 0,
				text: digits,
				follow: "near",
				className: "block leading-[1.2]"
			}, left === null ? "unknown" : "known", false, {
				fileName: _jsxFileName,
				lineNumber: 198,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 197,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `font-medium ${s.name} ${glass ? "" : QUIET}`,
			children: name
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 200,
			columnNumber: 11
		}, this)]
	}, unit, true, {
		fileName: _jsxFileName,
		lineNumber: 191,
		columnNumber: 9
	}, this))] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 188,
		columnNumber: 5
	}, this);
	const box = `inline-flex ${noWider(className)} ${glass ? "px-2" : `gap-2 ${INK}`} ${className}`;
	return glass ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
		role: "timer",
		className: box,
		...rest,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 207,
		columnNumber: 5
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		role: "timer",
		className: box,
		...rest,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 211,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassNumberTicker as t };
