import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassMessage } from "./glass-message-BI6AT6g6.js";
import { t as GlassMessageScroller } from "./glass-message-scroller-KuVloD4V.js";
//#region src/docs/demos/glass-message-scroller-answer.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-message-scroller-answer.tsx";
var questions = [{
	asked: "Which bread for a three-day walk?",
	answer: "Take shotis puri for the first day only: it is hard by the evening.\n\nFor the days after, a dense rye keeps, and does not mind being sat on. Cut it before you leave. A loaf of 800 g is enough for two people, with cheese and walnuts beside it.\n\nWrap it in cloth and not in plastic, or the crust goes soft and the inside goes damp."
}, {
	asked: "And water, up on the pass?",
	answer: "There are two springs on the way up, the last one an hour under the pass. After that there is none until the river on the other side, about four hours on.\n\nFill three litres each at the second spring. The river comes from the glacier and is grey with stone: let it stand for ten minutes, then filter it.\n\nIn a dry September the first spring may be gone. Ask at the last house in the village; they know that day by day."
}];
function Demo() {
	const [asked, setAsked] = (0, import_react.useState)(1);
	const [length, setLength] = (0, import_react.useState)(Infinity);
	const timer = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => () => clearTimeout(timer.current), []);
	const writes = length < questions[(asked - 1) % 2].answer.length;
	const ask = () => {
		const { answer } = questions[asked % 2];
		setAsked(asked + 1);
		setLength(0);
		let at = 0;
		const write = () => {
			at += 4 + Math.round(Math.random() * 8);
			setLength(at);
			if (at < answer.length) timer.current = window.setTimeout(write, 40);
		};
		timer.current = window.setTimeout(write, 1e3);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-md flex-col items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessageScroller, {
			"aria-label": "Packing",
			className: "h-96 w-full rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]",
			children: Array.from({ length: asked }, (_, i) => {
				const { asked: question, answer } = questions[i % 2];
				const last = i === asked - 1;
				return [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
					from: "me",
					children: question
				}, `${i}-asked`, false, {
					fileName: _jsxFileName,
					lineNumber: 41,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
					variant: "plain",
					name: "Guide",
					streaming: last && writes,
					children: last ? answer.slice(0, length) : answer
				}, `${i}-answer`, false, {
					fileName: _jsxFileName,
					lineNumber: 44,
					columnNumber: 13
				}, this)];
			})
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 36,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			onClick: ask,
			disabled: writes,
			children: "Ask the next one"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 50,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 34,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
