(function () {
  "use strict";

  let enabled = true;
  const PROCESSED_ATTR = "data-hoab-checked";
  const COMMENT_TEXT_SELECTOR = "#content-text";

  const LEET = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s", "!": "i", "|": "i" };

  function normalize(str) {
    return str
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[013457@$!|]/g, (c) => LEET[c] || c)
      .replace(/([a-z])\1{2,}/g, "$1")
      .replace(/\b([a-z])[\s.\-_*]+(?=[a-z]\b)/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  }

  const FUZZY = [
    /\bart[a-z]{0,4}f[a-z]{0,5}\s*-?\s*int[a-z]{0,3}l+[a-z]{0,3}g[a-z]*/,
    /\b(organic|natural|human)\s+stupid[a-z]*/,
    /\bchat\s*-?\s*g\s*p\s*t\b/,
    /\bgpt\s*-?\s*\d*\b/,
    /\bslo+p+[a-z]*\b/,
    /\bhuman[\s-]*(made|written|created|generated|art|drawn)\b/,
    /\bclank[ae]r?s?\b/,
    /\bmachine[\s-]*(learning|generated|made)\b/,
    /\bmid\s*journ[a-z]*\b/,
    /\bdeep\s*fak[a-z]*\b/,
    /\bai\s*(gen|generated|art|slop|made|voice|video|image|music|cover)\b/,
    /\b(made|written|generated|created)\s+(by|with)\s+ai\b/,
    /\b(anti|hate|ban|stop|f\w*k)\s*-?\s*ai\b/,
    /\bai\b/,
  ];

  let KEYWORD_REGEX = null;
  function buildRegex() {
    const list = window.HATE_OF_AI_KEYWORDS;
    if (!list || !list.length) return null;
    const escaped = list
      .slice()
      .sort((a, b) => b.length - a.length)
      .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    try {
      return new RegExp(
        escaped.map((k) => `(?<![a-z0-9])${k}(?![a-z0-9])`).join("|"),
        "i"
      );
    } catch (e) {
      return new RegExp(escaped.map((k) => `\\b${k}\\b`).join("|"), "i");
    }
  }

  function commentMatches(text) {
    const n = normalize(text);
    if (KEYWORD_REGEX && KEYWORD_REGEX.test(n)) return true;
    return FUZZY.some((r) => r.test(n));
  }

  function censorComment(el) {
    if (el.classList.contains("hoab-blackbar")) return;
    el.classList.add("hoab-blackbar");
    el.addEventListener("click", () => el.classList.toggle("hoab-revealed"));
  }

  function uncensorComment(el) {
    el.classList.remove("hoab-blackbar", "hoab-revealed");
  }

  function checkTextEl(textEl) {
    if (!enabled) return;
    if (textEl.getAttribute(PROCESSED_ATTR) === "1") return;
    const text = textEl.textContent || "";
    if (!text.trim()) return;
    textEl.setAttribute(PROCESSED_ATTR, "1");
    if (commentMatches(text)) censorComment(textEl);
  }

  function deepScan(root, seen) {
    if (!root || seen.has(root) || !root.querySelectorAll) return;
    seen.add(root);
    root.querySelectorAll(COMMENT_TEXT_SELECTOR).forEach(checkTextEl);
    root.querySelectorAll("*").forEach((el) => {
      if (el.shadowRoot) deepScan(el.shadowRoot, seen);
    });
  }

  function scanAll() {
    if (!enabled) return;
    deepScan(document, new Set());
  }

  function uncensorAll() {
    const seen = new Set();
    (function walk(root) {
      if (!root || seen.has(root) || !root.querySelectorAll) return;
      seen.add(root);
      root.querySelectorAll(".hoab-blackbar").forEach(uncensorComment);
      root.querySelectorAll("[" + PROCESSED_ATTR + "]").forEach((el) =>
        el.removeAttribute(PROCESSED_ATTR)
      );
      root.querySelectorAll("*").forEach((el) => {
        if (el.shadowRoot) walk(el.shadowRoot);
      });
    })(document);
  }

  let pending = false;
  function scheduleScan() {
    if (pending) return;
    pending = true;
    setTimeout(() => {
      pending = false;
      scanAll();
    }, 250);
  }

  function start() {
    KEYWORD_REGEX = buildRegex();
    scanAll();
    new MutationObserver(scheduleScan).observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    setInterval(scanAll, 1500);
  }

  function init() {
    if (document.documentElement) start();
    else document.addEventListener("DOMContentLoaded", start);
  }

  const api =
    typeof browser !== "undefined" ? browser : typeof chrome !== "undefined" ? chrome : null;

  init();

  if (api && api.storage && api.storage.local) {
    try {
      api.storage.local.get({ hoabEnabled: true }, (res) => {
        enabled = !res || res.hoabEnabled !== false;
        if (!enabled) uncensorAll();
      });
    } catch (e) {}
    api.storage.onChanged.addListener((changes) => {
      if (changes.hoabEnabled) {
        enabled = changes.hoabEnabled.newValue !== false;
        if (enabled) scanAll();
        else uncensorAll();
      }
    });
  }
})();
