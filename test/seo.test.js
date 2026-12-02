import { test } from "node:test";
import assert from "node:assert/strict";
import { seoTitle, seoDescription } from "../worker/index.js";

const v = (reference, text) => ({ reference, text });

test("title has the verse and the fix", () => {
  assert.equal(seoTitle(v("John 3:16", "x")), "John 3:16 · Verse of the Day | gdbracelets.com Fix");
});

test("short verse is kept whole", () => {
  const d = seoDescription(v("John 11:35", "Jesus wept."));
  assert.equal(d, "“Jesus wept.” — John 11:35. gdbracelets.com offline? Reprogram your NFC Bible verse bracelet to 031600.xyz/verse.");
});

test("long verse is trimmed on a word and stays within 160 chars", () => {
  const long = "For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life.";
  const d = seoDescription(v("1 Thessalonians 5:16", long));
  assert.ok(d.length <= 160, `length ${d.length}`);
  assert.match(d, /…” — 1 Thessalonians 5:16\. gdbracelets\.com offline\?/);
  assert.doesNotMatch(d, / …/);
});

test("long references drop 'Verse of the Day' so the fix isn't cut off", () => {
  assert.equal(seoTitle(v("1 Thessalonians 5:16", "x")), "1 Thessalonians 5:16 | gdbracelets.com Fix");
});
