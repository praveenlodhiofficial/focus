import browser from "webextension-polyfill";

console.log("Hello from the foco!");

browser.runtime.onInstalled.addListener((details) => {
  console.log("Extension installed:", details);
});
