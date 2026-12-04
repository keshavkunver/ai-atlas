export type Matrix = number[][];
function matrixShape(m: Matrix): [number, number] {
  if (
    !m.length ||
    !m[0].length ||
    m.some(
      (r) => r.length !== m[0].length || r.some((v) => !Number.isFinite(v)),
    )
  )
    throw new Error("Expected a finite rectangular matrix");
  return [m.length, m[0].length];
}
export function multiply(a: Matrix, b: Matrix): Matrix {
  const [rows, inner] = matrixShape(a);
  const [bRows, cols] = matrixShape(b);
  if (inner !== bRows) throw new Error("Inner dimensions must match");
  return Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => {
      const value = a[i].reduce((sum, v, k) => sum + v * b[k][j], 0);
      if (!Number.isFinite(value))
        throw new Error("Matrix product exceeds numeric limits");
      return value;
    }),
  );
}
export function softmax(logits: number[], temperature = 1): number[] {
  if (
    !logits.length ||
    logits.some((v) => !Number.isFinite(v)) ||
    !Number.isFinite(temperature) ||
    temperature <= 0
  )
    throw new Error("Finite logits and positive temperature required");
  const max = Math.max(...logits);
  const weights = logits.map((v) => Math.exp((v - max) / temperature));
  const total = weights.reduce((a, b) => a + b, 0);
  return weights.map((v) => v / total);
}
export function samplingDistribution(
  logits: number[],
  temperature = 1,
  topK = logits.length,
  topP = 1,
): number[] {
  if (
    !Number.isInteger(topK) ||
    topK < 1 ||
    !Number.isFinite(topP) ||
    topP <= 0 ||
    topP > 1
  )
    throw new Error("Invalid sampling parameters");
  const probabilities = softmax(logits, temperature);
  const sorted = probabilities
    .map((p, i) => ({ p, i }))
    .sort((a, b) => b.p - a.p)
    .slice(0, topK);
  const subtotal = sorted.reduce((s, x) => s + x.p, 0);
  let cumulative = 0;
  const retained = sorted.filter((x) => {
    const keep = cumulative < topP;
    cumulative += x.p / subtotal;
    return keep;
  });
  const total = retained.reduce((s, x) => s + x.p, 0);
  return probabilities.map(
    (_, i) => (retained.find((x) => x.i === i)?.p ?? 0) / total,
  );
}
export function attention(
  q: Matrix,
  k: Matrix,
  v: Matrix,
  causal = false,
): { weights: Matrix; output: Matrix } {
  const [, dim] = matrixShape(q);
  const [keyRows, keyDim] = matrixShape(k);
  const [valueRows] = matrixShape(v);
  if (dim !== keyDim || keyRows !== valueRows)
    throw new Error("Attention dimensions mismatch");
  const scores = multiply(
    q,
    k[0].map((_, i) => k.map((row) => row[i])),
  );
  const weights = scores.map((row, i) => {
    const available = causal ? row.slice(0, i + 1) : row;
    const p = softmax(available.map((x) => x / Math.sqrt(dim)));
    return row.map((_, j) => p[j] ?? 0);
  });
  return { weights, output: multiply(weights, v) };
}
export function cosineSimilarity(a: number[], b: number[]): number {
  if (
    !a.length ||
    a.length !== b.length ||
    [...a, ...b].some((x) => !Number.isFinite(x))
  )
    throw new Error("Vectors must have equal nonzero dimensions");
  const scaleA = a.reduce((max, x) => Math.max(max, Math.abs(x)), 0);
  const scaleB = b.reduce((max, x) => Math.max(max, Math.abs(x)), 0);
  if (!scaleA || !scaleB) throw new Error("Zero vector has no direction");
  const scaledA = a.map((x) => x / scaleA);
  const scaledB = b.map((x) => x / scaleB);
  const normA = Math.sqrt(scaledA.reduce((sum, x) => sum + x * x, 0));
  const normB = Math.sqrt(scaledB.reduce((sum, x) => sum + x * x, 0));
  const similarity = scaledA.reduce(
    (sum, x, i) => sum + (x / normA) * (scaledB[i] / normB),
    0,
  );
  return Math.max(-1, Math.min(1, similarity));
}
/** Packed dense full-attention K/V payload for one sequence, excluding metadata,
 * allocator overhead, quantization residuals and all other model memory.
 * heads counts KV heads (which need not equal query heads). */
export function kvCacheBytes(
  layers: number,
  tokens: number,
  heads: number,
  headDimension: number,
  bytesPerElement: number,
): number {
  if (
    [layers, tokens, heads, headDimension, bytesPerElement].some(
      (x) => !Number.isFinite(x) || x < 0,
    )
  )
    throw new Error("Nonnegative cache dimensions required");
  const result = 2 * layers * tokens * heads * headDimension * bytesPerElement;
  if (!Number.isFinite(result))
    throw new Error("Cache storage exceeds numeric limits");
  return result;
}
/** Educational 32-bit LCG; deterministic, not suitable for cryptography. */
export function sampleWithSeed(
  probabilities: number[],
  seed: number,
): { index: number; nextSeed: number } {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff)
    throw new Error("Seed must be an unsigned 32-bit integer");
  if (
    !probabilities.length ||
    probabilities.some((p) => !Number.isFinite(p) || p < 0)
  )
    throw new Error("Finite nonnegative sampling weights required");
  const total = probabilities.reduce((sum, p) => sum + p, 0);
  if (!Number.isFinite(total) || total <= 0)
    throw new Error("Positive finite sampling mass required");
  const nextSeed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  const target = (nextSeed / 4294967296) * total;
  let cumulative = 0;
  let fallback = 0;
  for (let index = 0; index < probabilities.length; index++) {
    if (probabilities[index] > 0) fallback = index;
    cumulative += probabilities[index];
    if (target < cumulative) return { index, nextSeed };
  }
  return { index: fallback, nextSeed };
}
