import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassMessage } from "./glass-message-BI6AT6g6.js";
import { t as GlassQuestionnaire } from "./glass-questionnaire-CkqsS_Sm.js";
//#region src/docs/demos/glass-questionnaire-single.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-questionnaire-single.tsx";
var question = {
	id: "when",
	title: "Which weekend do you mean?",
	description: "The jeep is free on two of them.",
	options: [{
		value: "the 10th",
		label: "10 and 11 April"
	}, {
		value: "the 24th",
		label: "24 and 25 April",
		description: "Snow is likely above 2,000 m"
	}],
	other: true
};
function Demo() {
	const [answers, setAnswers] = (0, import_react.useState)();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[28rem] w-full max-w-[28rem] flex-col gap-4 text-[15px] leading-5.5 text-neutral-900 dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
				from: "me",
				children: "Book the jeep for the weekend in April"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassQuestionnaire, {
				"aria-label": "One question",
				questions: [question],
				labels: {
					summary: "You said",
					skipped: "Either is fine"
				},
				onComplete: setAnswers
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 7
			}, this),
			answers && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "px-2 transition-opacity duration-200 starting:opacity-0",
				children: answers.when ? `Booked for ${answers.when}. Ana drives, and leaves at six.` : "I took the 10th: the road is dry by then."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 19
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 23,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
