import type { Inspection, Mode } from "@/types/atlas";
const content: Partial<Record<Mode, [string, string, string]>> = {
  journey: [
    "Follow a Prompt",
    "Trace one representative request from device to decoder and back.",
    "A request crosses application, network and computing layers; the precise path varies by implementation.",
  ],
  impact: [
    "Resources & Impact",
    "Change demand and resource assumptions to calculate a scenario.",
    "Energy boundaries and the denominator of each water factor determine whether accounting is consistent.",
  ],
  training: [
    "Training vs. Inference",
    "Compare learning new parameters with using fixed parameters to generate output.",
    "An ordinary inference request does not automatically retrain a model.",
  ],
  supply: [
    "AI Supply Chain",
    "Inspect the industries that make AI infrastructure possible.",
    "Chip design, fabrication, memory, equipment and cloud operations are distinct roles.",
  ],
  glossary: [
    "Connected glossary",
    "Search a term, inspect its meaning, and jump into its visualization.",
    "A definition is easier to understand when connected to an actual system.",
  ],
};
export function viewOverview(mode: Mode): Inspection | undefined {
  const c = content[mode];
  if (!c) return;
  return {
    id: `overview-${mode}`,
    title: c[0],
    subtitle: "Educational exhibit",
    description: c[1],
    technical: c[1] + " " + c[2],
    why: c[2],
    classification:
      mode === "impact" ? "User-configured simulation" : "Illustrative example",
    sources: [
      {
        name: "AI Atlas exhibit methodology",
        classification:
          mode === "impact"
            ? "User-configured simulation"
            : "Illustrative example",
        methodology:
          mode === "impact"
            ? "All preset values are assumptions. Calculations use explicit IT/facility accounting boundaries."
            : "Locally authored conceptual explanations and representative sequences.",
        limitations:
          "No private provider architecture, measured request trace or operational footprint is represented.",
      },
    ],
  };
}
