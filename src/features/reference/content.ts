import type { Level } from "@/types/atlas";
export const trainingSteps = [
  [
    "Prepare data",
    "Collect, filter and structure examples. Data quality shapes what the model can learn.",
  ],
  ["Forward pass", "Run examples through the model to predict outputs."],
  [
    "Calculate loss",
    "Compare predictions with the training objective to quantify error.",
  ],
  [
    "Backpropagate",
    "Use the chain rule to calculate gradients for trainable parameters.",
  ],
  [
    "Update weights",
    "An optimizer adjusts weights. This is the parameter-changing step.",
  ],
  [
    "Evaluate & deploy",
    "Save checkpoints, evaluate and optionally post-train before serving.",
  ],
];
export const inferenceSteps = [
  ["Accept request", "Prepare context and validate the user request."],
  ["Tokenize", "Convert text to vocabulary indices."],
  [
    "Prefill",
    "Process the context; caching implementations store per-layer keys and values for decoding.",
  ],
  ["Decode", "Predict and select the next token using the trained weights."],
  [
    "Repeat decoding",
    "Append the selected token and continue. Ordinary generation keeps weights fixed.",
  ],
  [
    "Stream response",
    "Send output to the client; ordinary inference does not retrain the model.",
  ],
];
export const supplyNodes = [
  {
    name: "Applications & people",
    detail:
      "Devices and applications turn model capability into a usable service.",
    depends: "Model services and connectivity",
    level: 1 as Level,
  },
  {
    name: "Model services",
    detail:
      "Developers train or adapt models; infrastructure providers host computation. These roles may overlap.",
    depends:
      "Compute hardware, networking and facilities; accelerators are common, not required",
    level: 6 as Level,
  },
  {
    name: "Data centers",
    detail:
      "Facilities integrate electricity, cooling, servers and network connectivity.",
    depends: "Servers, power systems and cooling",
    level: 3 as Level,
  },
  {
    name: "Accelerator servers",
    detail:
      "Server manufacturers integrate chips, memory, circuit boards and interconnects.",
    depends:
      "Packaged accelerators, host processors, memory and interconnects; HBM depends on accelerator design",
    level: 4 as Level,
  },
  {
    name: "Advanced packaging & HBM",
    detail:
      "Packaging connects compute dies and memory; memory manufacturers supply stacked high-bandwidth memory.",
    depends: "Fabricated dies, substrates and assembly equipment",
    level: 5 as Level,
  },
  {
    name: "Semiconductor fabrication",
    detail:
      "Foundries manufacture chips from designers’ specifications using highly specialized processes.",
    depends: "Chip designs, lithography, materials and equipment",
    level: 1 as Level,
  },
  {
    name: "Design & lithography",
    detail:
      "Chip designers create architectures. Equipment makers build lithography and other fabrication tools. They are different roles.",
    depends: "Research, engineering, software and precision manufacturing",
    level: 5 as Level,
  },
  {
    name: "Power & cooling",
    detail:
      "Electricity operates compute and facility equipment. Cooling carries away heat.",
    depends: "Grids, generation, heat rejection and local resources",
    level: 2 as Level,
  },
  {
    name: "Materials & logistics",
    detail:
      "Silicon, metals, chemicals, transport and skilled labor support many stages of the chain.",
    depends: "Mining, refining, manufacturing and global transport",
    level: 1 as Level,
  },
];
export { terms as glossary } from "@/data/knowledge";
