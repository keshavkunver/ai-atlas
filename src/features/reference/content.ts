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
  ["Prefill", "Process the context and build a KV cache."],
  ["Decode", "Predict and select the next token using the trained weights."],
  [
    "Repeat decoding",
    "Append the selected token and continue. Weights remain fixed.",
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
    depends: "Accelerators, networking and facilities",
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
    depends: "Packaged accelerators and high-bandwidth memory",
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
export const glossary: {
  term: string;
  definition: string;
  technical: string;
  level: Level;
}[] = [
  {
    term: "AI",
    definition: "Systems built to perform tasks associated with intelligence.",
    technical:
      "An umbrella category including learning, planning, perception and language systems.",
    level: 1,
  },
  {
    term: "Machine learning",
    definition:
      "Methods that learn patterns from examples instead of only explicit rules.",
    technical:
      "Optimization of a parameterized function against data and an objective.",
    level: 6,
  },
  {
    term: "Deep learning",
    definition:
      "Machine learning using neural networks with many processing layers.",
    technical:
      "Composition of learned nonlinear transformations trained with gradient-based optimization.",
    level: 6,
  },
  {
    term: "LLM",
    definition:
      "A large language model predicts and generates sequences of tokens.",
    technical:
      "A language model parameterized by a large neural network, often a decoder transformer.",
    level: 6,
  },
  {
    term: "Transformer",
    definition:
      "A neural architecture that uses attention to combine contextual information.",
    technical:
      "Blocks combine attention, feed-forward transformations, normalization and residual paths.",
    level: 6,
  },
  {
    term: "Token",
    definition: "A piece of text represented as a vocabulary entry.",
    technical:
      "Tokenizer-specific discrete IDs, often byte/subword units rather than whole words.",
    level: 6,
  },
  {
    term: "Embedding",
    definition:
      "A learned list of numbers representing a token or another object.",
    technical: "A dense vector representation in a model’s hidden space.",
    level: 6,
  },
  {
    term: "Attention",
    definition:
      "A mechanism for combining information from relevant positions.",
    technical: "Scaled dot-product attention computes softmax(QKᵀ/√dₖ)V.",
    level: 7,
  },
  {
    term: "Inference",
    definition: "Using a trained model to compute an output.",
    technical:
      "Forward computation generally uses fixed model parameters; it is distinct from optimization.",
    level: 6,
  },
  {
    term: "Training",
    definition:
      "Changing a model’s parameters using examples and an objective.",
    technical:
      "An optimizer updates trainable parameters using gradients of a loss.",
    level: 6,
  },
  {
    term: "GPU",
    definition: "A processor designed to perform many operations in parallel.",
    technical:
      "Throughput-oriented architecture; AI performance also depends on bandwidth, precision and utilization.",
    level: 5,
  },
  {
    term: "Tensor core",
    definition: "Specialized hardware for fast matrix operations.",
    technical:
      "Matrix multiply-accumulate units support selected numerical formats and tile shapes.",
    level: 5,
  },
  {
    term: "HBM",
    definition: "High-bandwidth memory placed close to an accelerator.",
    technical:
      "Stacked DRAM with wide interfaces; capacity and bandwidth constrain model serving.",
    level: 5,
  },
  {
    term: "Quantization",
    definition: "Representing numbers using fewer bits.",
    technical:
      "Lower precision can reduce memory and transfer requirements with accuracy and kernel trade-offs.",
    level: 5,
  },
  {
    term: "KV cache",
    definition: "Stored attention information reused while generating text.",
    technical:
      "Per-layer key/value tensors avoid recomputing previous positions during autoregressive decoding.",
    level: 6,
  },
  {
    term: "Context window",
    definition: "The maximum token sequence a model is configured to consider.",
    technical:
      "Usable context depends on architecture, positional scheme and serving memory budget.",
    level: 6,
  },
  {
    term: "RAG",
    definition:
      "Retrieving outside information to include in a model’s context.",
    technical:
      "Retrieval-augmented generation joins retrieval and prompting; it does not itself update weights.",
    level: 6,
  },
  {
    term: "AI agent",
    definition:
      "A system that uses a model to choose steps or tools toward a goal.",
    technical:
      "An orchestration loop can combine inference, state, tools and termination criteria.",
    level: 6,
  },
  {
    term: "Data center",
    definition:
      "A facility housing computing equipment and its supporting systems.",
    technical:
      "Power distribution, cooling, networking and physical systems support IT loads.",
    level: 3,
  },
  {
    term: "PUE",
    definition: "Facility energy divided by the energy used by IT equipment.",
    technical:
      "Power Usage Effectiveness = total facility energy / IT energy over the same boundary and interval.",
    level: 3,
  },
  {
    term: "WUE",
    definition:
      "Water use relative to IT energy for a specified boundary and period.",
    technical:
      "Water Usage Effectiveness commonly uses L/kWh; consumption/withdrawal and direct/indirect boundaries matter.",
    level: 3,
  },
  {
    term: "Fiber optics",
    definition: "Communication using pulses of light through glass fibers.",
    technical:
      "Optical links connect network equipment; topology and peering affect routes.",
    level: 2,
  },
  {
    term: "Load balancing",
    definition: "Distributing requests across available service resources.",
    technical:
      "Traffic distribution uses health, capacity and routing policy; model scheduling is a further layer.",
    level: 4,
  },
  {
    term: "Distributed computing",
    definition: "Multiple connected computers working on a workload.",
    technical:
      "Communication and synchronization overhead influence scaling and fault tolerance.",
    level: 4,
  },
  {
    term: "Parallelism",
    definition: "Doing multiple pieces of work at the same time.",
    technical:
      "Data, tensor and pipeline parallelism partition batches, tensors and model layers differently.",
    level: 4,
  },
  {
    term: "Semiconductor fabrication",
    definition: "Manufacturing integrated circuits on semiconductor wafers.",
    technical:
      "Repeated deposition, patterning, etching and other process steps create devices and interconnects.",
    level: 1,
  },
];
