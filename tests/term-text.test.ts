import { describe, expect, it } from "vitest";
import { segmentTerms } from "../src/components/knowledge/segment-terms";
const entries = [
  { id: "gpu", term: "GPU", aliases: ["graphics processor"] },
  { id: "cluster", term: "GPU cluster", aliases: [] },
  { id: "token", term: "token", aliases: ["tokens"] },
];
describe("explicit prose term segmentation", () => {
  it("keeps exact case and whitespace while annotating only the first occurrence per term", () => {
    expect(segmentTerms("A gpu, then GPU; TOKENS and token.", entries)).toEqual(
      [
        { text: "A " },
        { text: "gpu", termId: "gpu" },
        { text: ", then GPU; " },
        { text: "TOKENS", termId: "token" },
        { text: " and token." },
      ],
    );
  });
  it("prefers a longer alias over its component term", () => {
    expect(segmentTerms("GPU cluster uses a GPU.", entries)).toEqual([
      { text: "GPU cluster", termId: "cluster" },
      { text: " uses a " },
      { text: "GPU", termId: "gpu" },
      { text: "." },
    ]);
  });
  it("does not corrupt substrings, identifiers or unicode words", () => {
    expect(
      segmentTerms("tokenization GPU_count éGPU GPUé 2GPU", entries),
    ).toEqual([{ text: "tokenization GPU_count éGPU GPUé 2GPU" }]);
  });
  it("handles punctuation and regex characters in literal aliases", () => {
    expect(
      segmentTerms("(a+b), A+B.", [{ id: "sum", term: "a+b", aliases: [] }]),
    ).toEqual([
      { text: "(" },
      { text: "a+b", termId: "sum" },
      { text: "), A+B." },
    ]);
  });
  it("returns plain text when nothing matches and ignores empty aliases", () => {
    expect(
      segmentTerms("Nothing here.", [{ id: "x", term: "", aliases: [""] }]),
    ).toEqual([{ text: "Nothing here." }]);
    expect(segmentTerms("", entries)).toEqual([]);
  });
});
