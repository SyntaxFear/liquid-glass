import { m as require_jsx_runtime, n as createParts, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as localeOf, t as bindPageLocale } from "./locale-yyy-qnH_.js";
import { t as flagWhileBound } from "./bound-keys-ymtEjDSv.js";
import { t as checkName } from "./name-check-24rybc2I.js";
import { t as clamp } from "./steps-DfgwMQZX.js";
import { n as formatNumber } from "./format-BLxcH6Vo.js";
import { t as css } from "./inline-style-D5z9WZdd.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/gauge/gauge.js
function gaugeSettings(options) {
	const min = finite(options.min, 0);
	return {
		min,
		max: Math.max(min, finite(options.max, 100)),
		format: options.format,
		locale: options.locale,
		getValueLabel: options.getValueLabel
	};
}
function finite(value, fallback) {
	return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
function percentBetween(value, min, max) {
	if (max <= min) return value >= max ? 100 : 0;
	return (clamp(value, min, max) - min) / (max - min) * 100;
}
function formatGaugeValue(value, settings) {
	if (value === null) return "";
	const { format, min, max } = settings;
	const locale = localeOf(settings);
	if (typeof format === "function") return format(value);
	if (format && format.style !== "percent") return formatNumber(value, locale, format);
	return formatNumber(percentBetween(value, min, max) / 100, locale, format ?? { style: "percent" });
}
function gaugeValueText(value, settings) {
	const formatted = formatGaugeValue(value, settings);
	if (!settings.getValueLabel) return formatted || void 0;
	const percent = value === null ? null : percentBetween(value, settings.min, settings.max);
	return settings.getValueLabel(value, {
		formatted,
		percent,
		min: settings.min,
		max: settings.max
	});
}
function gaugeAria(value, settings) {
	return {
		"aria-valuemin": String(settings.min),
		"aria-valuemax": String(settings.max),
		"aria-valuenow": value === null ? void 0 : String(clamp(value, settings.min, settings.max)),
		"aria-valuetext": gaugeValueText(value, settings)
	};
}
function indicatorStyle(percent) {
	return percent === null ? void 0 : css({
		"inset-inline-start": 0,
		width: `${roundPercent(percent)}%`
	});
}
function roundPercent(percent) {
	return Math.round(percent * 1e4) / 1e4;
}
var labelId = (id) => `${id}-label`;
var labelledBy = (state, id) => state.labels || !state.bound ? labelId(id) : void 0;
function gaugeApi(store) {
	return { internal: { label: () => {
		store.set({ labels: store.get().labels + 1 });
		let bound = true;
		return () => {
			if (!bound) return;
			bound = false;
			store.set({ labels: store.get().labels - 1 });
		};
	} } };
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/progress/progress.js
var valueOf = (options) => options.value === null || options.value === void 0 ? null : finite(options.value, 0);
function percentOf(state) {
	return state.value === null ? null : percentBetween(state.value, state.min, state.max);
}
function statusOf(state) {
	if (state.value === null) return "indeterminate";
	return state.value >= state.max ? "complete" : "progressing";
}
function progressState(state) {
	return {
		value: state.value,
		percent: percentOf(state),
		status: statusOf(state)
	};
}
function statusAttrs(state) {
	const status = statusOf(state);
	return {
		"data-indeterminate": status === "indeterminate" ? "" : void 0,
		"data-progressing": status === "progressing" ? "" : void 0,
		"data-complete": status === "complete" ? "" : void 0
	};
}
var settings = (options) => ({
	...gaugeSettings(options),
	value: valueOf(options)
});
var progress = /* @__PURE__ */ definePrimitive({
	name: "progress",
	options: {
		min: "number",
		max: "number",
		format: "value",
		locale: "string",
		getValueLabel: "value",
		value: "number"
	},
	state: (options) => ({
		...settings(options),
		labels: 0,
		bound: false,
		pageLocale: null
	}),
	sync: settings,
	controlled: [],
	api: ({ store }) => gaugeApi(store),
	slots: (slot) => ({
		root: slot({
			role: "progressbar",
			state: progressState,
			attrs: (state, { id }) => {
				const percent = percentOf(state);
				return {
					...gaugeAria(state.value, state),
					"aria-labelledby": labelledBy(state, id),
					...statusAttrs(state),
					style: percent === null ? void 0 : css({ "--progress-value": `${roundPercent(percent)}%` })
				};
			},
			bind: (el, { store, id }) => {
				bindPageLocale(el, (pageLocale) => store.set({ pageLocale }));
				checkName(el, "Progress", {
					component: "progress",
					id
				});
				return flagWhileBound(store, "bound");
			}
		}),
		track: slot({
			state: progressState,
			attrs: statusAttrs
		}),
		indicator: slot({
			state: progressState,
			attrs: (state) => ({
				...statusAttrs(state),
				style: indicatorStyle(percentOf(state))
			})
		}),
		label: slot({
			state: progressState,
			attrs: (state, { id }) => ({
				id: labelId(id),
				...statusAttrs(state)
			}),
			bind: (_, { api }) => api.internal.label()
		}),
		value: slot({
			state: (state) => ({
				...progressState(state),
				text: formatGaugeValue(state.value, state)
			}),
			attrs: statusAttrs
		})
	})
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/progress.js
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(progress, {
	root: "div",
	track: "div",
	indicator: "div",
	label: "span",
	value: "span"
});
var Progress = parts.Root;
var ProgressTrack = parts.Track;
parts.Indicator;
var ProgressLabel = parts.Label;
var text = (state) => state.text;
function ProgressValue({ children = text, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Value, {
		...props,
		children
	});
}
//#endregion
export { finite as a, gaugeAria as c, labelId as d, labelledBy as f, ProgressValue as i, gaugeSettings as l, roundPercent as m, ProgressLabel as n, formatGaugeValue as o, percentBetween as p, ProgressTrack as r, gaugeApi as s, Progress as t, indicatorStyle as u };
