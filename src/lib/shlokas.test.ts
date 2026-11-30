import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { SHLOKAS, pickNextShlokaIndex } from "./shlokas.ts";

describe("Shlokas", () => {
  it("every shloka has all its parts and a unique id", () => {
    const ids = new Set<string>();
    for (const s of SHLOKAS) {
      assert.ok(s.devanagari.trim() && s.transliteration.trim() && s.meaning.trim() && s.source && s.deity, s.id);
      assert.ok(!ids.has(s.id), `duplicate id ${s.id}`);
      ids.add(s.id);
    }
    assert.ok(SHLOKAS.length >= 20);
  });

  it("never repeats the previous shloka, whatever the random number", () => {
    const total = SHLOKAS.length;
    for (let prev = 0; prev < total; prev++) {
      for (const r of [0, 0.25, 0.5, 0.999999]) {
        const next = pickNextShlokaIndex(prev, total, () => r);
        assert.notStrictEqual(next, prev);
        assert.ok(next >= 0 && next < total);
      }
    }
  });

  it("reaches every other shloka from any starting one", () => {
    const total = 10;
    const seen = new Set<number>();
    for (let i = 0; i < total - 1; i++) seen.add(pickNextShlokaIndex(4, total, () => i / (total - 1)));
    assert.strictEqual(seen.size, total - 1);
    assert.ok(!seen.has(4));
  });

  it("handles a first visit and invalid saved values", () => {
    assert.strictEqual(pickNextShlokaIndex(null, 5, () => 0.5), 2);
    const fromBad = pickNextShlokaIndex(99, 5, () => 0);
    assert.ok(fromBad >= 0 && fromBad < 5);
  });
});
