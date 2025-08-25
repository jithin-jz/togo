const test = require("node:test");
const assert = require("node:assert/strict");
const { diff } = require("../index.js");

test("past vs future", () => {
  const now = Date.now();
  assert.equal(diff(now - 65_000, now), "1 minute, 5 seconds ago");
  assert.equal(diff(now + 2 * 60 * 60 * 1000, now), "in 2 hours");
});

test("styles and maxUnits", () => {
  const a = new Date("2025-01-01T00:00:00Z");
  const b = new Date("2025-01-02T01:01:00Z"); // 1 day, 1 hr, 1 min
  assert.equal(diff(a, b, { maxUnits: 1 }), "1 day ago");
  assert.equal(diff(a, b, { style: "short" }), "1 day, 1 hr ago");
  assert.equal(diff(a, b, { style: "narrow" }), "1 d, 1 h ago");
});

test("tiny diffs", () => {
  const now = Date.now();
  assert.equal(diff(now, now), "just now");
  assert.equal(diff(now + 500, now, { zero: "now" }), "now");
});
