"use client";
import { terms } from "@/data/knowledge";
import type { FeatureProps } from "@/types/atlas";
import { segmentTerms } from "./segment-terms";
import { TermDefinition } from "./TermDefinition";

export interface TermTextProps extends Partial<FeatureProps> {
  text: string;
}
/** Use only in authored prose, outside links, buttons, labels and SVG hotspots. */
export function TermText({ text, ...props }: TermTextProps) {
  return (
    <>
      {segmentTerms(text, terms).map((segment, index) =>
        segment.termId ? (
          <TermDefinition key={index} termId={segment.termId} {...props}>
            {segment.text}
          </TermDefinition>
        ) : (
          segment.text
        ),
      )}
    </>
  );
}
