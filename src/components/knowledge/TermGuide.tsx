"use client";
import type { FeatureProps } from "@/types/atlas";
import { getTerm } from "@/data/knowledge";
import { TermDefinition } from "./TermDefinition";
export function TermGuide({
  termIds,
  ...props
}: { termIds: string[] } & FeatureProps) {
  return (
    <div className="term-quick-guide" aria-label="Quick definitions">
      <span>A little context</span>
      {termIds.map((id) => (
        <TermDefinition key={id} termId={id} {...props}>
          {getTerm(id)?.term ?? id}
        </TermDefinition>
      ))}
    </div>
  );
}
