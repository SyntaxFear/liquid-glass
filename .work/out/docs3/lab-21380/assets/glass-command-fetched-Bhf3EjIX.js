import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Ticket01Icon } from "./Ticket01Icon-ZktNcBPe.js";
import { t as UserAdd01Icon } from "./UserAdd01Icon-LQYArxm_.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { t as GlassCommand } from "./glass-command-Cc0ZNTIw.js";
//#region src/docs/demos/glass-command-fetched.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-command-fetched.tsx";
var people = [
	"Amara Okafor",
	"Diego Fuentes",
	"Hana Suzuki",
	"Leyla Demir",
	"Nino Beridze",
	"Omar Haddad",
	"Sofia Lindgren",
	"Tariq Aziz"
];
var findPeople = (query, signal) => new Promise((resolve, reject) => {
	const id = setTimeout(() => {
		if (query === "error") return reject(/* @__PURE__ */ new Error("No connection"));
		resolve(people.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => ({
			value: name,
			label: name,
			icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
				name,
				size: "xs",
				"aria-hidden": true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 138
			}, void 0)
		})));
	}, 500);
	signal.addEventListener("abort", () => clearTimeout(id));
});
var items = [{
	value: "invite",
	label: "Invite to the trip",
	icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: UserAdd01Icon }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 57
	}, void 0),
	placeholder: "Search people",
	loadItems: findPeople
}, {
	value: "bookings",
	label: "Show bookings",
	icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Ticket01Icon }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 54
	}, void 0)
}];
function Demo() {
	const [last, setLast] = (0, import_react.useState)("Nobody invited yet");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[30rem] w-full max-w-md flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			className: "text-center text-sm text-neutral-600 dark:text-neutral-400",
			children: last
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 32,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCommand, {
			items,
			defaultPages: ["invite"],
			onAction: (item) => setLast(item.value === "bookings" ? "Two flights and a hotel" : `${item.label} is invited`)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
