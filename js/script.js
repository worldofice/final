// =========================================================
// mayumi jusuf: portfolio script
// day / night mode button, remembered between pages
// (built with help from Claude (AI))
// =========================================================

// DOM queries
const modeButton = document.querySelector("#theme-toggle");
const root = document.querySelector("html");

// switch the page to "day" or "night"
function setMode(mode) {
  if (mode === "night") {
    root.setAttribute("data-theme", "dark");               // changes the CSS colors
    modeButton.textContent = "MODE: [ ] DAY [x] NIGHT";    // changes the button text
    modeButton.setAttribute("aria-pressed", "true");
  } else {
    root.removeAttribute("data-theme");
    modeButton.textContent = "MODE: [x] DAY [ ] NIGHT";
    modeButton.setAttribute("aria-pressed", "false");
  }
}

// runs when the button is clicked
function toggleMode() {
  let newMode = "night";
  if (root.getAttribute("data-theme") === "dark") {
    newMode = "day";
  }
  setMode(newMode);

  // remember it for the other pages
  try {
    localStorage.setItem("mode", newMode);
  } catch (e) {
    // if the browser blocks storage, the button still works on this page
  }
}

if (modeButton) {
  let saved = "day";
  try {
    saved = localStorage.getItem("mode") || "day";
  } catch (e) {
    saved = "day";
  }
  setMode(saved);

  modeButton.addEventListener("click", toggleMode);
}
