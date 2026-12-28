import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassMessage } from "./glass-message-BI6AT6g6.js";
import { r as GlassTrace } from "./glass-trace-OhHH2Cqr.js";
//#region src/docs/demos/glass-trace-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-trace-basic.tsx";
var sources = [
	{
		title: "State of the Georgian Military Road",
		url: "https://example.com/georoad",
		site: "georoad.ge"
	},
	{
		title: "Forecast for Gudauri and Stepantsminda",
		url: "https://example.com/meteo",
		site: "meteo.gov.ge"
	},
	{
		title: "Kazbek in October, a week by week guide",
		url: "https://example.com/caucasus",
		site: "caucasus-trekking.com"
	}
];
var thoughts = "They want to drive up on Friday. That is late in October, so the pass may already be icy in the morning. I should look at the road first, then at the weather, and only then say when to leave.";
/** What happens, and when it is over (ms after the question). Yours comes from the model. */
var script = [
	{
		from: 0,
		to: 3600,
		running: "Thinking about the pass",
		step: {
			id: "think",
			kind: "think",
			title: "Thought about the pass",
			detail: thoughts
		}
	},
	{
		from: 3600,
		to: 6e3,
		running: "Looking for the state of the road",
		step: {
			id: "road",
			kind: "search",
			title: "Looked for the state of the road",
			sources
		}
	},
	{
		from: 6e3,
		to: 8e3,
		running: "Reading 3 pages",
		step: {
			id: "read",
			kind: "read",
			title: "Read 3 pages"
		}
	}
];
var END = 8e3;
function Demo() {
	const [turn, setTurn] = (0, import_react.useState)(0);
	const [at, setAt] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const from = performance.now();
		const timer = setInterval(() => {
			const now = performance.now() - from;
			setAt(now);
			if (now > END) clearInterval(timer);
		}, 100);
		return () => clearInterval(timer);
	}, [turn]);
	const steps = script.filter(({ from }) => at >= from).map(({ from, to, running, step }) => {
		if (at >= to) return step;
		const words = thoughts.split(" ");
		return {
			...step,
			title: running,
			status: "running",
			sources: void 0,
			detail: step.detail && words.slice(0, Math.ceil(words.length * (at - from) / (to - from - 600))).join(" ")
		};
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[24rem] w-full max-w-md flex-col items-start gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
				from: "me",
				className: "w-full",
				children: "Can we drive to Kazbek on Friday?"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 46,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTrace, {
				running: at < END,
				steps
			}, turn, false, {
				fileName: _jsxFileName,
				lineNumber: 49,
				columnNumber: 7
			}, this),
			at >= END && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-col items-start gap-5 transition-opacity duration-200 starting:opacity-0",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: "Yes, but not early. The road is open, and the pass is below zero until nine. Leave Tbilisi at eight and you cross it in the sun." }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 52,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size: "sm",
					onClick: () => {
						setAt(0);
						setTurn(turn + 1);
					},
					children: "Ask again"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 53,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 51,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 45,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
