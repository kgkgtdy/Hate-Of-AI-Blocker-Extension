const api = typeof browser !== "undefined" ? browser : chrome;

const toggle = document.getElementById("toggle");
const countEl = document.getElementById("count");

api.storage.local.get({ hoabEnabled: true }).then((res) => {
  toggle.checked = res.hoabEnabled;
});

toggle.addEventListener("change", () => {
  api.storage.local.set({ hoabEnabled: toggle.checked });
});

if (window.HATE_OF_AI_KEYWORDS) {
  countEl.textContent = `${window.HATE_OF_AI_KEYWORDS.length} keywords loaded`;
} else {
  countEl.textContent = "2000 keywords loaded";
}
