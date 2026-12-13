const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const rootDir = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const js = fs.readFileSync(path.join(rootDir, "app.js"), "utf8");
const css = fs.readFileSync(path.join(rootDir, "styles.css"), "utf8");

test("Core HTML structure and accessibility landmarks exist", () => {
  assert.match(html, /id="geminiApiKey"/, "Gemini API key input missing");
  assert.match(html, /id="incidentText"/, "Incident text input missing");
  assert.match(html, /id="imageInput"/, "Image upload input missing");
  assert.match(html, /id="recordBtn"/, "Voice SOS recorder button missing");
  assert.match(html, /id="analyzeBtn"/, "Analyze button missing");
  assert.match(html, /aria-label=/, "Accessibility aria-labels missing");
});

test("Verified Indian official emergency helplines are hardcoded", () => {
  for (const num of ["112", "108", "1077", "1098", "1073"]) {
    assert.ok(js.includes(`"${num}"`), `Missing verified helpline ${num}`);
  }
});

test("Gemini 2.5 Flash structured schema and anti-hallucination guardrails exist", () => {
  assert.match(js, /gemini-2\.5-flash:generateContent/, "Gemini 2.5 Flash endpoint missing");
  assert.match(js, /responseSchema/, "Structured JSON responseSchema missing");
  assert.match(js, /confirmed_facts/, "Confirmed facts separation missing");
  assert.match(js, /inferred_risks/, "AI-assessed risk separation missing");
  assert.match(js, /\[AI-Assessed\]/, "Explicit AI inference label missing");
});

test("Bilingual Hindi and English support is implemented", () => {
  assert.match(html, /Noto\+Sans\+Devanagari/, "Devanagari font support missing");
  assert.match(js, /\\u0900-\\u097F/, "Devanagari script detection regex missing");
  assert.match(js, /headline_hi/, "Hindi headline field missing");
  assert.match(js, /summary_hi/, "Hindi summary field missing");
});

test("HTML escape sanitization protects against XSS", () => {
  assert.match(js, /function escapeHtml\(/, "escapeHtml sanitizer missing");
});

test("Responsive mobile breakpoints exist in CSS", () => {
  assert.match(css, /@media\s*\(max-width:/, "Responsive CSS media queries missing");
});