import { describe, it, expect } from "vitest";
import {
  sampleWithSeed,
  multiply,
  softmax,
  samplingDistribution,
  attention,
  cosineSimilarity,
  kvCacheBytes,
} from "../src/lib/math";
describe("model mathematics", () => {
  it("multiplies non-square matrices and rejects incompatible shapes", () => {
    expect(multiply([[1, 2, 3]], [[1], [2], [3]])).toEqual([[14]]);
    expect(() => multiply([[1, 2]], [[1, 2]])).toThrow();
  });
  it("keeps large logits stable and temperature changes entropy", () => {
    expect(softmax([10000, 10000])).toEqual([0.5, 0.5]);
    expect(softmax([1, 2], 0.5)[1]).toBeGreaterThan(softmax([1, 2], 2)[1]);
    expect(() => softmax([1], 0)).toThrow();
  });
  it("applies top-k then nucleus filtering and renormalizes", () => {
    expect(samplingDistribution([3, 2, 1], 1, 1, 1)).toEqual([1, 0, 0]);
    expect(samplingDistribution([3, 2, 1], 1, 3, 0.1)).toEqual([1, 0, 0]);
  });
  it("computes scaled causal attention without looking ahead", () => {
    const a = attention(
      [
        [1, 0],
        [0, 1],
      ],
      [
        [1, 0],
        [0, 1],
      ],
      [
        [2, 0],
        [0, 4],
      ],
      true,
    );
    expect(a.weights[0]).toEqual([1, 0]);
    expect(a.output[0]).toEqual([2, 0]);
    expect(a.weights[1][0] + a.weights[1][1]).toBeCloseTo(1);
  });
  it("calculates cosine similarity and cache size", () => {
    expect(cosineSimilarity([1, 0], [0, 1])).toBe(0);
    expect(kvCacheBytes(2, 10, 4, 8, 2)).toBe(2560);
    expect(() => cosineSimilarity([0], [1])).toThrow();
  });
});
it("rejects nonfinite values, ragged matrices and invalid sampling controls", () => {
  expect(() => multiply([[1], [2, 3]], [[1]])).toThrow();
  expect(() => softmax([Infinity])).toThrow();
  expect(() => samplingDistribution([1, 2], 1, 0, 1)).toThrow();
  expect(() => samplingDistribution([1, 2], 1, 2, 0)).toThrow();
  expect(() => attention([[1, 2]], [[1]], [[1]])).toThrow();
  expect(() => kvCacheBytes(1, -1, 1, 1, 1)).toThrow();
});
it("rejects finite inputs that overflow matrix products or cache storage", () => {
  expect(() => multiply([[1e308]], [[2]])).toThrow("numeric");
  expect(() => kvCacheBytes(1e308, 2, 1, 1, 1)).toThrow("numeric");
});
it("computes cosine similarity for very large and very small finite vectors", () => {
  expect(cosineSimilarity([1e200, 1e200], [1e200, 1e200])).toBeCloseTo(1);
  expect(cosineSimilarity([1e-250, 0], [1e-250, 0])).toBeCloseTo(1);
  expect(cosineSimilarity([1e200, 0], [-1e200, 0])).toBeCloseTo(-1);
});
it("repeats seeded sampling sequences and respects filtered-out candidates", () => {
  const first = sampleWithSeed([0.25, 0, 0.75], 42);
  expect(first).toEqual(sampleWithSeed([0.25, 0, 0.75], 42));
  expect(first.nextSeed).not.toBe(42);
  let seed = 42;
  const selections = [];
  for (let i = 0; i < 20; i++) {
    const result = sampleWithSeed([0.25, 0, 0.75], seed);
    selections.push(result.index);
    seed = result.nextSeed;
  }
  expect(selections).not.toContain(1);
  expect(new Set(selections).size).toBe(2);
  expect(() => sampleWithSeed([0, 0], 42)).toThrow();
  expect(() => sampleWithSeed([1], NaN)).toThrow();
});
it("recalculates attention when a query component changes", () => {
  const keys = [
    [1, 0],
    [0.7, 0.7],
    [0, 1],
  ];
  const values = [
    [1, 0],
    [0.5, 0.5],
    [0, 1],
  ];
  const first = attention(
    [
      [1, 0],
      [0.7, 0.7],
      [0, 1],
    ],
    keys,
    values,
    true,
  );
  const changed = attention(
    [
      [1, 0],
      [0.7, 0.7],
      [3, 1],
    ],
    keys,
    values,
    true,
  );
  expect(changed.weights[2][0]).toBeGreaterThan(first.weights[2][0]);
  expect(changed.output[2][0]).toBeGreaterThan(first.output[2][0]);
});
