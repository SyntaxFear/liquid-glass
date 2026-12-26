import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassFileUpload } from "./glass-file-upload-zDR2Gc2g.js";
//#region src/docs/demos/glass-file-upload-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-file-upload-basic.tsx";
/** A flat picture where you would have a photo: the sea, a hill and the sun. */
var picture = (sky, sea, hill, sun) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${sky}" d="M0 0h80v80H0z"/><circle cx="56" cy="26" r="9" fill="${sun}"/><path fill="${hill}" d="M0 58 26 30l20 22 10-9 24 21v16H0z"/><path fill="${sea}" d="M0 60h80v20H0z"/></svg>`;
var file = (name, type, size, content = "") => new File([content.padEnd(size)], name, { type });
var papers = [
	file("Old harbour from the ferry.jpeg", "image/svg+xml", 24e5, picture("#f6b38b", "#2f6f8f", "#7b4b3a", "#ffe08a")),
	file("Boarding passes, Ana and Mateo, Tbilisi to Lisbon.pdf", "application/pdf", 312e3),
	file("Budget.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", 48e3)
];
/** The server: it takes a few seconds, and loses the budget the first time. */
var lost = false;
var send = (file, { signal, onProgress }) => new Promise((done, fail) => {
	let share = 0;
	const timer = setInterval(() => {
		share += .01 + Math.random() * .03;
		if (share < 1 && !(file.name === "Budget.xlsx" && !lost && share > .5)) return onProgress(share);
		clearInterval(timer);
		if (share >= 1) return done();
		lost = true;
		fail("The connection was lost");
	}, 110);
	signal.addEventListener("abort", () => clearInterval(timer));
});
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileUpload, {
		multiple: true,
		accept: "image/*,.pdf,.xlsx,.csv",
		maxSize: 1e7,
		hint: "Pictures, PDF and tables, up to 10 MB",
		upload: send,
		defaultValue: papers
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 35,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
